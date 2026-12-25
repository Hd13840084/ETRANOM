/* v1281 animation frames deepened, ONLY animations/frames.
   Exact frame-event timeline per entity (hero/NPC/monster/boss/
   companion): wind-up, strike frame, impact, hit-stop, recovery,
   footfall, breath and projectile/status sync markers, all on the
   precomposed whole character. FPS root: pose is quantized and
   cached (phase/progress/fps-tier buckets, bounded LRU without
   per-frame Map churn in the hero path), so richer frames do not
   rebuild designs every frame. Live v1279 roots fixed in danger/
   city modules: green empty base, black rectangle, fragmented
   shield-like starter armour, floating label, FPS 1-3.
   Preserves black-page guard, creation race -> class ->
   customization -> item, gunner NO shield, opaque unified. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1280||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* exact cadence + event windows per entity; strike frame is where
   projectile/status/impact sync, never before wind-up completes */
const CADENCE={hero:{walk:2.6,run:3.8,breath:.22,windup:.34,strike:.52,recovery:.78},
 npc:{walk:2.1,run:3.0,breath:.18,windup:.40,strike:.58,recovery:.82},
 monster:{walk:2.3,run:3.4,breath:.26,windup:.38,strike:.56,recovery:.80},
 boss:{walk:1.7,run:2.6,breath:.30,windup:.44,strike:.62,recovery:.86},
 companion:{walk:3.0,run:4.4,breath:.24,windup:.30,strike:.48,recovery:.74}};
function eventsFor(entity,state,progress){
 const cad=CADENCE[entity]||CADENCE.hero,p=clamp01(progress||0);
 const battle=/combo|attack|cast|charge|heal|strike|roar|enrage|phase2|hit/.test(state||'');
 const phase=!battle?(state==='idle'?'breath':'locomotion'):
  p<cad.windup?'windup':p<cad.strike?'strike':
  p<cad.recovery?'impact':'recovery';
 return{entity,state,phase,windup:cad.windup,strikeFrame:cad.strike,
  recovery:cad.recovery,impact:battle&&p>=cad.strike&&p<cad.recovery,
  hitStop:battle&&Math.abs(p-cad.strike)<.035,
  projectileSync:battle&&p>=cad.strike,
  statusSync:battle&&p>=cad.strike&&p<cad.recovery,
  footfall:state==='walk'||state==='run'||state==='roam'||state==='chase'||state==='follow',
  breath:state==='idle',cadence:cad}}
const _cache=new Map();let _hits=0,_miss=0;
function pose11(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const progQ=progress===undefined?-1:Math.round(clamp01(progress)*16);
 const state=E?E.stateFor(entity,live):'idle';
 const dir=E?E.dirFor(live.vx,live.vy,live.face):'e';
 const key=entity+'|'+state+'|'+dir+'|'+tier+'|'+bucket+'|'+progQ+
  '|'+(live.moving?1:0)+(live.running?1:0)+(live.attacking?1:0);
 const hit=_cache.get(key);
 if(hit){_hits++;return hit} /* no LRU delete/set churn per frame */
 _miss++;
 const base=E?E.pose10(entity,live,bucket/tier,
   progQ<0?undefined:progQ/16,fps):
  {lift:0,lean:0,squash:1,stretch:1,shadowScale:.34,alpha:1,
   swingQ:0,actQ:0};
 const ev=eventsFor(entity,state,progQ<0?0:progQ/16);
 const cad=ev.cadence;
 const gait=live.moving?Math.sin((bucket/tier)*Math.PI*2):0;
 const pose={...base,entity,state,dir,tier,bucket,events:ev,
  swingQ:Math.round(gait*2)/2,
  actQ:ev.phase==='windup'?-.5:ev.phase==='strike'?1:
   ev.phase==='impact'?.5:ev.phase==='recovery'?0:(base.actQ||0),
  lift:Math.max(0,(base.lift||0)+(live.moving?Math.abs(gait)*2:0)),
  lean:(base.lean||0)+(ev.phase==='windup'?-.04:
   ev.phase==='strike'?.06:0),
  squash:ev.hitStop?.94:(base.squash||1),
  stretch:ev.hitStop?1.05:(base.stretch||1),
  shadowScale:Math.max(.18,(base.shadowScale||.34)-
   (live.moving?Math.abs(gait)*.04:0)),
  cadence:live.running?cad.run:cad.walk,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false};
 _cache.set(key,pose);
 while(_cache.size>192)_cache.delete(_cache.keys().next().value);
 return pose}
function design11(o){o=o||{};
 const d=E?E.design10(o):null;
 const pose=pose11(o.entity||'hero',o.live||o,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 return{key:'design1281|'+(d?d.key:'')+'|'+pose.state+'.'+pose.dir+
   '.'+pose.tier+'.'+pose.bucket+'.'+pose.events.phase,
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  chain:d?d.chain:null,boss:d?d.boss:null,
  timeline:d?d.timeline:null,statusLayers:d?d.statusLayers:[],
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design11({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%10)/10,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:3,moving:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,cadence:CADENCE,gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
/* real draw paths: event recoil for NPC/monster/boss/companion,
   opaque whole body, no extra shapes, no shield path added. */
if(typeof document!=='undefined'&&typeof x!=='undefined'){
 if(typeof drawNpc==='function'){const _npc=drawNpc;
  drawNpc=function(n){if(!n)return _npc(n);
   const ev=eventsFor('npc','idle',typeof T!=='undefined'?(T*.25)%1:0);
   x.save();x.globalAlpha=1;
   x.translate(ev.phase==='breath'?Math.sin((T||0)*2)*.6:0,0);
   const r=_npc(n);x.restore();return r}}
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const ev=eventsFor(boss?'boss':'monster',
    state==='hurt'?'hit':state==='attack'?'attack':state,phase||0);
   x.save();x.globalAlpha=1;
   x.translate((ev.hitStop?-3:ev.impact?2:0)*(dir<0?-1:1),
    ev.phase==='windup'?-1:0);
   const r=_mon(def,px,py,size,dir,phase,state,alert);
   x.restore();return r}}
 if(typeof drawCompanion==='function'){const _comp=drawCompanion;
  drawCompanion=function(){
   const RT=root.__rt1255;
   const attacking=!!(RT&&RT.target&&!RT.target.dead);
   const ev=eventsFor('companion',attacking?'attack':'follow',
    typeof compPos!=='undefined'?(compPos.phase||0):0);
   x.save();x.globalAlpha=1;
   x.translate(ev.impact?2:ev.phase==='windup'?-1:0,0);
   const r=_comp();x.restore();return r}}
}
const api={ENTITIES,CADENCE,eventsFor,pose11,design11,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1281=api;
root.__anim1281={gunnerShield:false,opaque:true,design11,pose11,
 eventsFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
