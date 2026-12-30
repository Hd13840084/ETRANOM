/* v1778 NPC + companion reactions.
   Root before: npcState was a pure time cycle (rest/talk/work/walk
   by clock alone), so an NPC walked away mid-conversation, never
   stopped or turned for the hero, and never reacted to a skill cast,
   the hero being hurt or the hero dying beside them. The companion
   only trailed the hero: its battle assist was just an fx burst on
   the foe with no body movement, and it showed nothing when the hero
   was hurt, fell dead (v1777) or woke again.
   This final module wraps existing functions only:
   - npcState: hero within 165px -> NPC stops where it stands, turns
     to face the hero and talks (existing interact animation); hero
     leaves past 215px -> 650ms blend back onto its route, never a
     teleport snap. Greeting bow + sparkle on first approach.
   - skill cast / hero hurt near an NPC -> startle flinch away from
     the hero with an exclamation mark; hero dying nearby -> slow
     grief bow with a rising wisp while the hero lies (v1777 state).
   - companion: assist fx triggers a real lunge toward the foe and
     back with a strike arc; hero hurt -> worried hop; hero down ->
     mourning droop; hero wakes -> happy double hop with sparkles.
   The companion has no HP anywhere in the code, so it cannot be
   hurt; no fake hurt reaction is invented. No new loop (draw and
   state driven), no button, no SQL, no gradients/shadowBlur (FPS).
   Any fault falls back to the previous behaviour untouched. */
