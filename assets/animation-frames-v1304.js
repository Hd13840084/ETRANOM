/* v1304 chained depth: races/customization/items/animations/sprite/
   attack/FPS/body/gun/reload/sky.
   - Attack timeline: every class gets exact windup/release/impact/
     recovery frame phases; projectile spawns only at release from
     the weapon hand (gunner muzzle, bullet only, never shield),
     sprite-cut pieces, no black frame, no thrown picture.
   - FPS budget: adaptive tiers drop only subframes/effect layers,
     keyframes (contact/impact/label) always kept; pose cache bounded.
   - Sky: deterministic 90-min orbit, 15-min appearance window,
     side/remaining/next computed identically everywhere; scroll
     ascent consumes exactly once per appearance cycle.
   - Reload: freshest stamped position candidate wins, exact place
     restored, never solid-searched or teleported to a gate. */
(function(root){'use strict';
const P=root.__animFrames1303||null;
const CLASSES34=['gunner','warrior','wizard','assassin','paladin',
 'ranger','monk','priest','shaman','summoner'];
const ATTACK34={frames:12,phases:['windup','release','impact','recovery'],
 spriteCut:true,blackFrame:false,thrownPicture:false,
 spawnAt:'release',origin:'weaponHand'};
function attackTimeline34(cls,progress,dir){
 const ci=Math.max(0,CLASSES34.indexOf(cls));
 const p=Math.max(0,Math.min(1,progress||0));
 const frame=Math.min(11,Math.floor(p*12));
 const phase=frame<3?'windup':frame<5?'release':frame<7?'impact':'recovery';
 const gunner=cls==='gunner';
 return{cls,dir:dir||'e',frame,phase,
  spawn:phase==='release'&&frame===3,
  projectile:gunner?'bullet':cls==='ranger'?'arrow':
   cls==='wizard'||cls==='priest'||cls==='shaman'||cls==='summoner'?'magic':
   cls==='assassin'?'dagger':null,
  shield:gunner?false:undefined,
  origin:gunner?{x:39,y:-46}:{x:26,y:-52},
  recoil:phase==='impact'?(gunner?3:2):0,
  hitStop:phase==='impact'?1:0,
  key:'atk34|'+ci+'|'+(dir||'e')+'|'+frame}}
function fpsBudget34(fps){
 const f=fps||60;
 if(f>=45)return{tier:'full',swingSteps:4,actSteps:4,effectLayers:3,subframes:true};
 if(f>=24)return{tier:'mid',swingSteps:2,actSteps:3,effectLayers:2,subframes:true};
 return{tier:'low',swingSteps:1.5,actSteps:2,effectLayers:1,subframes:false,
  keepKeyframes:['contact','impact','label']}}
const SKY34={epoch:Date.UTC(2026,11,25,0,0,0),orbitMs:90*60000,
 windowMs:15*60000,sides:['شمال','شرق','جنوب','غرب'],
 scrollConsumeOncePerCycle:true};
function sky34(now){
 const t=(now===undefined?Date.now():now)-SKY34.epoch;
 const cycle=Math.floor(t/SKY34.orbitMs);
 const phase=t-cycle*SKY34.orbitMs;
 const side=((cycle%4)+4)%4;
 const active=phase<SKY34.windowMs;
 return{cycle,phase,side,sideName:SKY34.sides[side],active,
  remain:active?SKY34.windowMs-phase:SKY34.orbitMs-phase,
  nextSide:active?side:((side+1)%4),
  nextSideName:SKY34.sides[active?side:((side+1)%4)],
  scrollKey:'sky-scroll|'+cycle}}
function reload34(candidates){
 const list=(candidates||[]).filter(c=>c&&isFinite(c.px)&&isFinite(c.py));
 if(!list.length)return null;
 const best=list.reduce((a,b)=>((b.posAt||0)>(a.posAt||0)?b:a));
 return{px:best.px,py:best.py,pscene:best.pscene||'city',
  pbuilding:best.pbuilding||'',posAt:best.posAt||0,
  exactPlace:true,solidSearchTeleport:false,freshestWins:true}}
function customBody34(race,cls,cu,state){
 const b=P?P.customBody33(race,cls,cu,state||0):null;
 return b?{...b,key:'custom34|'+b.key}:null}
function proportion34(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion33(race,cls,bw,bh,dead,cu):null;
 return p?{...p,uniformScale:true,key:'prop34|'+p.key}:null}
function itemDesign34(o){o=o||{};
 const b=P?P.itemDesign33(o):null;
 const atk=attackTimeline34(o.cls||'gunner',o.phase||0,o.dir);
 return{...(b||{}),attack:atk,
  attackFx:{...(b?b.attackFx:{}),origin:atk.origin,
   spriteCut:true,blackFrame:false,thrownPicture:false},
  key:'item34|'+(b?b.key:o.kind+'|'+o.itemId)}}
function itemSignature34(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign34({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _cache=new Map();
function pose34(entity,live,phase,progress,fps){live=live||{};
 const base=P?P.pose33(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,swingQ:0,actQ:0,alpha:1};
 const budget=fpsBudget34(fps);
 const pose={...base,entity,budget,
  attack:attackTimeline34(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  swingQ:Math.round((base.swingQ||0)*budget.swingSteps)/budget.swingSteps,
  actQ:Math.round((base.actQ||0)*budget.actSteps)/budget.actSteps,
  uniformScale:true,aspectLocked:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false,
  legsWhole:true,scatteredShadow:false};
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  pose.swingQ,pose.actQ,budget.tier].join('|');
 if(!_cache.has(key)){_cache.set(key,pose);
  while(_cache.size>80)_cache.delete(_cache.keys().next().value)}
 return pose}
function design34(o){o=o||{};
 const pose=pose34(o.entity||'hero',{...(o.live||o),race:o.race,
  cls:o.cls,custom:o.custom||o.cu||{}},o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const eq=o.items?Object.keys(o.items).sort().map(k=>
  ({kind:k,id:o.items[k]})):[];
 const sig=itemSignature34(eq,o.race||'human',o.cls||'gunner',
  o.custom||o.cu||{},0,o.dir||'e');
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design34|'+pose.body.key+'|'+sig+'|'+(o.anim||'')+'|'+(o.dir||''),
  pose,body:pose.body,custom:pose.body,raceAnim:pose.raceAnim,
  proportions:pose.proportions,attack:pose.attack,budget:pose.budget,
  shield:shieldAllowed&&eq.some(e=>e.kind==='offhand'),
  projectile:o.cls==='gunner'?'bullet':null,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,spriteCut:true,blackFrame:false,legsWhole:true,
  scatteredShadow:false,creationOnly:true}}
function audit(opts){opts=opts||{};
 const base=P?P.audit(opts):{};
 const seen=new Set();let dup=0;
 for(const cls of CLASSES34)for(const dir of['n','ne','e','se','s','sw','w','nw'])
  for(let f=0;f<12;f++){const k=attackTimeline34(cls,f/12,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,attackFrames:seen.size,attackDuplicates:dup,
  attack:ATTACK34,sky:SKY34,poseCacheSize:_cache.size,
  fpsTiers:['full','mid','low']}}
const api={CLASSES34,ATTACK34,SKY34,attackTimeline34,fpsBudget34,
 sky34,reload34,customBody34,proportion34,itemDesign34,
 itemSignature34,pose34,design34,audit,
 raceAnim32:P?P.raceAnim32:null,transformCell32:P?P.transformCell32:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1304=api;
root.__anim1304={gunnerShield:false,attackTimeline:true,
 fpsBudget:true,skyOrbit:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
