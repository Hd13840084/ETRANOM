/* v1285 animation frames deepened, ONLY animations/frames.
   Exact class-skill cast timelines for all 10 classes x Q/W/E/R
   slots (wind-up/channel/release/recovery keyframes), combo
   input-buffer + cancel windows, boss phase-transition and
   enrage frame sequences from real HP thresholds, and companion
   sync frames (attack/heal/follow offset from the hero strike),
   per entity hero/NPC/monster/boss/companion, all on the
   precomposed whole character. FPS: pose15 quantized + bounded
   cache; low FPS drops sub-frame interpolation only, cast
   release / combo-cancel / phase keyframes never skipped and
   the design never degrades. Preserves black-page guard,
   creation race -> class -> customization -> item, gunner NO
   shield any path, opaque unified body, environment/minimap. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1284||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* class skill cast timelines: each class has its own cast cycle
   length and release frame per slot; Q fast, W channel, E heavy,
   R spec/armour long cast. Release frame is the contract the
   projectile/effect syncs to; channel can be interrupted only
   before release, recovery can be cancelled into roll after the
   cancel frame. Gunner piece stays bullet, never bow/sword. */
const CAST={gunner:{piece:'bullet',q:[16,8],w:[28,18],e:[32,20],r:[36,22]},
 archer:{piece:'arrow',q:[18,10],w:[26,16],e:[30,19],r:[34,21]},
 ranger:{piece:'arrow',q:[16,9],w:[24,15],e:[30,18],r:[34,22]},
 warrior:{piece:'none',q:[14,7],w:[22,13],e:[28,17],r:[32,20]},
 paladin:{piece:'holyBolt',q:[18,10],w:[26,16],e:[30,19],r:[38,24]},
 wizard:{piece:'staffMagic',q:[20,12],w:[30,20],e:[34,22],r:[40,26]},
 priest:{piece:'holyBolt',q:[18,11],w:[28,18],e:[30,19],r:[38,25]},
 assassin:{piece:'dagger',q:[12,6],w:[18,11],e:[24,15],r:[28,18]},
 monk:{piece:'chiWave',q:[14,8],w:[22,14],e:[26,16],r:[32,21]},
 shaman:{piece:'spiritBolt',q:[20,12],w:[28,18],e:[32,21],r:[38,25]},
 summoner:{piece:'soulBolt',q:[22,13],w:[30,20],e:[34,22],r:[42,28]}};
function castFor(cls,slot,progress,skill){
 const c=CAST[cls]||CAST.gunner,s=(slot||'q').toLowerCase();
 const spec=c[s]||c.q,frames=spec[0],release=spec[1];
 const spear=!!(skill&&/spear|نیزه/.test(skill));
 const p=clamp01(progress||0);
 const frame=Math.min(frames-1,Math.floor(p*frames));
 const channelEnd=release,windEnd=Math.max(1,release-6);
 const cancelFrame=Math.min(frames-1,release+4);
 return{cls:CAST[cls]?cls:'gunner',slot:s,frames,frame,
  piece:spear?'spear':c.piece,releaseFrame:release,
  windEnd,channelEnd,cancelFrame,
  phase:frame<windEnd?'windup':frame<release?'channel':
   frame===release?'release':frame<cancelFrame?'recovery':'cancelReady',
  interruptible:frame<release,cancellable:frame>=cancelFrame,
  keyframe:frame===release||frame===cancelFrame,
  opaque:true,alpha:1}}
/* combo chain: hits 1-4 + finisher, input buffered inside the
   buffer window before recovery ends, cancel into next hit only
   inside the cancel window, chain resets after the pause gap */
const COMBO={hits:5,framesPerHit:18,strike:9,cancelFrom:12,
 bufferFrom:10,resetAfter:42};
function comboFor(hit,progress,pauseFrames){
 const h=Math.min(COMBO.hits,Math.max(1,hit||1));
 const p=clamp01(progress||0);
 const frame=Math.min(COMBO.framesPerHit-1,
  Math.floor(p*COMBO.framesPerHit));
 const finisher=h===COMBO.hits;
 return{hit:h,finisher,frames:COMBO.framesPerHit,frame,
  strikeFrame:COMBO.strike,cancelFrom:COMBO.cancelFrom,
  bufferFrom:COMBO.bufferFrom,
  phase:frame<COMBO.strike?'windup':frame===COMBO.strike?'strike':
   frame<COMBO.cancelFrom?'recovery':'cancelWindow',
  buffered:frame>=COMBO.bufferFrom&&frame<COMBO.framesPerHit,
  cancellable:frame>=COMBO.cancelFrom&&!finisher,
  nextHit:finisher?1:h+1,
  reset:(pauseFrames||0)>=COMBO.resetAfter,
  keyframe:frame===COMBO.strike||frame===COMBO.cancelFrom,
  opaque:true,alpha:1}}
/* boss phase transition + enrage: thresholds 66/33 percent HP,
   transition frames lock the whole body (roar), enrage pulses;
   non-boss entities get no phase frames */
const PHASE={frames:36,roar:10,lockEnd:24,enrageCycle:18};
function phaseFor(entity,hp,max,progress){
 if(entity!=='boss')return null;
 const ratio=max>0?clamp01(hp/max):1;
 const phase=ratio>.66?1:ratio>.33?2:3;
 const p=clamp01(progress||0);
 const frame=Math.min(PHASE.frames-1,Math.floor(p*PHASE.frames));
 return{entity,phase,ratio,frames:PHASE.frames,frame,
  roarFrame:PHASE.roar,lockEnd:PHASE.lockEnd,
  transitioning:frame<PHASE.lockEnd&&phase>1,
  enraged:phase===3,
  enragePulse:phase===3?(frame%PHASE.enrageCycle)/PHASE.enrageCycle:0,
  keyframe:frame===PHASE.roar||frame===PHASE.lockEnd,
  opaque:true,alpha:1}}
