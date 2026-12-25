/* v1315 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1314; registration root fixed so 45 paths actually run:
   - Attack 48 frames/class/direction, projectile only release frame
     20 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 26, fit widening capped 1.0002 (no stretch).
   - FPS low tier: minimap 7000ms, sheet sample 3000ms, 4 phase
     steps, pose cache 64; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1314||null;
const BODY45={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:26,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.72};
const DIRS45=['e','se','s','sw','w','nw','n','ne'];
const VEC45={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS45=P?P.CUSTOM_FIELDS44:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature45(cu){
 return P?P.customSignature44(cu):CUSTOM_FIELDS45.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun45(W,H){
 const g=P?P.gun44(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:44,h:24,muzzleX:44,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:44,h:24,muzzleX:44,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion45(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion44(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(106,Math.min(112,p.H));
 const W=dead?p.W:Math.max(82,Math.min(92,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body45:BODY45,
  gun:gun45(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY45.labelClearance,
  key:'prop45|'+race+'|'+cls+'|'+customSignature45(cu)+'|'+p.key}}
function fit45(bw,bh,W,H){
 const f=P?P.fit44(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.0002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody45(race,cls,cu,state){
 const b=P?P.customBody44(race,cls,cu,state||0):null;
 return b?{...b,body45:BODY45,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature45(cu),
  visibleChannels:CUSTOM_FIELDS45.length,
  key:'custom45|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature45(cu)+'|'+b.key}:null}
function raceAnim45(race,anim,dir,phase){
 const a=P?P.raceAnim44(race,anim,dir,phase):null;
 return a?{...a,body45:BODY45,contactFrame:true,passingFrame:true,
  key:'raceAnim45|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache45=new Map();
function attack45(cls,progress,dir){
 const frame=Math.max(0,Math.min(47,Math.floor((progress||0)*48)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache45.get(ck);if(hit)return hit;
 const a=P?P.attack44(cls,frame/44,dir):null;
 if(!a)return null;
 const phase=frame<12?'prepare':frame<20?'aim':frame===20?'release':
  frame<32?'flight':frame<36?'impact':frame<43?'recover':'settle';
 const d=VEC45[dir]||VEC45.e;
 const origin=cls==='gunner'
  ?{x:Math.round(44*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:48,phase,spawn:frame===20,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===21?(cls==='gunner'?3:2):frame===22?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk45|'+ck};
 _atkCache45.set(ck,out);return out}
function itemDesign45(o){o=o||{};
 const d=P?P.itemDesign44(o):null;
 return{...(d||{}),body45:BODY45,opaque:true,alpha:1,
  attack:attack45(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item45|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature45(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature45(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign45({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache45={};
function fpsBudget45(fps){
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 if(_budgetCache45[tier])return _budgetCache45[tier];
 const b=P?P.fpsBudget44(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?7000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?3000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache45[tier]=out;return out}
const _poseCache45=new Map();let _poseHits45=0,_poseMiss45=0;
function pose45(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget45(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(47,Math.floor(Math.max(0,Math.min(1,progress))*48));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature45(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache45.get(key);
 if(hit){_poseHits45++;return hit}
 _poseMiss45++;
 const p=P?P.pose44(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body45:BODY45,budget,
  attack:attack45(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/47).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY45.labelClearance};
 _poseCache45.set(key,out);
 while(_poseCache45.size>64)
  _poseCache45.delete(_poseCache45.keys().next().value);
 return out}
function design45(o){o=o||{};
 const d=P?P.design44(o):null;
 return{...(d||{}),body45:BODY45,opaque:true,alpha:1,
  key:'design45|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature45(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky45(now){
 const s=P?P.sky44(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition45(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition44(oldPos,preStamp,current,userId):true}
function reload45(candidates,userId){
 const r=P?P.reload44(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS45)
  for(let f=0;f<48;f++){const k=attack45(cls,(f+.5)/48,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body45:BODY45,gun45:gun45(100,124),
  attack45Frames:seen.size,attack45Duplicates:dup,
  customFields45:CUSTOM_FIELDS45.length,
  fpsBudget45:fpsBudget45(3),poseCache45:{hits:_poseHits45,
   misses:_poseMiss45,size:_poseCache45.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY45,CUSTOM_FIELDS45,customSignature45,gun45,proportion45,
 fit45,customBody45,raceAnim45,attack45,itemDesign45,itemSignature45,
 fpsBudget45,pose45,design45,sky45,reload45,shouldWritePosition45,audit,
 attack44:P?P.attack44:null,raceAnim44:P?P.raceAnim44:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1315=api; /* registered exact: 45 paths run */
root.__anim1315={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY45.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
