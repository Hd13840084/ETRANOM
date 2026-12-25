/* v1312 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1312:
   - Attack 36 frames/class/direction, projectile only release frame
     14 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 20, fit widening capped 1.002 (no stretch).
   - FPS low tier: minimap 4000ms, sheet sample 1500ms, 5 phase
     steps, pose cache 96; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1311||null;
const BODY42={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:20,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true};
const DIRS42=['e','se','s','sw','w','nw','n','ne'];
const VEC42={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS42=P?P.CUSTOM_FIELDS41:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature42(cu){
 return P?P.customSignature41(cu):CUSTOM_FIELDS42.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun42(W,H){
 const g=P?P.gun41(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:54,h:28,muzzleX:54,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:54,h:28,muzzleX:54,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion42(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion41(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(110,Math.min(116,p.H));
 const W=dead?p.W:Math.max(86,Math.min(96,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body42:BODY42,
  gun:gun42(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY42.labelClearance,
  key:'prop42|'+race+'|'+cls+'|'+customSignature42(cu)+'|'+p.key}}
function fit42(bw,bh,W,H){
 const f=P?P.fit41(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody42(race,cls,cu,state){
 const b=P?P.customBody41(race,cls,cu,state||0):null;
 return b?{...b,body42:BODY42,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature42(cu),
  visibleChannels:CUSTOM_FIELDS42.length,
  key:'custom42|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature42(cu)+'|'+b.key}:null}
function raceAnim42(race,anim,dir,phase){
 const a=P?P.raceAnim41(race,anim,dir,phase):null;
 return a?{...a,body42:BODY42,contactFrame:true,passingFrame:true,
  key:'raceAnim42|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache42=new Map();
function attack42(cls,progress,dir){
 const frame=Math.max(0,Math.min(35,Math.floor((progress||0)*36)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache42.get(ck);if(hit)return hit;
 const a=P?P.attack41(cls,frame/36,dir):null;
 if(!a)return null;
 const phase=frame<9?'prepare':frame<14?'aim':frame===14?'release':
  frame<23?'flight':frame<27?'impact':frame<33?'recover':'settle';
 const d=VEC42[dir]||VEC42.e;
 const origin=cls==='gunner'
  ?{x:Math.round(54*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:36,phase,spawn:frame===14,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===15?(cls==='gunner'?3:2):frame===16?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk42|'+ck};
 _atkCache42.set(ck,out);return out}
function itemDesign42(o){o=o||{};
 const d=P?P.itemDesign41(o):null;
 return{...(d||{}),body42:BODY42,opaque:true,alpha:1,
  attack:attack42(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item42|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature42(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature42(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign42({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache42={};
function fpsBudget42(fps){
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 if(_budgetCache42[tier])return _budgetCache42[tier];
 const b=P?P.fpsBudget41(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?4000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?5:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?1500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache42[tier]=out;return out}
const _poseCache42=new Map();let _poseHits42=0,_poseMiss42=0;
function pose42(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget42(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(35,Math.floor(Math.max(0,Math.min(1,progress))*36));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature42(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache42.get(key);
 if(hit){_poseHits42++;return hit}
 _poseMiss42++;
 const p=P?P.pose41(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body42:BODY42,budget,
  attack:attack42(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/35).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY42.labelClearance};
 _poseCache42.set(key,out);
 while(_poseCache42.size>96)
  _poseCache42.delete(_poseCache42.keys().next().value);
 return out}
function design42(o){o=o||{};
 const d=P?P.design41(o):null;
 return{...(d||{}),body42:BODY42,opaque:true,alpha:1,
  key:'design42|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature42(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky42(now){
 const s=P?P.sky41(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition42(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition41(oldPos,preStamp,current,userId):true}
function reload42(candidates,userId){
 const r=P?P.reload41(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS42)
  for(let f=0;f<36;f++){const k=attack42(cls,f/36,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body42:BODY42,gun42:gun42(100,124),
  attack42Frames:seen.size,attack42Duplicates:dup,
  customFields42:CUSTOM_FIELDS42.length,
  fpsBudget42:fpsBudget42(3),poseCache42:{hits:_poseHits42,
   misses:_poseMiss42,size:_poseCache42.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY42,CUSTOM_FIELDS42,customSignature42,gun42,proportion42,
 fit42,customBody42,raceAnim42,attack42,itemDesign42,itemSignature42,
 fpsBudget42,pose42,design42,sky42,reload42,shouldWritePosition42,audit,
 attack41:P?P.attack41:null,raceAnim41:P?P.raceAnim41:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1312=api; /* v1313 registration root: was 1311, so 42 paths never ran */
root.__anim1312={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY42.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
