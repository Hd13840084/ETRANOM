/* v1776 projectile flight: attack/skill projectiles fly like what they
   are and hit the foe that is actually there.
   Roots before: every projectile (bullet, arrow, dagger, spear, magic)
   flew the same fixed 46px lobbed arc at the same speed, aimed at the
   foe's launch-time position, so a moving monster was hit in empty air
   where it used to stand and a rifle bullet arced like thrown magic;
   the sprite also kept its launch angle for the whole flight and left
   no trail, so shots read as a sliding picture.
   This final module wraps the existing projectile/fx drawers only:
   - target point retargets to the foe's live body every frame, so the
     flight, the impact burst and the damage all land on the monster;
   - per-kind arc and flight speed: bullet flat and fast, dagger low,
     spear shallow, arrow arced, magic lobbed;
   - sprite pitch follows the real velocity along the arc (nose up on
     the rise, nose down on the fall);
   - a short fading trail in the skill colour behind the head;
   - melee slash fx draws a sweeping crescent toward the foe instead
     of the generic expanding ellipse.
   No new loop, no button, no SQL, no gradients/shadowBlur (FPS). */
(function(){
'use strict';
const PROFILE={
 bullet:{arc:2,speed:.55,trail:10,width:3},
 dagger:{arc:10,speed:.7,trail:8,width:3},
 spear:{arc:18,speed:.9,trail:8,width:3.4},
 arrow:{arc:26,speed:.85,trail:9,width:2.6},
 magicFire:{arc:46,speed:1.05,trail:12,width:5},
 magicLightning:{arc:30,speed:.8,trail:12,width:3.4},
 magicIce:{arc:40,speed:.95,trail:11,width:4.4},
 magicHoly:{arc:42,speed:1,trail:12,width:4.6},
 magicArcane:{arc:44,speed:1,trail:12,width:4.8}};
function kindOf(sh){sh=String(sh||'orb').toLowerCase();
 /* lowercased first: sunArrow/daggerThrow/voidSpear capital letters
    missed the old case-sensitive kinds and flew as generic magic */
 if(/bullet|ricochet|pierceshot|grenade|dragoncannon/.test(sh))return'bullet';
 if(/arrow|hawkstrike/.test(sh))return'arrow';
 if(/dagger|poisondart|bladedance/.test(sh))return'dagger';
 if(/spear|earthspikes/.test(sh))return'spear';
 if(/fire|meteor|flame|burn|dragon/.test(sh))return'magicFire';
 if(/lightning|chain|thunder/.test(sh))return'magicLightning';
 if(/ice|frost|freeze|shard/.test(sh))return'magicIce';
 if(/holy|light|judgment|heal|prayer|dawn/.test(sh))return'magicHoly';
 return'magicArcane'}
function profileOf(pr){return PROFILE[kindOf(pr&&pr.shape)]}
function retarget(pr){
 const f=pr&&pr.foe;
 if(!f||f.dead)return false;
 const p=f.ent?{x:f.ent.x,y:f.ent.y}:{x:f.x,y:f.y};
 if(!isFinite(p.x)||!isFinite(p.y))return false;
 pr.tx=p.x;pr.ty=p.y-50;return true;
}
const state=new WeakMap();
function tune(pr){
 let st=state.get(pr);
 if(st)return st;
 const prof=profileOf(pr);
 st={hist:[],kind:kindOf(pr.shape)};
 state.set(pr,st);
 /* scale life and elapsed together: same progress, own flight speed */
 if(isFinite(pr.life)&&pr.life>0){pr.life*=prof.speed;pr.t*=prof.speed}
 return st;
}
function progress(pr){
 if(!isFinite(pr.life)||pr.life<=0)return 1;
 return Math.max(0,Math.min(1,pr.t/pr.life));
}
function arcLift(pr){ /* world px to add to the old fixed-46 arc point */
 const prof=profileOf(pr),k=progress(pr);
 return (46-prof.arc)*Math.sin(k*Math.PI);
}
function pitch(pr){ /* velocity angle minus launch angle, clamped */
 const prof=profileOf(pr),k=progress(pr);
 const dx=pr.tx-pr.x,dy=pr.ty-pr.y;
 const base=Math.atan2(dy,dx);
 const vel=Math.atan2(dy-prof.arc*Math.PI*Math.cos(k*Math.PI),dx);
 let d=vel-base;
 while(d>Math.PI)d-=Math.PI*2;
 while(d<-Math.PI)d+=Math.PI*2;
 return Math.max(-.6,Math.min(.6,d));
}
function drawTrail(g,c,pr,st){
 const hist=st.hist;
 if(hist.length<2)return 0;
 const prof=profileOf(pr),z=c.z||1;
 g.save();g.lineCap='round';g.strokeStyle=pr.color||'#ffe9a8';
 let drawn=0;
 for(let i=1;i<hist.length;i++){
  const a=hist[i-1],b=hist[i],f=i/hist.length;
  g.globalAlpha=.5*f;
  g.lineWidth=Math.max(1,prof.width*f*z);
  g.beginPath();
  g.moveTo(c.x+(a.x-pr._wx)*z,c.y+(a.y-pr._wy)*z);
  g.lineTo(c.x+(b.x-pr._wx)*z,c.y+(b.y-pr._wy)*z);
  g.stroke();drawn++;
 }
 g.restore();
 return drawn;
}
if(typeof window!=='undefined'&&typeof window.__drawProj1257==='function'){
 const prev=window.__drawProj1257;
 window.__drawProj1257=function(g,c,pr){
  try{
   const st=tune(pr);
   retarget(pr);
   const lift=arcLift(pr),z=c.z||1;
   c.y+=lift*z; /* bullet flat, arrow arced, magic lobbed */
   pr._wx=isFinite(pr.cx)?pr.cx:pr.x;
   pr._wy=(isFinite(pr.cy)?pr.cy:pr.y)+lift;
   const last=st.hist[st.hist.length-1];
   if(!last||Math.hypot(pr._wx-last.x,pr._wy-last.y)>=7){
    st.hist.push({x:pr._wx,y:pr._wy});
    const cap=profileOf(pr).trail;
    if(st.hist.length>cap)st.hist.splice(0,st.hist.length-cap);
   }
   drawTrail(g,c,pr,st);
   const d=pitch(pr);
   if(Math.abs(d)>.01){
    g.save();g.translate(c.x,c.y);g.rotate(d);g.translate(-c.x,-c.y);
    try{return prev(g,c,pr)}finally{g.restore()}
   }
  }catch(e){}
  return prev(g,c,pr);
 };
}
if(typeof window!=='undefined'&&typeof window.__drawFx1267==='function'){
 const prevFx=window.__drawFx1267;
 window.__drawFx1267=function(g,c,e,k){
  if(e&&e.kind==='slash'){
   try{
    const z=c.z||1;
    let ang=0;
    if(typeof hero!=='undefined'&&hero)
     ang=Math.atan2(e.y-(hero.y-40),e.x-hero.x);
    const sweep=ang-1.15+k*1.7,r=58*z;
    g.save();g.lineCap='round';
    g.globalAlpha=Math.max(0,1-k);
    g.strokeStyle='#ffe9a8';g.lineWidth=Math.max(2,(11*(1-k)+3)*z);
    g.beginPath();g.arc(c.x,c.y,r,sweep-.85,sweep+.15);g.stroke();
    g.strokeStyle='#ffffff';g.lineWidth=Math.max(1,(5*(1-k)+1.5)*z);
    g.beginPath();g.arc(c.x,c.y,r*.82,sweep-.7,sweep+.1);g.stroke();
    g.restore();
    return true;
   }catch(err){return false}
  }
  return prevFx(g,c,e,k);
 };
}
window.__projFlight1776={version:'v1776',kindOf,profileOf,retarget,
 tune,progress,arcLift,pitch,profiles:PROFILE,
 trailOf(pr){const st=state.get(pr);return st?st.hist.length:0},
 retargetsLiveFoe:true,perKindArcSpeed:true,pitchFollowsVelocity:true,
 trail:true,meleeCrescent:true,extraButton:false,newSql:false};
})();
