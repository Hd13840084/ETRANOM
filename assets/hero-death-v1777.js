/* v1777 hero death fall + wake rise animation.
   Root before: heroDeath1255 reset HP to 40% and teleported the hero
   to Ash City in the same frame the killing blow landed, so the hero
   never fell, never lay on the ground and never rose -- the dead pose
   in the draw chain was unreachable, unlike monsters whose corpses
   linger with their own fall style since v1516.
   This final module wraps the existing death/damage/cast/draw only:
   - on death the hero staggers, falls away from the killer around the
     feet pivot, lies still with a dust ring and rising wisps for
     1.55s at the exact death spot (position pinned, no walking, no
     extra damage, no casting while down);
   - then the original heroDeath1255 runs exactly once, unchanged
     (same XP/gold loss, same 40% HP, same Ash City wake point);
   - waking in the city rises with a squash-and-stretch ease and a
     soft ring instead of popping upright in one frame.
   No new loop (draw-driven + one timer), no button, no SQL, no
   gradients/shadowBlur (FPS). Any fault falls back to the original
   instant death so respawn can never break. */
(function(){
'use strict';
const FALL_MS=1550,WAKE_MS=900;
let dying=null; /* {start,dir,x,y,foe,done} */
let wakeStart=0;
function nowMs(){try{return performance.now()}catch(e){return Date.now()}}
function pose(ms,dir){
 dir=dir<0?-1:1;
 if(ms<260){const k=ms/260,s=Math.sin(k*Math.PI);
  return{phase:'stagger',angle:dir*.12*s,squashY:1-.08*s,lift:0,dust:0,wisp:0}}
 if(ms<980){const k=(ms-260)/720,e=Math.pow(k,1.6);
  return{phase:'fall',angle:dir*(.12+1.28*e),squashY:1-.08*e,lift:0,
   dust:k>.85?(k-.85)/.15:0,wisp:0}}
 const k=Math.min(1,(ms-980)/(FALL_MS-980));
 return{phase:'lie',angle:dir*(1.40-.04*Math.sin(k*Math.PI)*(1-k)),
  squashY:.92,lift:0,dust:1-k,wisp:k};
}
function wakePose(ms){
 const k=Math.min(1,Math.max(0,ms/WAKE_MS));
 const e=1-Math.pow(1-k,3); /* easeOutCubic */
 const over=k>.7?Math.sin((k-.7)/.3*Math.PI)*.03:0;
 return{phase:k>=1?'awake':'wake',angle:0,
  squashY:.5+.5*e+over,lift:(1-e)*10,dust:1-k,wisp:0};
}
const origDeath=(typeof heroDeath1255==='function')?heroDeath1255:null;
function finish(){
 if(!dying||dying.done)return false;
 dying.done=true;const foe=dying.foe;dying=null;
 wakeStart=nowMs();
 if(origDeath)origDeath(foe);
 return true;
}
function beginDeath(f){
 if(dying)return true; /* already falling: never die twice */
 const hx=(typeof hero!=='undefined'&&hero)?hero.x:0;
 const hy=(typeof hero!=='undefined'&&hero)?hero.y:0;
 let dir=1;
 try{const fx=f?(f.ent?f.ent.x:f.x):null;
  if(isFinite(fx))dir=hx>=fx?1:-1; /* fall away from the killer */
  else if(typeof hero!=='undefined'&&hero)dir=hero.dir<0?1:-1;
 }catch(e){}
 dying={start:nowMs(),dir,x:hx,y:hy,foe:f||null,done:false};
 try{if(typeof hero!=='undefined'&&hero){
  hero.moving=false;hero.vx=0;hero.vy=0;hero.actionT=0;
  hero.skillAnim1429=null;hero.castDur1392=0;
 }}catch(e){}
 try{setTimeout(finish,FALL_MS+30)}catch(e){return finish()}
 return true;
}
if(origDeath){
 heroDeath1255=function(f){
  try{return beginDeath(f)}catch(e){dying=null;return origDeath(f)}
 };
}
if(typeof damageHero1255==='function'){
 const prevDamage=damageHero1255;
 damageHero1255=function(f,mult){
  if(dying)return; /* no extra hits or numbers while down */
  return prevDamage.apply(this,arguments);
 };
}
if(typeof window!=='undefined'&&typeof window.rtCast1255==='function'){
 const prevCast=window.rtCast1255;
 window.rtCast1255=function(key){
  if(dying)return; /* no casting from the ground */
  return prevCast.apply(this,arguments);
 };
}
function drawDust(cx,cy,k,dir){
 if(k<=0)return 0;
 x.save();x.lineCap='round';
 x.globalAlpha=.4*k;x.strokeStyle='#cbb59a';x.lineWidth=3;
 x.beginPath();x.ellipse(cx,cy-2,26+(1-k)*46,7+(1-k)*10,0,0,7);x.stroke();
 x.globalAlpha=.28*k;x.lineWidth=2;
 x.beginPath();x.ellipse(cx+dir*30,cy-3,18+(1-k)*34,5+(1-k)*8,0,0,7);x.stroke();
 x.restore();return 2;
}
function drawWisps(cx,cy,k,dir,now){
 if(k<=0)return 0;
 x.save();let drawn=0;
 for(let i=0;i<3;i++){
  const p=Math.min(1,Math.max(0,k*1.3-i*.18));
  if(p<=0)continue;
  const wx=cx+dir*(70+i*14)+Math.sin(now/420+i*2.1)*6;
  const wy=cy-10-p*56;
  x.globalAlpha=.55*(1-p)*Math.min(1,p*4);
  x.fillStyle='#dfe9ff';
  x.beginPath();x.arc(wx,wy,3.4-i*.6,0,7);x.fill();drawn++;
 }
 x.restore();return drawn;
}
if(typeof drawHero==='function'){
 const prev=drawHero;
 drawHero=function(alpha){
  const now=nowMs();
  if(dying){
   if(now-dying.start>=FALL_MS)finish();
   else{
    try{
     if(typeof hero!=='undefined'&&hero){
      hero.x=dying.x;hero.y=dying.y; /* pinned at the death spot */
      hero.moving=false;hero.vx=0;hero.vy=0;hero.actionT=0;
     }
     const p=pose(now-dying.start,dying.dir);
     x.save();
     x.translate(dying.x,dying.y);x.rotate(p.angle);
     x.scale(1,p.squashY);x.translate(-dying.x,-dying.y);
     try{return prev.apply(this,arguments)}
     finally{
      x.restore();
      drawDust(dying.x,dying.y,p.dust,dying.dir);
      drawWisps(dying.x,dying.y,p.wisp,dying.dir,now);
     }
    }catch(e){return prev.apply(this,arguments)}
   }
  }
  if(wakeStart&&now-wakeStart<WAKE_MS&&
     typeof hero!=='undefined'&&hero){
   try{
    const p=wakePose(now-wakeStart);
    x.save();
    x.translate(hero.x,hero.y+p.lift);x.scale(1,p.squashY);
    x.translate(-hero.x,-hero.y);
    try{return prev.apply(this,arguments)}
    finally{x.restore();drawDust(hero.x,hero.y,p.dust*.7,1)}
   }catch(e){return prev.apply(this,arguments)}
  }
  return prev.apply(this,arguments);
 };
}
window.__heroDeath1777={version:'v1777',pose,wakePose,finish,beginDeath,
 fallMs:FALL_MS,wakeMs:WAKE_MS,
 state(){return dying?{phase:pose(nowMs()-dying.start,dying.dir).phase,
   dir:dying.dir,x:dying.x,y:dying.y}:null},
 staggerFallLie:true,wakeRise:true,deathOnce:true,
 noDamageWhileDown:true,noCastWhileDown:true,respawnUnchanged:true,
 extraButton:false,newSql:false};
})();
