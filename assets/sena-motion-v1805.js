/* v1805 Sena fix complete one-piece motion-video animation.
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
function pauseAll(){for(const k of Object.keys(VIDS))
 if(VIDS[k].v&&!VIDS[k].v.paused)VIDS[k].v.pause();
 activeState=null}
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
 /* v1805 FPS: cache each 15fps video frame once on an offscreen
    canvas; between video frames blit the cache instead of
    resampling the decoding video every display frame. */
 if(!rec.fc){rec.fc=document.createElement('canvas');
  rec.fc.width=c.w;rec.fc.height=c.h;rec.ft=-1}
 if(Math.abs(rec.v.currentTime-rec.ft)>0.03){
  rec.ft=rec.v.currentTime;
  const g=rec.fc.getContext('2d');
  g.clearRect(0,0,c.w,c.h);
  /* v1805 washed robe root: colour depth baked once per 15fps
     cached frame, never a filter on every display frame (FPS). */
  try{g.filter='contrast(1.16) saturate(1.30) brightness(.93)'}catch(e){}
  g.drawImage(rec.v,0,0,c.w,c.h);
  try{g.filter='none'}catch(e){}}
 const s=bodyH/c.body,W=c.w*s,H=c.h*s;
 x.save();
 /* v1805 opaque body: never inherit a leftover alpha/composite
    from depth/glow overlays (washed transparent Sena live). */
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
 x.ellipse(px,py+2,bodyH*.24,bodyH*.075,0,0,7);x.fill();
 x.translate(px,py);
 x.scale(dir<0?-1:1,1);
 /* v1805 opaque: second source-over pass lifts every semi
    alpha robe pixel toward opaque, same colours/detail. */
 x.drawImage(rec.fc,-c.cx*s,-c.foot*s,W,H);
 x.drawImage(rec.fc,-c.cx*s,-c.foot*s,W,H);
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
const OUT_CYCLE=4+OUT_WALK+4+OUT_WALK;
function outsideAt(t){
 let c=((t%OUT_CYCLE)+OUT_CYCLE)%OUT_CYCLE;
 if(c<4)return{mode:'idle',x:OUT_A[0],y:OUT_A[1],dir:1,q:c/4};
 c-=4;
 if(c<OUT_WALK){const d=c*OUT_SPEED;
  return{mode:'walk',x:OUT_A[0]+d,y:OUT_A[1],dir:1,phase:d/132}}
 c-=OUT_WALK;
 if(c<4)return{mode:'talk',x:OUT_B[0],y:OUT_B[1],dir:-1,q:c/4};
 c-=4;const d=c*OUT_SPEED;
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
const IN_CYCLE=5+IN_WALK+8+IN_WALK;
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
 if(c<5)return{mode:'idle',x:IN_COUNTER[0],y:IN_COUNTER[1],dir:1,q:c/5};
 c-=5;
 if(c<IN_WALK){const p=alongPath(IN_PATH,c*IN_SPEED);
  return{mode:'walk',x:p.x,y:p.y,dir:p.dir,phase:c*IN_SPEED/132}}
 c-=IN_WALK;
 if(c<8)return{mode:'work',x:IN_ALTAR[0],y:IN_ALTAR[1],dir:1,q:c/8};
 c-=8;const p=alongPath([...IN_PATH].reverse(),c*IN_SPEED);
 return{mode:'walk',x:p.x,y:p.y,dir:p.dir,phase:c*IN_SPEED/132};
}
/* Hero-near hold: freeze the cycle clock (no jump on resume) and
   talk facing the hero, so interaction is reachable in every
   state and Sena never walks through the hero. */
function makeHold(){return{heldAt:null,offset:0,coolUntil:0}}
/* v1805 live root: hero standing near froze the cycle forever
   (idle 90s, inside never walked/worked). Talk hold is capped
   at 4s, then the real cycle resumes even while hero watches;
   re-hold only after hero leaves and returns. */
