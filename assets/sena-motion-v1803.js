/* v1803 Sena complete one-piece motion-video animation.
   Eron approved Sena's exact 4 clips and ordered them applied:
   outside Elements Temple connected idle -> walk -> talk, inside temple
   alternating counter idle and altar work.
   Like Bram v1802, Sena owns a real 300px road patrol at gait
   speed (never walk-in-place), and inside she really walks
   counter <-> altar between states.
   Clips are transparent VP9 alpha WebM, lazy-loaded on first need and
   cached on device; they are NOT in the unified preload manifest.
   Static whole sprite stays as fallback until a clip is ready and
   wherever VP9 alpha is unsupported. Only Sena changes; every other
   NPC keeps the v1798 static whole sprite. Identity, service,
   quests, label, depth order and collision are untouched: drawing
   happens inside the same depth-sorted entity callbacks. */
(function(){
'use strict';
const CLIPS={
 idle:{src:'assets/sena-motion-v1803/sena-idle.webm',w:176,h:320,cx:83,foot:319,body:290},
 walk:{src:'assets/sena-motion-v1803/sena-walk.webm',w:176,h:320,cx:80.5,foot:319,body:302},
 talk:{src:'assets/sena-motion-v1803/sena-talk.webm',w:176,h:320,cx:83.5,foot:319,body:290},
 work:{src:'assets/sena-motion-v1803/sena-work-inside.webm',w:238,h:320,cx:116,foot:309,body:287}};
const CACHE='etranom-sena-motion-v1';
let supported=null;
function vp9AlphaOk(){
 if(supported!==null)return supported;
 try{const v=document.createElement('video');
  supported=!!(v.canPlayType&&v.canPlayType('video/webm; codecs="vp9"'))}
 catch(e){supported=false}
 return supported;
}
const VIDS={};
function videoFor(state){
 let rec=VIDS[state];
 if(rec)return rec;
 const c=CLIPS[state];
 const v=document.createElement('video');
 v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';
 v.setAttribute('muted','');v.setAttribute('playsinline','');
 rec=VIDS[state]={v,ready:false,failed:false};
 v.addEventListener('canplay',()=>{rec.ready=true});
 v.addEventListener('error',()=>{rec.failed=true;rec.ready=false});
 /* Lazy + device cache: first need fetches the clip once, later
    entries play from Cache Storage with no repeat download. */
 const load=async()=>{
  try{
   let res=null;
   if(window.caches){const cache=await caches.open(CACHE);
    res=await cache.match(c.src);
    if(!res){res=await fetch(c.src);
     if(res&&res.ok){try{await cache.put(c.src,res.clone())}catch(e){}}}}
   else res=await fetch(c.src);
   if(!res||!res.ok)throw new Error('sena clip HTTP '+(res&&res.status));
   const blob=await res.blob();
   if(!blob||blob.size<1000)throw new Error('sena clip empty');
   v.src=URL.createObjectURL(blob);
  }catch(e){rec.failed=true}
 };
 load();
 return rec;
}
let activeState=null;
function drawClip(state,px,py,bodyH,dir){
 if(!vp9AlphaOk())return false;
 const rec=videoFor(state),c=CLIPS[state];
 if(activeState!==state){
  for(const k of Object.keys(VIDS))
   if(k!==state&&VIDS[k].v&&!VIDS[k].v.paused)VIDS[k].v.pause();
  activeState=state;
 }
 if(rec.failed||!rec.ready||rec.v.readyState<2||!rec.v.videoWidth)
  return false;
 if(rec.v.paused){const p=rec.v.play();if(p&&p.catch)p.catch(()=>{})}
 const s=bodyH/c.body,W=c.w*s,H=c.h*s;
 x.save();
 x.translate(px,py);
 x.scale(dir<0?-1:1,1);
 /* Feet anchored at py, body centre on px: per-clip cx/foot from
    measured alpha bounds, work clip body is smaller in frame. */
 x.drawImage(rec.v,-c.cx*s,-c.foot*s,W,H);
 x.restore();
 return true;
}
function staticSena(px,py,H,dir){
 const st=window.__npcStatic1798;
 if(st&&st.drawWhole)return st.drawWhole(x,st.designFor('temple','سنا'),px,py,H,dir);
 return false;
}
/* ---- v1803 real movement state machines (pure, testable) ---- */
function nowS(){try{if(typeof T!=='undefined'&&isFinite(T))return T}catch(e){}
 return performance.now()/1000}
/* Outside: idle west -> walk east 300px at gait speed -> talk ->
   walk back west, on the open road south of Elements Temple. Position
   is a pure function of cycle time, so every frame really moves. */
const OUT_A=[2750,640],OUT_B=[3050,640],OUT_SPEED=115;
const OUT_WALK=Math.abs(OUT_B[0]-OUT_A[0])/OUT_SPEED;
const OUT_CYCLE=6+OUT_WALK+5+OUT_WALK;
function outsideAt(t){
 let c=((t%OUT_CYCLE)+OUT_CYCLE)%OUT_CYCLE;
 if(c<6)return{mode:'idle',x:OUT_A[0],y:OUT_A[1],dir:1,q:c/6};
 c-=6;
 if(c<OUT_WALK){const d=c*OUT_SPEED;
  return{mode:'walk',x:OUT_A[0]+d,y:OUT_A[1],dir:1,phase:d/132}}
 c-=OUT_WALK;
 if(c<5)return{mode:'talk',x:OUT_B[0],y:OUT_B[1],dir:-1,q:c/5};
 c-=5;const d=c*OUT_SPEED;
 return{mode:'walk',x:OUT_B[0]-d,y:OUT_B[1],dir:-1,phase:d/132};
}
/* Inside: fixed idle beside east counter (visible in aisle, never
   hidden behind it) -> real walk north to beside altar/dais ->
   work -> walk back. Waypoints on open floor, never on objects. */
const IN_COUNTER=[680,1150],IN_ALTAR=[704,980];
const IN_PATH=[[680,1150],[680,980],[704,980]];
const IN_SPEED=140;
function pathLen(pts){let L=0;for(let i=1;i<pts.length;i++)
 L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);return L}
const IN_WALK=pathLen(IN_PATH)/IN_SPEED;
const IN_CYCLE=8+IN_WALK+12+IN_WALK;
function alongPath(pts,d){
 for(let i=1;i<pts.length;i++){
  const a=pts[i-1],b=pts[i],seg=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(d<=seg){const q=seg?d/seg:0;
   return{x:a[0]+(b[0]-a[0])*q,y:a[1]+(b[1]-a[1])*q,
    dir:b[0]>=a[0]?1:-1}}
  d-=seg}
 const e=pts[pts.length-1];return{x:e[0],y:e[1],dir:1};
}
function insideAt(t){
 let c=((t%IN_CYCLE)+IN_CYCLE)%IN_CYCLE;
 if(c<8)return{mode:'idle',x:IN_COUNTER[0],y:IN_COUNTER[1],dir:1,q:c/8};
 c-=8;
 if(c<IN_WALK){const p=alongPath(IN_PATH,c*IN_SPEED);
  return{mode:'walk',x:p.x,y:p.y,dir:p.dir,phase:c*IN_SPEED/132}}
 c-=IN_WALK;
 if(c<12)return{mode:'work',x:IN_ALTAR[0],y:IN_ALTAR[1],dir:1,q:c/12};
 c-=12;const p=alongPath([...IN_PATH].reverse(),c*IN_SPEED);
 return{mode:'walk',x:p.x,y:p.y,dir:p.dir,phase:c*IN_SPEED/132};
}
/* Hero-near hold: freeze the cycle clock (no jump on resume) and
   talk facing the hero, so interaction is reachable in every
   state and Sena never walks through the hero. */
function makeHold(){return{heldAt:null,offset:0}}
function heldTime(hold,near){
 const now=nowS();
 if(near&&hold.heldAt===null)hold.heldAt=now;
 if(!near&&hold.heldAt!==null){
  hold.offset+=now-hold.heldAt;hold.heldAt=null}
 return (hold.heldAt!==null?hold.heldAt:now)-hold.offset;
}
const outHold=makeHold(),inHold=makeHold();
function heroNear(px,py,r){
 try{return typeof hero!=='undefined'&&hero&&
  dist(px,py,hero.x,hero.y)<r}catch(e){return false}}
/* npcState override for Sena only: placeNpcs, collision,
   interaction, depth sort and drawing all read the same real
   moving position. Every other NPC keeps the generic state. */
if(typeof npcState==='function'){
 const prevNpcState=npcState;
 npcState=function(n){
  if(!n||!n.b||n.b.id!=='temple'||n.scene!=='city')
   return prevNpcState(n);
  const probe=outsideAt(nowS()-outHold.offset);
  const near=heroNear(probe.x,probe.y,190);
  const st=outsideAt(heldTime(outHold,near));
  if(near)return{mode:'talk',x:st.x,y:st.y,
   dir:hero.x>=st.x?1:-1,q:0,held1803:true};
  return st;
 };
}
if(typeof drawNpc==='function'){
 const origDrawNpc=drawNpc;
 drawNpc=function(n){
  if(!n||!n.b||n.b.id!=='temple')return origDrawNpc(n);
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const state=st.mode==='walk'?'walk':
   st.mode==='talk'?'talk':'idle';
  if(!drawClip(state,n.x,n.y,108,n.dir))
   staticSena(n.x,n.y,108,n.dir);
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-120,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
 };
}
/* Inside temple: alternating counter idle / altar work with
   real walk between. Keeper layout + talk config follow the
   drawn position each frame, so depth, label, collision and
   interaction stay on Sena in both states. */
function insideState(){
 const probe=insideAt(nowS()-inHold.offset);
 const near=heroNear(probe.x,probe.y,190);
 const st=insideAt(heldTime(inHold,near));
 if(near&&st.mode!=='work')
  return{mode:'talk',x:st.x,y:st.y,dir:hero.x>=st.x?1:-1,held1803:true};
 return st;
}
function syncKeeper(st){
 try{
  const ci=window.__cityInteriors862;
  if(ci&&ci.layout&&typeof curB!=='undefined'&&curB&&curB.id==='temple'){
   const L=ci.layout(curB);L.keeper[0]=st.x;L.keeper[1]=st.y}
  const cfg=window.__interiorsRemaining1739||window.__interiors5v1739&&
   window.__interiorsRemaining1739||window.__interiors5v1739.cfg.temple;
  if(cfg){cfg.keeper[0]=st.x;cfg.keeper[1]=st.y;
   cfg.talk=[420,900,760,1300,620]}
 }catch(e){}
}
function drawInside(name){
 const st=insideState();syncKeeper(st);
 const clip=st.mode==='work'?'work':st.mode==='walk'?'walk':
  st.mode==='talk'?'talk':'idle';
 if(!drawClip(clip,st.x,st.y,116,st.dir))
  staticSena(st.x,st.y,116,st.dir);
 if(name)label(st.x,st.y-128,name,'#ffe9a8',20,true);
 return st;
}
const origMature=window.__drawMatureInteriorNpc1297;
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir){
 if(role!=='temple')
  return origMature?origMature(nx,ny,role,name,dir):false;
 drawInside(name);
 return true;
};
const origEarly=window.__drawInteriorNpcEarly1400;
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir){
 if(role!=='temple')
  return origEarly?origEarly(nx,ny,role,dir):0;
 drawInside('');
 return 116;
};
window.__senaMotion1803={version:'v1803',clips:CLIPS,
 states:['idle','walk','talk','work'],lazy:true,cached:true,
 inPreload:false,staticFallback:true,onlySena:true,
 outsideAt,insideAt,outCycle:OUT_CYCLE,inCycle:IN_CYCLE,
 counter:IN_COUNTER,altar:IN_ALTAR,
 active:()=>activeState,
 ready:()=>Object.keys(VIDS).filter(k=>VIDS[k].ready),
 supported:vp9AlphaOk,extraButton:false,newSql:false};

})();
