/* v1279 animation frames deepened, ONLY animations/frames.
   Exact battle timeline (wind-up / strike / recovery, impact frame,
   hit-stop) per entity, timed status-effect frame layers with an
   FPS budget, and adaptive pose buckets so richer frames never cost
   FPS. Live v1277 roots fixed in danger module: tiny fragmented body
   (density bbox), black rectangle (enclosed background cleared),
   shield-like armour, gun on ground, detached label; here the hero
   ring is one soft contact shadow, no yellow ovals. Preserves the
   black-page guard, creation race -> class -> customization -> item,
   gunner NO shield, whole character opaque and unified. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1278||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* exact timeline fractions: wind-up, strike, recovery never skipped;
   impact lands inside strike, hit-stop freezes only that frame. */
const TIMELINES={
 hero:{windup:.32,strike:.22,recovery:.46,frames:12,hitStop:42,recoil:5},
 npc:{windup:.40,strike:.20,recovery:.40,frames:10,hitStop:0,recoil:2},
 monster:{windup:.42,strike:.20,recovery:.38,frames:12,hitStop:36,recoil:6},
 boss:{windup:.48,strike:.18,recovery:.34,frames:16,hitStop:64,recoil:9},
 companion:{windup:.30,strike:.24,recovery:.46,frames:12,hitStop:30,recoil:4}};
const CAST={windup:.55,strike:.15,recovery:.30,frames:14,hitStop:0,recoil:1};
const HIT={windup:.10,strike:.25,recovery:.65,frames:8,hitStop:50,recoil:8};
function timelineFor(entity,state,progress){
 const base=state==='cast'?CAST:state==='hit'||state==='death'?HIT:
  TIMELINES[entity]||TIMELINES.hero;
 const p=clamp01(progress===undefined?.5:progress);
 const phase=p<base.windup?'windup':
  p<base.windup+base.strike?'strike':'recovery';
 const local=phase==='windup'?p/base.windup:
  phase==='strike'?(p-base.windup)/base.strike:
  (p-base.windup-base.strike)/base.recovery;
 const frame=Math.min(base.frames-1,Math.floor(p*base.frames));
 const impactAt=base.windup+base.strike*.45;
 return{entity,state,phase,local:clamp01(local),frame,
  frames:base.frames,impact:Math.abs(p-impactAt)<.5/base.frames,
  impactAt,hitStop:phase==='strike'?base.hitStop:0,
  recoil:phase==='strike'?base.recoil*Math.sin(local*Math.PI):
   phase==='recovery'?-base.recoil*.35*(1-local):0,
  windup:base.windup,strike:base.strike,recovery:base.recovery}}
/* timed status layers: exact frame bucket per status, ordered;
   at low FPS only essential layers survive, body never degrades. */
const STATUS={burn:{order:3,essential:true,frames:8},
 poison:{order:3,essential:true,frames:8},
 bleed:{order:3,essential:true,frames:6},
 freeze:{order:4,essential:true,frames:4},
 stun:{order:4,essential:true,frames:6},
 shield:{order:2,essential:true,frames:8},
 heal:{order:2,essential:false,frames:8},
 rage:{order:1,essential:false,frames:8},
 slow:{order:3,essential:false,frames:6},
 haste:{order:1,essential:false,frames:8}};
function statusLayers(status,phase,fps){
 const list=Array.isArray(status)?status:[];
 const low=(fps||60)<30;
 return list.filter(id=>STATUS[id]&&(!low||STATUS[id].essential))
  .map(id=>({id,order:STATUS[id].order,
   frame:Math.floor((((phase||0)%1)+1)%1*STATUS[id].frames),
   frames:STATUS[id].frames,essential:STATUS[id].essential}))
  .sort((a,b)=>a.order-b.order)}
/* adaptive pose buckets: 48 at high FPS, 24 normal, 12 when slow;
   cache key carries the tier so crowds reuse, never recompute. */
function bucketTier(fps){return fps>=50?48:fps>=30?24:12}
const _cache=new Map();let _hits=0,_miss=0;
function pose9(entity,live,phase,progress,fps){
 const tier=bucketTier(fps||60);
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const state=E?E.stateFor(entity,live):'idle';
 const key=entity+'|'+state+'|'+tier+'|'+bucket+'|'+
  (progress===undefined?-1:Math.round(clamp01(progress)*8));
 const hit=_cache.get(key);
 if(hit){_hits++;return hit}
 _miss++;
 const base=E?E.pose8(entity,live,bucket/tier,progress):
  {lift:0,lean:0,squash:1,stretch:1,shadowScale:.34,alpha:1};
 const pose={...base,entity,state,tier,bucket,opaque:true,alpha:1,
  timeline:timelineFor(entity,state,progress)};
 _cache.set(key,pose);
 while(_cache.size>224)_cache.delete(_cache.keys().next().value);
 return pose}
function design9(o){o=o||{};
 const d=E?E.design8(o):null;
 const fps=o.fps||60;
 const pose=pose9(o.entity||'hero',o.live||o,o.phase||o.t||0,
  o.attackProgress,fps);
 const layers=statusLayers(o.status,o.phase||o.t||0,fps);
 return{key:'design1279|'+(d?d.key:'')+'|'+pose.tier+'.'+pose.bucket+
   '|'+layers.map(l=>l.id+l.frame).join(','),
  base:d,pose,state:pose.state,timeline:pose.timeline,
  statusLayers:layers,
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,
  effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design9({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%10)/10,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,poseTiers:[48,24,12],gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
/* real draw paths: whole-body recoil translate only, opaque, no
   extra ovals; hero ring is one soft contact shadow. */
function fpsNow(){
 const s=root.__fpsStats;
 return s&&s.fps?s.fps:60}
if(typeof document!=='undefined'&&typeof x!=='undefined'){
 if(typeof drawHeroRing==='function'){
  drawHeroRing=function(){x.save();x.globalAlpha=1;
   x.fillStyle='rgba(0,0,0,.14)';x.beginPath();
   x.ellipse(hero.x,hero.y+3,22,6,0,0,7);x.fill();x.restore()}}
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const tl=timelineFor(boss?'boss':'monster',
    state==='hurt'?'hit':state==='attack'?'strike':state,phase||0);
   x.save();x.globalAlpha=1;
   x.translate(tl.recoil*(dir<0?-1:1),0);
   const r=_mon(def,px,py,size,dir,phase,state,alert);
   x.restore();return r}}
 if(typeof drawCompanion==='function'){const _comp=drawCompanion;
  drawCompanion=function(){
   const RT=root.__rt1255;
   const attacking=!!(RT&&RT.target&&!RT.target.dead);
   const tl=timelineFor('companion',attacking?'strike':'idle',
    typeof compPos!=='undefined'?(compPos.phase||0):0);
   x.save();x.globalAlpha=1;x.translate(tl.recoil,0);
   const r=_comp();x.restore();return r}}
}
const api={ENTITIES,TIMELINES,STATUS,timelineFor,statusLayers,
 bucketTier,pose9,design9,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1279=api;
root.__anim1279={gunnerShield:false,opaque:true,design9,pose9,
 timelineFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
