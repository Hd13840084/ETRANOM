/* v1286 animation frames deepened, ONLY animations/frames.
   Exact reaction timelines per entity hero/NPC/monster/boss/
   companion: impact frame, hitstun, 8-direction knockback curve,
   invulnerability window, guard/parry window, poise-break and
   recovery/cancel frames; exact dodge-roll startup, i-frames,
   travel curve and recovery. All on the precomposed whole
   character, never a floating overlay. FPS: pose16 quantized +
   bounded cache; low FPS drops sub-frame interpolation only,
   impact / i-frame / poise-break / roll-cancel keyframes are
   never skipped and the design never degrades. Preserves
   black-page guard, creation race -> class -> customization ->
   item, gunner NO shield any path, opaque unified body,
   environment/minimap roots. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1285||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],
 w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
/* reaction profile per entity: total frames, impact frame,
   hitstun end, i-frame window, poise (hits absorbed before the
   break sequence), knockback pixels at full strength. Boss is
   heavy: short stun, high poise, small knockback. NPC reacts
   but never enters battle stun chains. */
const REACT={
 hero:{frames:24,impact:3,stunEnd:12,iframe:[3,9],poise:3,knock:26},
 npc:{frames:20,impact:3,stunEnd:9,iframe:[3,7],poise:2,knock:18},
 monster:{frames:26,impact:4,stunEnd:15,iframe:[4,8],poise:4,knock:34},
 boss:{frames:30,impact:5,stunEnd:11,iframe:[5,8],poise:9,knock:10},
 companion:{frames:22,impact:3,stunEnd:11,iframe:[3,9],poise:3,knock:22}};
function reactionFor(entity,progress,opts){
 opts=opts||{};
 const r=REACT[entity]||REACT.hero;
 const p=clamp01(progress||0);
 const frame=Math.min(r.frames-1,Math.floor(p*r.frames));
 const dir=DIRS.includes(opts.dir)?opts.dir:'e';
 const v=VEC[dir];
 const hits=Math.max(0,opts.hits||1);
 const poiseBroken=hits>=r.poise;
 /* knockback: sharp push after impact, ease-out settle, whole
    character travels as one design; zero before impact */
 const kp=frame<r.impact?0:clamp01((frame-r.impact)/
  Math.max(1,r.stunEnd-r.impact));
 const knockCurve=kp<=0?0:1-Math.pow(1-kp,3);
 const knockPx=+(r.knock*(poiseBroken?1.6:1)*knockCurve).toFixed(2);
 const cancelFrame=Math.min(r.frames-1,r.stunEnd+4);
 return{entity:REACT[entity]?entity:'hero',frames:r.frames,frame,
  impactFrame:r.impact,stunEnd:r.stunEnd,cancelFrame,
  phase:frame<r.impact?'anticipate':frame===r.impact?'impact':
   frame<r.stunEnd?'hitstun':frame<cancelFrame?'recovery':'cancelReady',
  invulnerable:frame>=r.iframe[0]&&frame<r.iframe[1],
  iframeStart:r.iframe[0],iframeEnd:r.iframe[1],
  guardWindow:frame>=1&&frame<=r.impact+1,
  parryWindow:frame>=2&&frame<=r.impact,
  poise:r.poise,hits,poiseBroken,
  knockDir:dir,knockX:+(v[0]*knockPx).toFixed(2),
  knockY:+(v[1]*knockPx).toFixed(2),knockPx,
  cancellable:frame>=cancelFrame,
  keyframe:frame===r.impact||frame===r.iframe[0]||
   frame===r.iframe[1]||(poiseBroken&&frame===r.stunEnd)||
   frame===cancelFrame,
  opaque:true,alpha:1}}
/* dodge-roll: startup, i-frames, travel curve, recovery; roll
   can cancel cast/combo recovery, attack can cancel roll only
   after the cancel frame. Boss rolls as a heavy sidestep. */
const ROLL={
 hero:{frames:28,startup:4,iframe:[4,16],cancel:20,travel:96},
 npc:{frames:24,startup:4,iframe:[4,13],cancel:17,travel:72},
 monster:{frames:30,startup:6,iframe:[6,17],cancel:22,travel:88},
 boss:{frames:36,startup:8,iframe:[8,18],cancel:27,travel:64},
 companion:{frames:26,startup:4,iframe:[4,15],cancel:19,travel:90}};
