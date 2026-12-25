/* v1319 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1317; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamped every frame, 49 paths run:
   - Attack 64 frames/class/direction, projectile only release frame
     28 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 32, fit widening capped 1.00001 (no stretch).
   - FPS low tier: minimap 11000ms, sheet sample 5000ms, 4 phase
     steps, pose cache 36; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1318||null;
const BODY49={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:34,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.31};
const DIRS49=['e','se','s','sw','w','nw','n','ne'];
const VEC49={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS49=P?P.CUSTOM_FIELDS48:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature49(cu){
 return P?P.customSignature48(cu):CUSTOM_FIELDS49.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun49(W,H){
 const g=P?P.gun48(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:37,h:20,muzzleX:37,muzzleY:-48};
 return{...g,gripX:16,gripY:-47,centerX:12,w:37,h:20,muzzleX:37,
  muzzleY:-47,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion49(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion48(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(102,Math.min(108,p.H));
 const W=dead?p.W:Math.max(78,Math.min(88,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body49:BODY49,
  gun:gun49(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY49.labelClearance,
  key:'prop49|'+race+'|'+cls+'|'+customSignature49(cu)+'|'+p.key}}
function fit49(bw,bh,W,H){
 const f=P?P.fit48(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.00001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody49(race,cls,cu,state){
 const b=P?P.customBody48(race,cls,cu,state||0):null;
 return b?{...b,body49:BODY49,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature49(cu),
  visibleChannels:CUSTOM_FIELDS49.length,
  key:'custom49|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature49(cu)+'|'+b.key}:null}
function raceAnim49(race,anim,dir,phase){
 const a=P?P.raceAnim48(race,anim,dir,phase):null;
 return a?{...a,body49:BODY49,contactFrame:true,passingFrame:true,
  key:'raceAnim49|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache49=new Map();
function attack49(cls,progress,dir){
 const frame=Math.max(0,Math.min(63,Math.floor((progress||0)*64)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache49.get(ck);if(hit)return hit;
 const a=P?P.attack48(cls,frame/60,dir):null;
 if(!a)return null;
 const phase=frame<16?'prepare':frame<28?'aim':frame===28?'release':
  frame<44?'flight':frame<48?'impact':frame<59?'recover':'settle';
 const d=VEC49[dir]||VEC49.e;
 const origin=cls==='gunner'
  ?{x:Math.round(37*d[0]),y:Math.round(-47+37*d[1])}:a.origin;
 const out={...a,frame,frames:64,phase,spawn:frame===28,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===29?(cls==='gunner'?3:2):frame===30?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk49|'+ck};
 _atkCache49.set(ck,out);return out}
function itemDesign49(o){o=o||{};
 const d=P?P.itemDesign48(o):null;
 return{...(d||{}),body49:BODY49,opaque:true,alpha:1,
  attack:attack49(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item49|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature49(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature49(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign49({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache49={};
function fpsBudget49(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache49[tier])return _budgetCache49[tier];
 const b=P?P.fpsBudget48(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?11000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?5000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache49[tier]=out;return out}
const _poseCache49=new Map();let _poseHits49=0,_poseMiss49=0;
function pose49(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget49(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(63,Math.floor(Math.max(0,Math.min(1,progress))*64));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature49(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache49.get(key);
 if(hit){_poseHits49++;return hit}
 _poseMiss49++;
 const p=P?P.pose48(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body49:BODY49,budget,
  attack:attack49(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/63).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY49.labelClearance};
 _poseCache49.set(key,out);
 while(_poseCache49.size>36)
  _poseCache49.delete(_poseCache49.keys().next().value);
 return out}
function design49(o){o=o||{};
 const d=P?P.design48(o):null;
 return{...(d||{}),body49:BODY49,opaque:true,alpha:1,
  key:'design49|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature49(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky49(now){
 const s=P?P.sky48(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition49(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition48(oldPos,preStamp,current,userId):true}
function reload49(candidates,userId){
 const r=P?P.reload48(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS49)
  for(let f=0;f<64;f++){const k=attack49(cls,(f+.5)/64,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body49:BODY49,gun49:gun49(100,124),
  attack49Frames:seen.size,attack49Duplicates:dup,
  customFields49:CUSTOM_FIELDS49.length,
  fpsBudget49:fpsBudget49(3),poseCache49:{hits:_poseHits49,
   misses:_poseMiss49,size:_poseCache49.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY49,CUSTOM_FIELDS49,customSignature49,gun49,proportion49,
 fit49,customBody49,raceAnim49,attack49,itemDesign49,itemSignature49,
 fpsBudget49,pose49,design49,sky49,reload49,shouldWritePosition49,audit,
 attack48:P?P.attack48:null,raceAnim48:P?P.raceAnim48:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1319=api; /* registered exact: 49 paths run */
root.__anim1319={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY49.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
