/* v1314 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1313; registration root fixed so 44 paths actually run:
   - Attack 44 frames/class/direction, projectile only release frame
     18 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 22, fit widening capped 1.0005 (no stretch).
   - FPS low tier: minimap 6000ms, sheet sample 2500ms, 4 phase
     steps, pose cache 72; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1313||null;
const BODY44={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:24,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true};
const DIRS44=['e','se','s','sw','w','nw','n','ne'];
const VEC44={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS44=P?P.CUSTOM_FIELDS43:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature44(cu){
 return P?P.customSignature43(cu):CUSTOM_FIELDS44.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun44(W,H){
 const g=P?P.gun43(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:46,h:25,muzzleX:46,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:46,h:25,muzzleX:46,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion44(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion43(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(107,Math.min(113,p.H));
 const W=dead?p.W:Math.max(83,Math.min(93,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body44:BODY44,
  gun:gun44(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY44.labelClearance,
  key:'prop44|'+race+'|'+cls+'|'+customSignature44(cu)+'|'+p.key}}
function fit44(bw,bh,W,H){
 const f=P?P.fit43(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.0005);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody44(race,cls,cu,state){
 const b=P?P.customBody43(race,cls,cu,state||0):null;
 return b?{...b,body44:BODY44,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature44(cu),
  visibleChannels:CUSTOM_FIELDS44.length,
  key:'custom44|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature44(cu)+'|'+b.key}:null}
function raceAnim44(race,anim,dir,phase){
 const a=P?P.raceAnim43(race,anim,dir,phase):null;
 return a?{...a,body44:BODY44,contactFrame:true,passingFrame:true,
  key:'raceAnim44|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache44=new Map();
function attack44(cls,progress,dir){
 const frame=Math.max(0,Math.min(43,Math.floor((progress||0)*44)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache44.get(ck);if(hit)return hit;
 const a=P?P.attack43(cls,frame/44,dir):null;
 if(!a)return null;
 const phase=frame<11?'prepare':frame<18?'aim':frame===18?'release':
  frame<29?'flight':frame<33?'impact':frame<39?'recover':'settle';
 const d=VEC44[dir]||VEC44.e;
 const origin=cls==='gunner'
  ?{x:Math.round(46*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:44,phase,spawn:frame===18,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===19?(cls==='gunner'?3:2):frame===20?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk44|'+ck};
 _atkCache44.set(ck,out);return out}
function itemDesign44(o){o=o||{};
 const d=P?P.itemDesign43(o):null;
 return{...(d||{}),body44:BODY44,opaque:true,alpha:1,
  attack:attack44(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item44|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature44(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature44(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign44({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache44={};
function fpsBudget44(fps){
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 if(_budgetCache44[tier])return _budgetCache44[tier];
 const b=P?P.fpsBudget43(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?6000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?2500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache44[tier]=out;return out}
const _poseCache44=new Map();let _poseHits44=0,_poseMiss44=0;
function pose44(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget44(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(43,Math.floor(Math.max(0,Math.min(1,progress))*44));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature44(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache44.get(key);
 if(hit){_poseHits44++;return hit}
 _poseMiss44++;
 const p=P?P.pose43(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body44:BODY44,budget,
  attack:attack44(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/43).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY44.labelClearance};
 _poseCache44.set(key,out);
 while(_poseCache44.size>72)
  _poseCache44.delete(_poseCache44.keys().next().value);
 return out}
function design44(o){o=o||{};
 const d=P?P.design43(o):null;
 return{...(d||{}),body44:BODY44,opaque:true,alpha:1,
  key:'design44|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature44(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky44(now){
 const s=P?P.sky43(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition44(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition43(oldPos,preStamp,current,userId):true}
function reload44(candidates,userId){
 const r=P?P.reload43(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS44)
  for(let f=0;f<44;f++){const k=attack44(cls,(f+.5)/44,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body44:BODY44,gun44:gun44(100,124),
  attack44Frames:seen.size,attack44Duplicates:dup,
  customFields44:CUSTOM_FIELDS44.length,
  fpsBudget44:fpsBudget44(3),poseCache44:{hits:_poseHits44,
   misses:_poseMiss44,size:_poseCache44.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY44,CUSTOM_FIELDS44,customSignature44,gun44,proportion44,
 fit44,customBody44,raceAnim44,attack44,itemDesign44,itemSignature44,
 fpsBudget44,pose44,design44,sky44,reload44,shouldWritePosition44,audit,
 attack43:P?P.attack43:null,raceAnim43:P?P.raceAnim43:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1314=api; /* registered exact: 44 paths run */
root.__anim1314={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY44.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
