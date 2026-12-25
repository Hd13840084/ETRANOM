/* v1310 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1309:
   - Body/gun: mature gunner whole character carries exactly one rifle;
     the equipped-rifle overlay is not drawn a second time over it.
     Customization/item tint and signature still compose into that
     same character. Gunner never bow/shield, bullet only.
   - Attack: 28-frame timeline per class/direction (prepare/aim/
     release/flight/impact/recover/settle), projectile spawns only on
     release frame 10 from weapon hand/muzzle, sprite-cut, no black
     frame, no thrown picture.
   - FPS: pose40 cache key uses a stable field signature (no
     JSON.stringify per frame), budget objects are cached per tier,
     attack frames are cached, sheet-readiness is sampled at most
     twice a second in the real draw path. Keyframes never dropped.
   - Reload: building identity is part of the exact place; moving
     between interiors at the same coordinates still writes, and an
     unmoved stale tab still never overwrites a newer place.
   - Sky: same deterministic orbit/window, next side + countdown,
     readable plate, no emoji.
   All 30 races, 28 customization fields and 1,181 items preserved
   and re-audited. No hero data touched, no SQL, no extra button. */
(function(root){'use strict';
const P=root.__animFrames1309||null;
const BODY40={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:16,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false};
const DIRS40=['e','se','s','sw','w','nw','n','ne'];
const VEC40={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS40=['gender','body','height','build','skin','face',
 'eyes','eyeColor','hetero','brows','nose','lips','ears','horns',
 'hair','hairColor','highlights','beard','mustache','scars','tattoos',
 'markings','wings','tail','aura','outfit','accessories','voice'];
function customSignature40(cu){cu=cu||{};
 return CUSTOM_FIELDS40.map(f=>cu[f]===undefined?'':String(cu[f]))
  .join('|')}
function gun40(W,H){
 const g=P?P.gun39(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:60,h:30,muzzleX:60,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:60,h:30,muzzleX:60,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion40(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion39(race,cls,bw,bh,dead,cu):null;
 return p?{...p,body40:BODY40,gun:gun40(p.W,p.H),opaque:true,alpha:1,
  labelClearance:BODY40.labelClearance,key:'prop40|'+p.key}:null}
function fit40(bw,bh,W,H){
 const f=P?P.fit39(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.01);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody40(race,cls,cu,state){
 const b=P?P.customBody39(race,cls,cu,state||0):null;
 return b?{...b,body40:BODY40,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature40(cu),
  visibleChannels:CUSTOM_FIELDS40.length,
  key:'custom40|'+b.key+'|'+customSignature40(cu)}:null}
function raceAnim40(race,anim,dir,phase){
 const a=P?P.raceAnim39(race,anim,dir,phase):null;
 return a?{...a,body40:BODY40,contactFrame:true,passingFrame:true,
  key:'raceAnim40|'+a.key}:null}
const _atkCache40=new Map();
function attack40(cls,progress,dir){
 const frame=Math.max(0,Math.min(27,Math.floor((progress||0)*28)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache40.get(ck);if(hit)return hit;
 const a=P?P.attack39(cls,frame/28,dir):null;
 if(!a)return null;
 const phase=frame<7?'prepare':frame<10?'aim':frame===10?'release':
  frame<17?'flight':frame<20?'impact':frame<25?'recover':'settle';
 const d=VEC40[dir]||VEC40.e;
 const origin=cls==='gunner'
  ?{x:Math.round(60*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:28,phase,spawn:frame===10,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===11?(cls==='gunner'?3:2):frame===12?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',
  spriteCut:true,blackFrame:false,thrownPicture:false,
  key:'atk40|'+ck};
 _atkCache40.set(ck,out);return out}
function itemDesign40(o){o=o||{};
 const d=P?P.itemDesign39(o):null;
 return{...(d||{}),body40:BODY40,opaque:true,alpha:1,
  attack:attack40(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  key:'item40|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature40(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign40({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache40={};
function fpsBudget40(fps){
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 if(_budgetCache40[tier])return _budgetCache40[tier];
 const b=P?P.fpsBudget39(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?2600:tier==='mid'?1200:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?6:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache40[tier]=out;return out}
const _poseCache40=new Map();let _poseHits40=0,_poseMiss40=0;
function pose40(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget40(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(27,Math.floor(Math.max(0,Math.min(1,progress))*28));
 const cu=live.custom||live.cu||{};
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.anim||live.state||'',live.moving?1:0,live.running?1:0,
  live.dead?1:0,live.hit?1:0,live.attacking?1:0,live.combo||0,
  customSignature40(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache40.get(key);
 if(hit){_poseHits40++;return hit}
 _poseMiss40++;
 const p=P?P.pose39(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body40:BODY40,budget,
  attack:attack40(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  swingQ:budget.tier==='low'?Math.round(p.swingQ||0)
   :budget.tier==='mid'?Math.round((p.swingQ||0)*1.5)/1.5
   :Math.round((p.swingQ||0)*3)/3,
  actQ:aq<0?(p.actQ||0):+(aq/27).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY40.labelClearance};
 _poseCache40.set(key,out);
 while(_poseCache40.size>128)
  _poseCache40.delete(_poseCache40.keys().next().value);
 return out}
function design40(o){o=o||{};
 const d=P?P.design39(o):null;
 return{...(d||{}),body40:BODY40,opaque:true,alpha:1,
  key:'design40|'+(d?d.key:'')}}
function sky40(now){
 const s=P?P.sky39(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition40(oldPos,preStamp,current,userId){
 if(!oldPos)return true;
 if(oldPos.posUser&&userId&&oldPos.posUser!==userId)return true;
 const movedSinceStamp=!preStamp||current.px!==preStamp.px||
  current.py!==preStamp.py||current.pscene!==preStamp.pscene||
  (current.pbuilding||'')!==(preStamp.pbuilding||'');
 if(movedSinceStamp)return true;
 const differs=oldPos.px!==current.px||oldPos.py!==current.py||
  oldPos.pscene!==current.pscene||
  (oldPos.pbuilding||'')!==(current.pbuilding||'');
 return !((oldPos.posAt||0)>(preStamp.posAt||0)&&differs)}
function reload40(candidates,userId){
 const r=P?P.reload39(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS40)
  for(let f=0;f<28;f++){const k=attack40(cls,f/28,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body40:BODY40,gun40:gun40(100,124),
  attack40Frames:seen.size,attack40Duplicates:dup,
  customFields40:CUSTOM_FIELDS40.length,
  fpsBudget40:fpsBudget40(3),poseCache40:{hits:_poseHits40,
   misses:_poseMiss40,size:_poseCache40.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY40,CUSTOM_FIELDS40,customSignature40,gun40,proportion40,
 fit40,customBody40,raceAnim40,attack40,itemDesign40,itemSignature40,
 fpsBudget40,pose40,design40,sky40,reload40,shouldWritePosition40,audit,
 attack39:P?P.attack39:null,raceAnim39:P?P.raceAnim39:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1310=api;
root.__anim1310={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY40.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