function heldTime(hold,near){
 const now=nowS();
 if(!near){hold.coolUntil=0;
  if(hold.heldAt!==null){hold.offset+=now-hold.heldAt;hold.heldAt=null}}
 else if(hold.heldAt===null&&now>=hold.coolUntil)hold.heldAt=now;
 if(hold.heldAt!==null&&now-hold.heldAt>=4){
  hold.offset+=now-hold.heldAt;hold.heldAt=null;
  hold.coolUntil=now+14}
 return{t:(hold.heldAt!==null?hold.heldAt:now)-hold.offset,
  holding:hold.heldAt!==null};
}
function avoidHero(st,axis){
 if(st.mode!=='walk')return st;
 try{const d=dist(st.x,st.y,hero.x,hero.y);
  if(d<150){const m=(150-d)/150*58;
   if(axis==='y')st.y+=(st.y>=hero.y?1:-1)*m;
   else st.x+=(st.x>=hero.x?1:-1)*m}}catch(e){}
 return st;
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
  if(!heroNear(probe.x,probe.y,1050))pauseAll(); /* v1805 no offscreen decode */
  const near=heroNear(probe.x,probe.y,190);
  const ht=heldTime(outHold,near);
  const st=avoidHero(outsideAt(ht.t),'y');
  if(ht.holding)return{mode:'talk',x:st.x,y:st.y,
   dir:hero.x>=st.x?1:-1,q:0,held1805:true};
  return st;
 };
}
function talkBubble(px,py){
 x.save();x.globalAlpha=1;
 const dots='●'.repeat(1+Math.floor(nowS()*2)%3);
 x.font='800 18px Vazirmatn,Tahoma';
 const w=x.measureText(dots).width+30;
 x.fillStyle='rgba(255,248,230,.96)';
 x.strokeStyle='rgba(217,168,78,.95)';x.lineWidth=2;
 x.beginPath();
 if(x.roundRect)x.roundRect(px-w/2,py-16,w,32,16);
 else x.rect(px-w/2,py-16,w,32);
 x.fill();x.stroke();
 x.beginPath();x.moveTo(px-7,py+15);x.lineTo(px+7,py+15);
 x.lineTo(px,py+25);x.closePath();x.fill();
 x.fillStyle='#7a4a12';x.textAlign='center';x.textBaseline='middle';
 x.fillText(dots,px,py+1);x.restore()}
if(typeof drawNpc==='function'){
 const origDrawNpc=drawNpc;
 drawNpc=function(n){
  if(!n||!n.b||n.b.id!=='temple')return origDrawNpc(n);
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const state=st.mode==='walk'?'walk':
   st.mode==='talk'?'talk':'idle';
  if(!drawClip(state,n.x,n.y,110,n.dir))
   staticSena(n.x,n.y,110,n.dir);
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-142,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
  if(state==='talk')talkBubble(n.x,n.y-180);
 };
}
/* Inside temple: alternating counter idle / altar work with
   real walk between. Keeper layout + talk config follow the
   drawn position each frame, so depth, label, collision and
   interaction stay on Sena in both states. */
function insideState(){
 const probe=insideAt(nowS()-inHold.offset);
 const near=heroNear(probe.x,probe.y,190);
 const ht=heldTime(inHold,near);
 const st=avoidHero(insideAt(ht.t),'x');
 if(ht.holding&&st.mode!=='work')
  return{mode:'talk',x:st.x,y:st.y,dir:hero.x>=st.x?1:-1,held1805:true};
 return st;
}
function syncKeeper(st){
 try{
  /* v1805 root: indoorSize().keeper stayed at old counter
     [950,1181], so collision/depth/talk never followed Sena
     to counter/altar. Mutate the real keeper array. */
  try{const z=indoorSize();if(z&&z.keeper){
   z.keeper[0]=st.x;z.keeper[1]=st.y}}catch(e){}
  const ci=window.__cityInteriors862;
  if(ci&&ci.layout&&typeof curB!=='undefined'&&curB&&curB.id==='temple'){
   const L=ci.layout(curB);L.keeper[0]=st.x;L.keeper[1]=st.y}
  const cfg=(window.__interiorsRemaining1739&&
   window.__interiorsRemaining1739.cfg&&
   window.__interiorsRemaining1739.cfg.temple)||
   (window.__interiors5v1739&&window.__interiors5v1739.cfg&&
   window.__interiors5v1739.cfg.temple); /* v1805 root: cfg was the wrapper object, keeper never synced, talk target stayed at old counter */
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
 if(name)label(st.x,st.y-150,name,'#ffe9a8',20,true);
 if(st.mode==='talk')talkBubble(st.x,st.y-188);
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
if(typeof findNear==='function'){
 const prevFindNear=findNear;
 findNear=function(){
  try{
   if(scene==='city'&&typeof B!=='undefined'){
    const b=B.find(v=>v.id==='temple');
    if(b&&typeof entranceX==='function'){
     const ex=entranceX(b),ey=entranceY(b);
     const st=outsideAt(nowS()-outHold.offset);
     if(hero.y>ey-60&&dist(hero.x,hero.y,ex,ey)<300&&
        dist(hero.x,hero.y,st.x,st.y)>110)
      return{type:'entrance',b,label:'⬆️ ورود به '+b.name}}}
   if(scene==='in'&&typeof curB!=='undefined'&&curB&&curB.id==='temple'){
    const st=insideState();
    if(dist(hero.x,hero.y,st.x,st.y)<285)
     return{type:'keeper',tx:st.x,ty:st.y+64,
      label:'✋ صحبت با '+curB.npc}}
  }catch(e){}
  return prevFindNear()}}
window.__senaMotion1805={version:'v1805',clips:CLIPS,
 states:['idle','walk','talk','work'],lazy:true,cached:true,
 inPreload:false,staticFallback:true,onlySena:true,
 outsideAt,insideAt,outCycle:OUT_CYCLE,inCycle:IN_CYCLE,
 counter:IN_COUNTER,altar:IN_ALTAR,holdCap:4,opaqueDoubleDraw:true,
 active:()=>activeState,
 ready:()=>Object.keys(VIDS).filter(k=>VIDS[k].ready),
 supported:vp9AlphaOk,extraButton:false,newSql:false};

})();
