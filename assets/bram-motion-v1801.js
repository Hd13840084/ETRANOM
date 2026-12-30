/* v1801 Bram complete one-piece motion-video animation.
   Eron approved Bram's exact 4 clips and ordered them applied:
   outside smithy connected idle -> walk -> talk, inside smithy work.
   Clips are transparent VP9 alpha WebM, lazy-loaded on first need and
   cached on device; they are NOT in the unified preload manifest.
   Static whole sprite stays as fallback until a clip is ready and
   wherever VP9 alpha is unsupported. Only Bram changes; every other
   NPC keeps the v1798 static whole sprite. Identity, service,
   quests, label, depth order and collision are untouched: drawing
   happens inside the same depth-sorted entity callbacks. */
(function(){
'use strict';
const CLIPS={
 idle:{src:'assets/bram-motion-v1801/bram-idle.webm',w:236,h:320,cx:108.5,foot:317,body:312},
 walk:{src:'assets/bram-motion-v1801/bram-walk.webm',w:234,h:320,cx:109.5,foot:318,body:309},
 talk:{src:'assets/bram-motion-v1801/bram-talk.webm',w:252,h:320,cx:113.5,foot:317,body:314},
 work:{src:'assets/bram-motion-v1801/bram-work-inside.webm',w:242,h:320,cx:103.5,foot:269,body:195}};
const CACHE='etranom-bram-motion-v1';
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
   if(!res||!res.ok)throw new Error('bram clip HTTP '+(res&&res.status));
   const blob=await res.blob();
   if(!blob||blob.size<1000)throw new Error('bram clip empty');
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
function staticBram(px,py,H,dir){
 const st=window.__npcStatic1798;
 if(st&&st.drawWhole)return st.drawWhole(x,st.designFor('smith','برام'),px,py,H,dir);
 return false;
}
/* Outside smithy: same npcState route/modes as every NPC, so walk
   follows his real patrol path; talk when the state talks or the
   hero stands near; otherwise living idle. */
if(typeof drawNpc==='function'){
 const origDrawNpc=drawNpc;
 drawNpc=function(n){
  if(!n||!n.b||n.b.id!=='smith')return origDrawNpc(n);
  const st=npcState(n);n.x=st.x;n.y=st.y;n.dir=st.dir;
  const nearHero=(typeof hero!=='undefined')&&
   dist(n.x,n.y,hero.x,hero.y)<300;
  const state=st.mode==='walk'?'walk':
   (st.mode==='talk'||nearHero)?'talk':'idle';
  if(!drawClip(state,n.x,n.y,108,n.dir))
   staticBram(n.x,n.y,108,n.dir);
  const q=(typeof S!=='undefined'&&S.quests)?S.quests[n.b.id]:null;
  const qm=n.b.infoOnly?'':!q||q.state==='done'?' !':
   q.state==='ready'?' ?':'';
  if(dist(n.x,n.y,hero.x,hero.y)<470||qm===' ?')
   label(n.x,n.y-120,n.b.icon+' '+n.b.npc+qm,n.b.acc,20,true);
 };
}
/* Inside smithy: work clip at the keeper spot, same hooks and
   label contract as the static interior painter. */
const origMature=window.__drawMatureInteriorNpc1297;
window.__drawMatureInteriorNpc1297=function(nx,ny,role,name,dir){
 if(role!=='smith')
  return origMature?origMature(nx,ny,role,name,dir):false;
 if(!drawClip('work',nx,ny,116,dir||1))
  staticBram(nx,ny,116,dir||1);
 if(name)label(nx,ny-128,name,'#ffe9a8',20,true);
 return true;
};
const origEarly=window.__drawInteriorNpcEarly1400;
window.__drawInteriorNpcEarly1400=function(nx,ny,role,dir){
 if(role!=='smith')
  return origEarly?origEarly(nx,ny,role,dir):0;
 if(!drawClip('work',nx,ny,116,dir||1))
  staticBram(nx,ny,116,dir||1);
 return 116;
};
window.__bramMotion1801={version:'v1801',clips:CLIPS,
 states:['idle','walk','talk','work'],lazy:true,cached:true,
 inPreload:false,staticFallback:true,onlyBram:true,
 active:()=>activeState,
 ready:()=>Object.keys(VIDS).filter(k=>VIDS[k].ready),
 supported:vp9AlphaOk,extraButton:false,newSql:false};
})();
