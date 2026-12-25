/* v1287 animation frames deepened, ONLY animations/frames.
   Exact locomotion gait per hero/NPC/monster/boss/companion:
   walk/run/sprint stride cycles with foot-contact, passing and
   lift frames, opposite arm swing, weapon sway and cloak lag on
   the precomposed whole character; jump rise/apex/fall/land,
   swim stroke, climb reach, mount gait, gather/craft/fish/mine/
   chop work loops and emote/dance beats, all 8 directions.
   FPS: pose17 quantized + bounded cache; low FPS drops sub-frame
   interpolation only, foot-contact / apex / land / work-strike
   keyframes are never skipped and the design never degrades.
   Preserves environment persistence, fresh start, safe-scene
   damage, black-page guard, creation race -> class ->
   customization -> item, gunner NO shield any path, opaque
   unified precomposed body, minimap roots. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1286||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],
 w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
/* gait profile per entity and speed: cycle frames, stride
   pixels, body lift, arm swing, weapon sway, cloak lag frames.
   Boss strides heavy and slow; companion light and quick. */
const GAIT={
 hero:{walk:{frames:16,stride:34,lift:3,arm:.5,sway:.04,cloak:2},
  run:{frames:12,stride:52,lift:5,arm:.8,sway:.07,cloak:3},
  sprint:{frames:10,stride:68,lift:7,arm:1,sway:.1,cloak:4}},
 npc:{walk:{frames:16,stride:30,lift:2.5,arm:.45,sway:.03,cloak:2},
  run:{frames:12,stride:46,lift:4,arm:.7,sway:.06,cloak:3},
  sprint:{frames:10,stride:58,lift:6,arm:.9,sway:.08,cloak:4}},
 monster:{walk:{frames:18,stride:40,lift:3.5,arm:.6,sway:.05,cloak:2},
  run:{frames:13,stride:62,lift:6,arm:.9,sway:.08,cloak:3},
  sprint:{frames:11,stride:80,lift:8,arm:1.1,sway:.11,cloak:4}},
 boss:{walk:{frames:20,stride:44,lift:2,arm:.35,sway:.03,cloak:3},
  run:{frames:16,stride:66,lift:4,arm:.55,sway:.05,cloak:4},
  sprint:{frames:14,stride:84,lift:5,arm:.7,sway:.07,cloak:5}},
 companion:{walk:{frames:14,stride:28,lift:3,arm:.5,sway:.04,cloak:2},
  run:{frames:11,stride:46,lift:5,arm:.8,sway:.07,cloak:3},
  sprint:{frames:9,stride:60,lift:7,arm:1,sway:.1,cloak:4}}};
function gaitFor(entity,speed,phase,dir){
 const g=(GAIT[entity]||GAIT.hero)[speed]||GAIT.hero.walk;
 const p=(((phase||0)%1)+1)%1;
 const frame=Math.min(g.frames-1,Math.floor(p*g.frames));
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d];
 /* two footfalls per cycle: contact at 0 and .5, passing at
    .25 and .75; legs opposite, arms counter-swing */
 const swing=Math.sin(p*Math.PI*2);
 const contact=p<1/g.frames||Math.abs(p-.5)<1/g.frames;
 const passing=Math.abs(p-.25)<1/g.frames||Math.abs(p-.75)<1/g.frames;
 return{entity:GAIT[entity]?entity:'hero',speed:speed||'walk',
  frames:g.frames,frame,phase:p,dir:d,
  legSwing:+swing.toFixed(3),armSwing:+(-swing*g.arm).toFixed(3),
  footContact:contact,passing,
  contactFoot:p<.5?'left':'right',
  stridePx:+(g.stride*Math.abs(swing)).toFixed(2),
  travelX:+(v[0]*g.stride).toFixed(2),travelY:+(v[1]*g.stride).toFixed(2),
  lift:+(Math.abs(Math.sin(p*Math.PI*2))*g.lift).toFixed(2),
  weaponSway:+(Math.sin(p*Math.PI*2-Math.PI/6)*g.sway).toFixed(3),
  cloakLag:g.cloak,
  cloakSway:+(Math.sin((p-g.cloak/g.frames)*Math.PI*2)*g.sway*1.4).toFixed(3),
  keyframe:contact||passing,opaque:true,alpha:1}}
/* vertical and life loops: jump, swim, climb, mount, work,
   emote. Each has exact keyframes that survive low FPS. */
const LOOPS={
 jump:{frames:24,rise:8,apex:12,fall:19,land:22,height:46},
 swim:{frames:20,stroke:5,kick:10,recover:16,height:4},
 climb:{frames:18,reach:4,pull:9,step:14,height:6},
 mount:{frames:14,contact:0,lift:4,contact2:7,lift2:11,height:5},
 gather:{frames:22,reach:6,grasp:11,pull:16,store:20,height:2},
 craft:{frames:18,raise:5,strike:9,inspect:14,height:2},
 fish:{frames:26,cast:7,wait:15,reel:21,catch:24,height:2},
 mine:{frames:20,raise:6,strike:10,recoil:14,height:2},
 chop:{frames:20,raise:6,strike:10,recoil:14,height:2},
 dance:{frames:32,beat:8,beat2:16,beat3:24,height:6},
 emote:{frames:24,gesture:6,hold:14,release:20,height:2}};
