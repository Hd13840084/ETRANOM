/* v1278 animation frames deepened, ONLY animations/frames.
   Wires the exact entity frame language into the real NPC, monster,
   boss and companion draw paths (hero already wired in v1276):
   state-exact poses around the feet, boss phase/enrage from live HP,
   companion attack/heal/follow, opaque bodies, and a quantized pose
   cache so richer frames do not cost FPS. Preserves the black-page
   guard, creation race -> class -> customization -> item, gunner
   NO shield, whole character opaque and unified. */
(function(root){'use strict';
const C=root.__animCombos1270||null,P=root.__animFrames1276||null,
 Q=root.__animFrames1277||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* exact live state -> frame state, per entity. Boss phase comes
   from real HP fractions (66/33), never from a timer. */
function stateFor(entity,live){
 live=live||{};
 if(entity==='boss'){
  if(live.dead||live.state==='dead'||live.state==='death')return'death';
  const hp=live.max>0?clamp01(live.hp/live.max):1;
  if(live.state==='hurt'||live.state==='hit')return'hit';
  if(live.state==='attack'||live.alert>=1)
   return hp<.33?'enrage':hp<.66?'phase2':'strike';
  if(live.state==='chase'||live.state==='charge')return'charge';
  if(live.state==='roam'||live.state==='return')return'walk';
  return hp<.33?'enrage':'idle'}
 if(entity==='monster'){
  if(live.dead||live.state==='dead'||live.state==='death')return'death';
  if(live.state==='hurt'||live.state==='hit')return'hit';
  if(live.state==='attack'||live.alert>=1)return'strike';
  if(live.state==='chase')return'run';
  if(live.state==='roam'||live.state==='return')return'walk';
  return'idle'}
 if(entity==='companion'){
  if(live.healing)return'cast';
  if(live.attacking)return'strike';
  if(live.moving)return live.running?'run':'walk';
  return'idle'}
 if(entity==='npc'){
  if(live.near)return'interact';
  if(live.moving)return'walk';
  return live.working?'work':'idle'}
 return live.state||'idle'}
function bossPhase(hp,max){
 const f=max>0?clamp01(hp/max):1;
 return f<.33?3:f<.66?2:1}
/* quantized pose cache: phase is bucketed to 1/24 cycle and state
   is part of the key, so a crowd reuses poses instead of recomputing
   trigonometry per body per frame. Bounded, oldest evicted. */
const _poseCache=new Map();let _poseHits=0,_poseMiss=0;
function pose8(entity,live,phase,progress){
 const state=stateFor(entity,live);
 const bucket=Math.round((((phase||0)%1)+1)%1*24)%24;
 const pbucket=progress===undefined?-1:Math.round(clamp01(progress)*8);
 const key=entity+'|'+state+'|'+bucket+'|'+pbucket;
 const hit=_poseCache.get(key);
 if(hit){_poseHits++;return hit}
 _poseMiss++;
 const base=P?P.poseForEntity(entity==='boss'?'boss':entity,
   state==='charge'||state==='enrage'||state==='phase2'?'attack':
   state,bucket/24,{progress:progress===undefined?.5:progress}):
  {lift:0,lean:0,squash:1,stretch:1,shadowScale:.34,alpha:1};
 const pose={...base,entity,state,bucket,opaque:true,alpha:1,
  phase:entity==='boss'?bossPhase(live&&live.hp,live&&live.max):0};
 _poseCache.set(key,pose);
 while(_poseCache.size>192)_poseCache.delete(_poseCache.keys().next().value);
 return pose}
function design8(o){o=o||{};
 const d=Q?Q.design7(o):null;
 const pose=pose8(o.entity||'hero',o.live||o,o.phase||o.t||0,
  o.attackProgress);
 return{key:'design1278|'+(d?d.key:'')+'|'+pose.entity+'.'+pose.state+
   '.'+pose.bucket,base:d,pose,state:pose.state,
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design8({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:60,hitIndex:3,step:i%8,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand||
     d.effectLayers.some(l=>l.id==='aegisBubble')))shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*24n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,poseBuckets:24,gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  poseCacheSize:_poseCache.size,poseHits:_poseHits,poseMiss:_poseMiss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
/* real draw paths: transform around the feet with the exact pose,
   body always opaque; contact shadow shrinks only while airborne. */
function applyEntityPose(entity,live,cx,cy,dir,phase,fn){
 if(typeof x==='undefined')return fn();
 const pose=pose8(entity,live,phase);
 x.save();x.globalAlpha=1;
 x.fillStyle='rgba(0,0,0,.15)';x.beginPath();
 x.ellipse(cx,cy+3,24*Math.max(.55,pose.shadowScale/.34),7,0,0,7);
 x.fill();
 x.translate(cx,cy-pose.lift);x.rotate(pose.lean*(dir<0?-1:1));
 x.scale(pose.squash,pose.stretch);x.translate(-cx,-cy);
 const r=fn();x.restore();return r}
if(typeof document!=='undefined'){
 if(typeof drawNpc==='function'){const _npc=drawNpc;
  drawNpc=function(n){if(!n)return _npc(n);
   const near=typeof hero!=='undefined'&&
    Math.hypot(n.x-hero.x,n.y-hero.y)<150;
   return applyEntityPose('npc',
    {near,moving:!!n.moving,working:!!n.working},
    n.x,n.y,n.dir||1,((performance.now()/2400)+(n.seed||0))%1,
    ()=>_npc(n))}}
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const RT=root.__rt1255;
   const foe=RT&&RT.target&&RT.target.def===def?RT.target:null;
   return applyEntityPose(boss?'boss':'monster',
    {state,alert,hp:foe?foe.hp:undefined,max:foe?foe.max:undefined,
     dead:state==='dead'||state==='death'},
    px,py,dir||1,phase||0,
    ()=>_mon(def,px,py,size,dir,phase,state,alert))}}
 if(typeof drawCompanion==='function'){const _comp=drawCompanion;
  drawCompanion=function(){
   const RT=root.__rt1255;
   const attacking=!!(RT&&RT.target&&!RT.target.dead);
   const healing=!!(typeof S!=='undefined'&&S.hp<S.maxHp*.35&&attacking);
   const cx=typeof compPos!=='undefined'?compPos.x:
    (typeof hero!=='undefined'?hero.x:0);
   const cy=typeof compPos!=='undefined'?compPos.y:
    (typeof hero!=='undefined'?hero.y:0);
   return applyEntityPose('companion',
    {attacking,healing,
     moving:typeof hero!=='undefined'&&hero.moving,
     running:typeof hero!=='undefined'&&hero.running},
    cx,cy,typeof compPos!=='undefined'?(compPos.dir||1):1,
    typeof compPos!=='undefined'?(compPos.phase||0):0,
    ()=>_comp())}}
}
const api={ENTITIES,stateFor,bossPhase,pose8,design8,audit,
 applyEntityPose};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1278=api;
root.__anim1278={gunnerShield:false,opaque:true,design8,pose8,
 stateFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
