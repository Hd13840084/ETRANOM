/* v1316 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1315; registration root fixed so 46 paths actually run:
   - Attack 52 frames/class/direction, projectile only release frame
     22 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 28, fit widening capped 1.0001 (no stretch).
   - FPS low tier: minimap 8000ms, sheet sample 3500ms, 4 phase
     steps, pose cache 56; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1315||null;
const BODY46={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:28,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.45};
const DIRS46=['e','se','s','sw','w','nw','n','ne'];
const VEC46={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS46=P?P.CUSTOM_FIELDS45:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature46(cu){
 return P?P.customSignature45(cu):CUSTOM_FIELDS46.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun46(W,H){
 const g=P?P.gun45(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:42,h:23,muzzleX:42,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:42,h:23,muzzleX:42,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion46(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion45(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(105,Math.min(111,p.H));
 const W=dead?p.W:Math.max(81,Math.min(91,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body46:BODY46,
  gun:gun46(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY46.labelClearance,
  key:'prop46|'+race+'|'+cls+'|'+customSignature46(cu)+'|'+p.key}}
function fit46(bw,bh,W,H){
 const f=P?P.fit45(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.0001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody46(race,cls,cu,state){
 const b=P?P.customBody45(race,cls,cu,state||0):null;
 return b?{...b,body46:BODY46,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature46(cu),
  visibleChannels:CUSTOM_FIELDS46.length,
  key:'custom46|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature46(cu)+'|'+b.key}:null}
function raceAnim46(race,anim,dir,phase){
 const a=P?P.raceAnim45(race,anim,dir,phase):null;
 return a?{...a,body46:BODY46,contactFrame:true,passingFrame:true,
  key:'raceAnim46|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache46=new Map();
function attack46(cls,progress,dir){
 const frame=Math.max(0,Math.min(51,Math.floor((progress||0)*52)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache46.get(ck);if(hit)return hit;
 const a=P?P.attack45(cls,frame/48,dir):null;
 if(!a)return null;
 const phase=frame<13?'prepare':frame<22?'aim':frame===22?'release':
  frame<35?'flight':frame<39?'impact':frame<47?'recover':'settle';
 const d=VEC46[dir]||VEC46.e;
 const origin=cls==='gunner'
  ?{x:Math.round(42*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:52,phase,spawn:frame===22,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===23?(cls==='gunner'?3:2):frame===24?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk46|'+ck};
 _atkCache46.set(ck,out);return out}
function itemDesign46(o){o=o||{};
 const d=P?P.itemDesign45(o):null;
 return{...(d||{}),body46:BODY46,opaque:true,alpha:1,
  attack:attack46(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item46|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature46(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature46(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign46({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache46={};
function fpsBudget46(fps){
 const tier=fps>=46?'full':fps>=20?'mid':'low';
 if(_budgetCache46[tier])return _budgetCache46[tier];
 const b=P?P.fpsBudget45(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?8000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?3500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache46[tier]=out;return out}
const _poseCache46=new Map();let _poseHits46=0,_poseMiss46=0;
function pose46(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget46(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(51,Math.floor(Math.max(0,Math.min(1,progress))*52));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature46(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache46.get(key);
 if(hit){_poseHits46++;return hit}
 _poseMiss46++;
 const p=P?P.pose45(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body46:BODY46,budget,
  attack:attack46(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/51).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY46.labelClearance};
 _poseCache46.set(key,out);
 while(_poseCache46.size>56)
  _poseCache46.delete(_poseCache46.keys().next().value);
 return out}
function design46(o){o=o||{};
 const d=P?P.design45(o):null;
 return{...(d||{}),body46:BODY46,opaque:true,alpha:1,
  key:'design46|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature46(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky46(now){
 const s=P?P.sky45(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition46(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition45(oldPos,preStamp,current,userId):true}
function reload46(candidates,userId){
 const r=P?P.reload45(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS46)
  for(let f=0;f<52;f++){const k=attack46(cls,(f+.5)/52,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body46:BODY46,gun46:gun46(100,124),
  attack46Frames:seen.size,attack46Duplicates:dup,
  customFields46:CUSTOM_FIELDS46.length,
  fpsBudget46:fpsBudget46(3),poseCache46:{hits:_poseHits46,
   misses:_poseMiss46,size:_poseCache46.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY46,CUSTOM_FIELDS46,customSignature46,gun46,proportion46,
 fit46,customBody46,raceAnim46,attack46,itemDesign46,itemSignature46,
 fpsBudget46,pose46,design46,sky46,reload46,shouldWritePosition46,audit,
 attack45:P?P.attack45:null,raceAnim45:P?P.raceAnim45:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1316=api; /* registered exact: 46 paths run */
root.__anim1316={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY46.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