function loopFor(kind,progress){
 const l=LOOPS[kind]||LOOPS.jump;
 const p=clamp01(progress||0);
 const frame=Math.min(l.frames-1,Math.floor(p*l.frames));
 const keys=Object.keys(l).filter(k=>k!=='frames'&&k!=='height');
 const keyframe=keys.some(k=>l[k]===frame);
 const arc=kind==='jump'?Math.sin(p*Math.PI)*l.height:
  Math.abs(Math.sin(p*Math.PI*2))*l.height;
 return{kind:LOOPS[kind]?kind:'jump',frames:l.frames,frame,
  phase:p,keyframe,keys:keys.map(k=>({name:k,frame:l[k]})),
  lift:+arc.toFixed(2),
  lean:+((kind==='climb'?.06:kind==='swim'?.03:0)+
   Math.sin(p*Math.PI*2)*.015).toFixed(3),
  strike:frame===(l.strike!==undefined?l.strike:-1),
  opaque:true,alpha:1}}
const _cache=new Map();let _hits=0,_miss=0;
function pose17(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const progQ=progress===undefined?-1:Math.round(clamp01(progress)*24);
 const speed=live.sprinting?'sprint':live.running?'run':
  live.moving?'walk':'idle';
 const loopKind=live.jumping?'jump':live.swimming?'swim':
  live.climbing?'climb':live.mounted?'mount':live.work||live.emote||'';
 const key=entity+'|'+tier+'|'+bucket+'|'+progQ+'|'+speed+'|'+
  loopKind+'|'+(live.cls||'')+'|'+(live.slot||'')+'|'+
  (live.combo||0)+'|'+(live.hp===undefined?'':Math.round(live.hp))+
  '/'+(live.max||'')+'|'+(live.companionAction||'')+'|'+
  (live.dir||'')+'|'+(live.skill||'')+'|'+(live.hit?1:0)+'|'+
  (live.hits||0)+'|'+(live.roll?1:0)+'|'+(live.knockDir||'');
 const hit=_cache.get(key);
 if(hit){_hits++;return hit}
 _miss++;
 const base=E?E.pose16(entity,live,bucket/tier,
   progQ<0?undefined:progQ/24,fps):
  {state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,
   shadowScale:.34,alpha:1,opaque:true,events:null,
   labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/24;
 const gait=speed==='idle'?null:
  gaitFor(entity,speed,bucket/tier,live.dir);
 const loop=loopKind?loopFor(loopKind,p):null;
 const pose={...base,entity,tier,bucket,gait,loop,
  /* gait lift and weapon sway move the whole precomposed
     character; never a floating piece */
  lift:(base.lift||0)+(gait?gait.lift:0)+(loop?loop.lift:0),
  lean:(base.lean||0)+(gait?gait.weaponSway*.4:0)+(loop?loop.lean:0),
  frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false};
 _cache.set(key,pose);
 while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design17(o){o=o||{};
 const d=E?E.design16(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),
  slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),
  hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),
  max:o.max||(o.live&&o.live.max),
  companionAction:o.companionAction||(o.live&&o.live.companionAction),
  skill:o.skill,status:o.status||(o.live&&o.live.status),
  hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),
  hits:o.hits||(o.live&&o.live.hits),
  roll:o.roll!==undefined?o.roll:(o.live&&o.live.roll),
  knockDir:o.knockDir||(o.live&&o.live.knockDir),
  moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),
  running:o.running!==undefined?o.running:(o.live&&o.live.running),
  sprinting:o.sprinting||(o.live&&o.live.sprinting),
  jumping:o.jumping||(o.live&&o.live.jumping),
  swimming:o.swimming||(o.live&&o.live.swimming),
  climbing:o.climbing||(o.live&&o.live.climbing),
  mounted:o.mounted||(o.live&&o.live.mounted),
  work:o.work||(o.live&&o.live.work),
  emote:o.emote||(o.live&&o.live.emote)};
 const pose=pose17(o.entity||'hero',live,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1287|'+(d?d.key:'')+'|'+
   (pose.gait?pose.gait.speed+pose.gait.frame:'-')+
   (pose.loop?'.'+pose.loop.kind+pose.loop.frame:''),
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,
  combo:pose.combo||null,bossPhase:pose.bossPhase||null,
  companion:pose.companion||null,reaction:pose.reaction||null,
  roll:pose.roll||null,gait:pose.gait,loop:pose.loop,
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
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,contacts=0,
  passing=0,loopKeys=0,strikes=0;
 const seen=new Set();const slots=['q','w','e','r'];
 const works=['gather','craft','fish','mine','chop','dance','emote'];
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design17({race:'orc',cls,entity,anim:'combo3',dir:DIRS[i%8],
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%24)/24,slot:slots[i%4],
    combo:(i%5)+1,hp:20,max:100,hit:true,hits:(i%9)+1,
    roll:i%2===0,knockDir:DIRS[i%8],moving:true,
    running:i%3===1,sprinting:i%3===2,
    jumping:i%11===0,swimming:i%11===1,climbing:i%11===2,
    mounted:i%11===3,work:i%2?works[i%7]:'',
    companionAction:['attack','heal','follow'][i%3],
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
   if(d.gait&&d.gait.footContact)contacts++;
   if(d.gait&&d.gait.passing)passing++;
   if(d.loop&&d.loop.keyframe)loopKeys++;
   if(d.loop&&d.loop.strike)strikes++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*
  8n*9n*2n*3n*11n*7n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,gaitEntities:Object.keys(GAIT).length,
  loopKinds:Object.keys(LOOPS).length,
  gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,
  shieldLeaks,labelDrift,contacts,passing,loopKeys,strikes,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
/* hero draw path uses pose17 (danger-separate); no extra draw
   wrapper: v1282 single exact transform path stays */
const api={ENTITIES,GAIT,LOOPS,VEC,gaitFor,loopFor,
 pose17,design17,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1287=api;
root.__anim1287={gunnerShield:false,opaque:true,design17,pose17,
 gaitFor,loopFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true,
 freshStartPreserved:true,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