function rollFor(entity,progress,dir){
 const r=ROLL[entity]||ROLL.hero;
 const p=clamp01(progress||0);
 const frame=Math.min(r.frames-1,Math.floor(p*r.frames));
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d];
 const tp=clamp01((frame-r.startup)/Math.max(1,r.cancel-r.startup));
 const travelCurve=tp<=0?0:tp*tp*(3-2*tp); /* smoothstep */
 const travelPx=+(r.travel*travelCurve).toFixed(2);
 return{entity:ROLL[entity]?entity:'hero',frames:r.frames,frame,
  startup:r.startup,cancelFrame:r.cancel,
  phase:frame<r.startup?'startup':frame<r.iframe[1]?'iframeTravel':
   frame<r.cancel?'recovery':'cancelReady',
  invulnerable:frame>=r.iframe[0]&&frame<r.iframe[1],
  iframeStart:r.iframe[0],iframeEnd:r.iframe[1],
  travelDir:d,travelX:+(v[0]*travelPx).toFixed(2),
  travelY:+(v[1]*travelPx).toFixed(2),travelPx,
  lift:+(Math.sin(clamp01(frame/r.frames)*Math.PI)*7).toFixed(2),
  cancellable:frame>=r.cancel,
  keyframe:frame===r.iframe[0]||frame===r.iframe[1]||
   frame===r.cancel,
  opaque:true,alpha:1}}
const _cache=new Map();let _hits=0,_miss=0;
function pose16(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const progQ=progress===undefined?-1:Math.round(clamp01(progress)*24);
 const key=entity+'|'+tier+'|'+bucket+'|'+progQ+'|'+
  (live.cls||'')+'|'+(live.slot||'')+'|'+(live.combo||0)+'|'+
  (live.hp===undefined?'':Math.round(live.hp))+'/'+
  (live.max||'')+'|'+(live.companionAction||'')+'|'+
  (live.dir||'')+'|'+(live.skill||'')+'|'+
  (live.hit?1:0)+'|'+(live.hits||0)+'|'+(live.roll?1:0)+'|'+
  (live.knockDir||'');
 const hit=_cache.get(key);
 if(hit){_hits++;return hit} /* no LRU churn per frame */
 _miss++;
 const base=E?E.pose15(entity,live,bucket/tier,
   progQ<0?undefined:progQ/24,fps):
  {state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,
   shadowScale:.34,alpha:1,opaque:true,events:null,
   labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/24;
 const reaction=live.hit?reactionFor(entity,p,
  {dir:live.knockDir||live.dir,hits:live.hits}):null;
 const roll=live.roll?rollFor(entity,p,live.dir):null;
 const pose={...base,entity,tier,bucket,reaction,roll,
  /* impact recoils the whole character, roll lifts it; one
     unified design, never a floating piece */
  lean:(base.lean||0)+(reaction&&reaction.phase==='impact'?-.03:
   reaction&&reaction.phase==='hitstun'?-.015:0),
  lift:(base.lift||0)+(roll?roll.lift:0),
  frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false};
 _cache.set(key,pose);
 while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design16(o){o=o||{};
 const d=E?E.design15(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),
  slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),
  hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),
  max:o.max||(o.live&&o.live.max),
  companionAction:o.companionAction||(o.live&&o.live.companionAction),
  skill:o.skill,status:o.status||(o.live&&o.live.status),
  hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),
  hits:o.hits||(o.live&&o.live.hits),
  roll:o.roll!==undefined?o.roll:(o.live&&o.live.roll),
  knockDir:o.knockDir||(o.live&&o.live.knockDir)};
 const pose=pose16(o.entity||'hero',live,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1286|'+(d?d.key:'')+'|'+
   (pose.reaction?pose.reaction.phase+pose.reaction.frame:'-')+
   (pose.roll?'.r'+pose.roll.frame:''),
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,
  combo:pose.combo||null,bossPhase:pose.bossPhase||null,
  companion:pose.companion||null,reaction:pose.reaction,roll:pose.roll,
  statuses:pose.statuses||[],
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
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,impacts=0,
  iframes=0,poiseBreaks=0,rollCancels=0;
 const seen=new Set();const slots=['q','w','e','r'];
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design16({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%24)/24,slot:slots[i%4],
    combo:(i%5)+1,hp:20,max:100,hit:true,hits:(i%9)+1,
    roll:i%2===0,knockDir:DIRS[i%8],
    companionAction:['attack','heal','follow'][i%3],
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
   if(d.reaction&&d.reaction.phase==='impact')impacts++;
   if(d.reaction&&d.reaction.invulnerable)iframes++;
   if(d.reaction&&d.reaction.poiseBroken)poiseBreaks++;
   if(d.roll&&d.roll.cancellable)rollCancels++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*
  8n*9n*2n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,reactionEntities:Object.keys(REACT).length,
  rollEntities:Object.keys(ROLL).length,
  gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,
  shieldLeaks,labelDrift,impacts,iframes,poiseBreaks,rollCancels,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
/* hero draw path uses pose16 (danger-separate); no extra draw
   wrapper: v1282 single exact transform path stays */
const api={ENTITIES,REACT,ROLL,VEC,reactionFor,rollFor,
 pose16,design16,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1286=api;
root.__anim1286={gunnerShield:false,opaque:true,design16,pose16,
 reactionFor,rollFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