(function(){
'use strict';
const GREET_IN=165,GREET_OUT=215,BLEND_MS=650,STARTLE_MS=420,
 LUNGE_MS=420,WORRY_MS=520,HAPPY_MS=760;
function nowMs(){try{return performance.now()}catch(e){return Date.now()}}
function heroPos(){
 try{if(typeof hero!=='undefined'&&hero&&isFinite(hero.x))
  return{x:hero.x,y:hero.y}}catch(e){}
 return null;
}
function heroDown(){
 try{return !!(window.__heroDeath1777&&
  window.__heroDeath1777.state())}catch(e){return false}
}
/* ---- pure poses (also the proof-render source) ---- */
function greetPose(ms){ /* bow toward hero, ease in-out, 900ms */
 const k=Math.min(1,Math.max(0,ms/900)),s=Math.sin(k*Math.PI);
 return{phase:k>=1?'greeted':'bow',lean:.10*s,squashY:1-.05*s,
  sparkle:s};
}
function startlePose(ms){ /* flinch away, fast out slow back */
 const k=Math.min(1,Math.max(0,ms/STARTLE_MS));
 const s=k<.25?k/.25:1-(k-.25)/.75;
 return{phase:k>=1?'calm':'startle',lean:-.13*s,squashY:1-.09*s,
  hop:6*s,mark:s};
}
function griefPose(now){ /* slow repeated bow while hero lies */
 const s=.5+.5*Math.sin(now/640);
 return{phase:'grief',lean:.07+.05*s,squashY:.96-.02*s,wisp:s};
}
function lungePose(ms){ /* dart toward foe and back */
 const k=Math.min(1,Math.max(0,ms/LUNGE_MS)),s=Math.sin(k*Math.PI);
 return{phase:k>=1?'back':'lunge',reach:s,stretchY:1+.10*s,
  arc:k>.35&&k<.85?Math.sin((k-.35)/.5*Math.PI):0};
}
function worryPose(ms){
 const k=Math.min(1,Math.max(0,ms/WORRY_MS)),s=Math.sin(k*Math.PI);
 return{phase:k>=1?'calm':'worry',hop:14*s,shake:Math.sin(ms/28)*3*s,
  squashY:1-.06*s};
}
function mournPose(now){
 const s=.5+.5*Math.sin(now/520);
 return{phase:'mourn',droop:.86+.03*s,bob:2.5*s,wisp:s};
}
function happyPose(ms){
 const k=Math.min(1,Math.max(0,ms/HAPPY_MS));
 const hop=Math.abs(Math.sin(k*Math.PI*2))*20*(1-k*.4);
 return{phase:k>=1?'calm':'happy',hop,sparkle:Math.sin(k*Math.PI)};
}
/* ---- NPC hold/talk state machine over npcState ---- */
const holds=new Map(); /* key -> {x,y,since,blendFrom,blendStart,greetAt} */
function npcKey(n){return ((n&&n.scene)||'')+':'+
 ((n&&n.b&&n.b.id)||(n&&n.home)+','+(n&&n.homeY))}
if(typeof npcState==='function'){
 const prevState=npcState;
 npcState=function(n){
  const st=prevState(n);
  try{
   const h=heroPos();if(!h||!n)return st;
   if(typeof scene!=='undefined'&&n.scene&&n.scene!==scene)
    return st;
   const key=npcKey(n),now=nowMs();
   const d=Math.hypot(st.x-h.x,st.y-h.y);
   let hold=holds.get(key);
   if(!hold&&d<GREET_IN){
    hold={x:st.x,y:st.y,since:now,greetAt:now,blendFrom:null};
    holds.set(key,hold);
   }
   if(hold&&!hold.blendFrom){
    const dh=Math.hypot(hold.x-h.x,hold.y-h.y);
    if(dh>GREET_OUT){hold.blendFrom={x:hold.x,y:hold.y};
     hold.blendStart=now}
    else return{mode:'talk',x:hold.x,y:hold.y,
     dir:h.x>=hold.x?1:-1,q:((now-hold.since)/1400)%1,
     held1778:true};
   }
   if(hold&&hold.blendFrom&&d<GREET_IN){
    hold.x=st.x;hold.y=st.y;hold.blendFrom=null;
    hold.since=now;hold.greetAt=now;
    return{mode:'talk',x:hold.x,y:hold.y,
     dir:h.x>=hold.x?1:-1,q:0,held1778:true};
   }
   if(hold&&hold.blendFrom){
    const k=(now-hold.blendStart)/BLEND_MS;
    const far=Math.hypot(st.x-hold.blendFrom.x,
     st.y-hold.blendFrom.y)>420;
    if(k>=1||far){holds.delete(key);return st}
    const e=k*k*(3-2*k);
    return{mode:'walk',
     x:hold.blendFrom.x+(st.x-hold.blendFrom.x)*e,
     y:hold.blendFrom.y+(st.y-hold.blendFrom.y)*e,
     dir:st.x>=hold.blendFrom.x?1:-1,phase:st.phase||0,
     blending1778:true};
   }
  }catch(e){}
  return st;
 };
}
/* ---- startle triggers: cast + hero hurt near NPCs ---- */
const startles=new Map(); /* npcKey -> start ms */
function startleNear(radius){
 try{
  const h=heroPos();if(!h||typeof npcs==='undefined')return 0;
  const now=nowMs();let hit=0;
  for(const n of npcs){
   if(typeof scene!=='undefined'&&n.scene!==scene)continue;
   if(!isFinite(n.x)||!isFinite(n.y))continue;
   if(Math.hypot(n.x-h.x,n.y-h.y)<radius){
    startles.set(npcKey(n),now);hit++;
   }
  }
  return hit;
 }catch(e){return 0}
}
let worryAt=0,happyAt=0,wasDown=false;
let lunge=null; /* {start,tx,ty} */
if(typeof window!=='undefined'&&
   typeof window.rtCast1255==='function'){
 const prevCast=window.rtCast1255;
 window.rtCast1255=function(key){
  const r=prevCast.apply(this,arguments);
  startleNear(300);
  return r;
 };
}
if(typeof damageHero1255==='function'){
 const prevDamage=damageHero1255;
 damageHero1255=function(f,mult){
  const r=prevDamage.apply(this,arguments);
  worryAt=nowMs();startleNear(260);
  return r;
 };
}
if(typeof fx1255==='function'){
 const prevFx=fx1255;
 fx1255=function(fx,fy,kind,color,r){
  if(kind==='companion')
   lunge={start:nowMs(),tx:fx,ty:fy+50};
  return prevFx.apply(this,arguments);
 };
}
/* ---- drawing reactions ---- */
function drawMark(cx,cy,kind,k,now){
 if(k<=0)return;
 x.save();
 if(kind==='!'){
  x.globalAlpha=.95*k;x.fillStyle='#ffe9a8';
  x.fillRect(cx-2.5,cy-16*k,5,17*k);
  x.beginPath();x.arc(cx,cy+7,3.2,0,7);x.fill();
 }else if(kind==='sparkle'){
  x.globalAlpha=.9*k;x.strokeStyle='#ffd75e';x.lineWidth=2.4;
  x.lineCap='round';
  for(let i=0;i<3;i++){
   const a=now/300+i*2.1,sx=cx+Math.cos(a)*13,sy=cy+Math.sin(a)*6;
   x.beginPath();x.moveTo(sx-4,sy);x.lineTo(sx+4,sy);
   x.moveTo(sx,sy-4);x.lineTo(sx,sy+4);x.stroke();
  }
 }else{ /* wisp */
  x.globalAlpha=.55*k;x.fillStyle='#dfe9ff';
  x.beginPath();x.arc(cx,cy-14*k,3.4,0,7);x.fill();
  x.globalAlpha=.35*k;
  x.beginPath();x.arc(cx+7,cy-24*k,2.4,0,7);x.fill();
 }
 x.restore();
}
if(typeof drawNpc==='function'){
 const prevNpc=drawNpc;
 drawNpc=function(n){
  let pose=null,mark=null,markK=0;
  try{
   const now=nowMs(),h=heroPos();
   const key=npcKey(n),hold=holds.get(key);
   const stAt=startles.get(key);
   if(stAt&&now-stAt<STARTLE_MS){
    pose=startlePose(now-stAt);mark='!';markK=pose.mark;
   }else if(h&&heroDown()&&isFinite(n.x)&&
     Math.hypot(n.x-h.x,n.y-h.y)<320){
    pose=griefPose(now);mark='wisp';markK=pose.wisp;
   }else if(hold&&!hold.blendFrom&&now-hold.greetAt<900){
    pose=greetPose(now-hold.greetAt);
    mark='sparkle';markK=pose.sparkle;
   }
   if(pose&&isFinite(n.x)&&isFinite(n.y)){
    const dir=h&&h.x<n.x?-1:1;
    x.save();
    x.translate(n.x,n.y-(pose.hop||0));
    x.rotate((pose.lean||0)*dir);
    x.scale(1,pose.squashY||1);
    x.translate(-n.x,-n.y);
    try{return prevNpc.apply(this,arguments)}
    finally{
     x.restore();
     if(mark)drawMark(n.x+38*dir,n.y-128,mark,markK,now);
    }
   }
  }catch(e){}
  return prevNpc.apply(this,arguments);
 };
}
if(typeof drawCompanion==='function'){
 const prevComp=drawCompanion;
 drawCompanion=function(){
  try{
   const now=nowMs(),down=heroDown();
   if(down&&!wasDown)wasDown=true;
   if(!down&&wasDown){wasDown=false;happyAt=now}
   const cp=(typeof compPos!=='undefined')?compPos:null;
   let dx=0,dy=0,sy=1,mark=null,markK=0,arc=0,arcTo=null;
   if(lunge&&cp){
    const p=lungePose(now-lunge.start);
    if(p.phase==='back')lunge=null;
    else{
     const vx=lunge.tx-cp.x,vy=lunge.ty-cp.y;
     const d=Math.hypot(vx,vy)||1;
     const reach=Math.min(52,d*.4)*p.reach;
     dx=vx/d*reach;dy=vy/d*reach*.55;sy=p.stretchY;
     arc=p.arc;arcTo={x:cp.x+dx+vx/d*30,y:cp.y+dy-46};
    }
   }
   if(!lunge&&down){
    const p=mournPose(now);sy=p.droop;dy=p.bob;
    mark='wisp';markK=p.wisp;
   }else if(!lunge&&happyAt&&now-happyAt<HAPPY_MS){
    const p=happyPose(now-happyAt);dy=-p.hop;
    mark='sparkle';markK=p.sparkle;
   }else if(!lunge&&worryAt&&now-worryAt<WORRY_MS){
    const p=worryPose(now-worryAt);
    dy=-p.hop;dx=p.shake;sy=p.squashY;
   }
   if(cp&&(dx||dy||sy!==1)){
    x.save();
    x.translate(cp.x+dx,cp.y+dy);x.scale(1,sy);
    x.translate(-cp.x,-cp.y);
    try{return prevComp.apply(this,arguments)}
    finally{
     x.restore();
     if(arc>0&&arcTo){
      x.save();x.globalAlpha=.8*arc;x.strokeStyle='#ffab91';
      x.lineWidth=3.4;x.lineCap='round';
      x.beginPath();
      x.arc(arcTo.x,arcTo.y,20,-.9,.9);x.stroke();
      x.restore();
     }
     if(mark)drawMark(cp.x+34,cp.y-104,mark,markK,now);
    }
   }
  }catch(e){}
  return prevComp.apply(this,arguments);
 };
}
window.__npcCompanion1778={version:'v1778',
 greetPose,startlePose,griefPose,lungePose,worryPose,mournPose,
 happyPose,startleNear,
 holds(){return holds.size},
 state(){return{holds:holds.size,startles:startles.size,
  lunge:!!lunge,wasDown}},
 greetIn:GREET_IN,greetOut:GREET_OUT,blendMs:BLEND_MS,
 npcStopsAndTalks:true,npcStartle:true,npcGrief:true,
 companionLunge:true,companionWorryMournHappy:true,
 companionHasNoHp:true,extraButton:false,newSql:false};
})();