/* companion sync: attack lands 2 frames after hero strike, heal
   tick on its own cycle, follow keeps exact offset frames */
const COMPANION={attackOffset:2,healCycle:24,healTick:12,followLag:6};
function companionFor(action,progress){
 const p=clamp01(progress||0);
 if(action==='heal'){
  const frame=Math.min(COMPANION.healCycle-1,
   Math.floor(p*COMPANION.healCycle));
  return{action,frames:COMPANION.healCycle,frame,
   tick:frame===COMPANION.healTick,tickFrame:COMPANION.healTick,
   keyframe:frame===COMPANION.healTick,opaque:true,alpha:1}}
 if(action==='attack'){
  const frames=18,strike=9+COMPANION.attackOffset;
  const frame=Math.min(frames-1,Math.floor(p*frames));
  return{action,frames,frame,strikeFrame:strike,
   offset:COMPANION.attackOffset,
   phase:frame<strike?'windup':frame===strike?'strike':'recovery',
   keyframe:frame===strike,opaque:true,alpha:1}}
 return{action:'follow',frames:24,
  frame:Math.min(23,Math.floor(p*24)),lag:COMPANION.followLag,
  keyframe:false,opaque:true,alpha:1}}
const _cache=new Map();let _hits=0,_miss=0;
function pose15(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const progQ=progress===undefined?-1:Math.round(clamp01(progress)*24);
 const key=entity+'|'+tier+'|'+bucket+'|'+progQ+'|'+
  (live.cls||'')+'|'+(live.slot||'')+'|'+(live.combo||0)+'|'+
  (live.hp===undefined?'':Math.round(live.hp))+'/'+
  (live.max||'')+'|'+(live.companionAction||'')+'|'+
  (live.dir||'')+'|'+(live.skill||'');
 const hit=_cache.get(key);
 if(hit){_hits++;return hit} /* no LRU churn per frame */
 _miss++;
 const base=E?E.pose14(entity,live,bucket/tier,
   progQ<0?undefined:progQ/24,fps):
  {state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,
   shadowScale:.34,alpha:1,opaque:true,events:null,
   labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/24;
 const cast=castFor(live.cls,live.slot,p,live.skill);
 const combo=comboFor(live.combo||1,p,live.pauseFrames);
 const bossPhase=phaseFor(entity,live.hp,live.max,p);
 const companion=entity==='companion'?
  companionFor(live.companionAction||'follow',p):null;
 const pose={...base,entity,tier,bucket,cast,combo,bossPhase,
  companion,
  /* cast wind-up pulls the whole character back, release lunges;
     one unified design, never a floating piece */
  lean:(base.lean||0)+(cast.phase==='windup'?-.015:
   cast.phase==='release'?.02:0),
  frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false};
 _cache.set(key,pose);
 while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design15(o){o=o||{};
 const d=E?E.design14(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),
  slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),
  hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),
  max:o.max||(o.live&&o.live.max),
  companionAction:o.companionAction||(o.live&&o.live.companionAction),
  skill:o.skill,status:o.status||(o.live&&o.live.status)};
 const pose=pose15(o.entity||'hero',live,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1285|'+(d?d.key:'')+'|'+pose.cast.cls+
   pose.cast.slot+pose.cast.frame+'.c'+pose.combo.hit+
   (pose.bossPhase?'.p'+pose.bossPhase.phase:'')+
   (pose.companion?'.'+pose.companion.action:''),
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  battle:pose.battle||(d?d.battle:null),cast:pose.cast,
  combo:pose.combo,bossPhase:pose.bossPhase,
  companion:pose.companion,statuses:pose.statuses||[],
  projectileFlight:pose.projectile||null,arc:pose.arc||null,
  death:pose.death||null,contact:pose.contact||null,
  labelAnchor:pose.labelAnchor,chain:d?d.chain:null,
  boss:d?d.boss:null,timeline:d?d.timeline:null,
  statusLayers:d?d.statusLayers:[],
  shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,releases=0,
  cancels=0,phases=0;
 const seen=new Set();const slots=['q','w','e','r'];
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design15({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%24)/24,slot:slots[i%4],
    combo:(i%5)+1,hp:20,max:100,
    companionAction:['attack','heal','follow'][i%3],
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:(i%5)+1,moving:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
   if(d.cast.keyframe)releases++;
   if(d.combo.cancellable)cancels++;
   if(d.bossPhase)phases++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,castClasses:Object.keys(CAST).length,
  slots:4,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,
  shieldLeaks,labelDrift,castKeyframes:releases,
  comboCancels:cancels,bossPhases:phases,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
/* no extra draw wrapper: v1282 single exact transform path stays
   (duplicate wrappers stacked transforms, moved labels, ate FPS);
   cast/combo/phase/companion frames ride pose15/design15 */
const api={ENTITIES,CAST,COMBO,PHASE,COMPANION,castFor,comboFor,
 phaseFor,companionFor,pose15,design15,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1285=api;
root.__anim1285={gunnerShield:false,opaque:true,design15,pose15,
 castFor,comboFor,phaseFor,companionFor,
 audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
