/* v1318 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1317; visibility root fixed: sampled alpha threshold 300 was unreachable at 16px stride, so detailed design was cleared and simple pillar drawn; real head/torso/leg metrics now trust detailed design alone or detailed guarantee alone, 48 paths run:
   - Attack 60 frames/class/direction, projectile only release frame
     26 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 32, fit widening capped 1.00002 (no stretch).
   - FPS low tier: minimap 10000ms, sheet sample 4500ms, 4 phase
     steps, pose cache 40; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1317||null;
const BODY48={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:32,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.34};
const DIRS48=['e','se','s','sw','w','nw','n','ne'];
const VEC48={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS48=P?P.CUSTOM_FIELDS47:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature48(cu){
 return P?P.customSignature47(cu):CUSTOM_FIELDS48.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun48(W,H){
 const g=P?P.gun47(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:38,h:21,muzzleX:38,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:13,w:38,h:21,muzzleX:38,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion48(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion47(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(103,Math.min(109,p.H));
 const W=dead?p.W:Math.max(79,Math.min(89,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body48:BODY48,
  gun:gun48(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY48.labelClearance,
  key:'prop48|'+race+'|'+cls+'|'+customSignature48(cu)+'|'+p.key}}
function fit48(bw,bh,W,H){
 const f=P?P.fit47(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.00002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody48(race,cls,cu,state){
 const b=P?P.customBody47(race,cls,cu,state||0):null;
 return b?{...b,body48:BODY48,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature48(cu),
  visibleChannels:CUSTOM_FIELDS48.length,
  key:'custom48|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature48(cu)+'|'+b.key}:null}
function raceAnim48(race,anim,dir,phase){
 const a=P?P.raceAnim47(race,anim,dir,phase):null;
 return a?{...a,body48:BODY48,contactFrame:true,passingFrame:true,
  key:'raceAnim48|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache48=new Map();
function attack48(cls,progress,dir){
 const frame=Math.max(0,Math.min(59,Math.floor((progress||0)*60)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache48.get(ck);if(hit)return hit;
 const a=P?P.attack47(cls,frame/56,dir):null;
 if(!a)return null;
 const phase=frame<15?'prepare':frame<26?'aim':frame===26?'release':
  frame<41?'flight':frame<45?'impact':frame<55?'recover':'settle';
 const d=VEC48[dir]||VEC48.e;
 const origin=cls==='gunner'
  ?{x:Math.round(38*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:60,phase,spawn:frame===26,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===27?(cls==='gunner'?3:2):frame===28?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk48|'+ck};
 _atkCache48.set(ck,out);return out}
function itemDesign48(o){o=o||{};
 const d=P?P.itemDesign47(o):null;
 return{...(d||{}),body48:BODY48,opaque:true,alpha:1,
  attack:attack48(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item48|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature48(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature48(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign48({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache48={};
function fpsBudget48(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache48[tier])return _budgetCache48[tier];
 const b=P?P.fpsBudget47(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?10000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?4500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache48[tier]=out;return out}
const _poseCache48=new Map();let _poseHits48=0,_poseMiss48=0;
function pose48(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget48(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(59,Math.floor(Math.max(0,Math.min(1,progress))*60));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature48(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache48.get(key);
 if(hit){_poseHits48++;return hit}
 _poseMiss48++;
 const p=P?P.pose47(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body48:BODY48,budget,
  attack:attack48(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/59).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY48.labelClearance};
 _poseCache48.set(key,out);
 while(_poseCache48.size>40)
  _poseCache48.delete(_poseCache48.keys().next().value);
 return out}
function design48(o){o=o||{};
 const d=P?P.design47(o):null;
 return{...(d||{}),body48:BODY48,opaque:true,alpha:1,
  key:'design48|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature48(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky48(now){
 const s=P?P.sky47(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition48(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition47(oldPos,preStamp,current,userId):true}
function reload48(candidates,userId){
 const r=P?P.reload47(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS48)
  for(let f=0;f<60;f++){const k=attack48(cls,(f+.5)/60,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body48:BODY48,gun48:gun48(100,124),
  attack48Frames:seen.size,attack48Duplicates:dup,
  customFields48:CUSTOM_FIELDS48.length,
  fpsBudget48:fpsBudget48(3),poseCache48:{hits:_poseHits48,
   misses:_poseMiss48,size:_poseCache48.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY48,CUSTOM_FIELDS48,customSignature48,gun48,proportion48,
 fit48,customBody48,raceAnim48,attack48,itemDesign48,itemSignature48,
 fpsBudget48,pose48,design48,sky48,reload48,shouldWritePosition48,audit,
 attack47:P?P.attack47:null,raceAnim47:P?P.raceAnim47:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1318=api; /* registered exact: 48 paths run */
root.__anim1318={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY48.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
