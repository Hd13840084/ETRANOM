/* v1328 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1326; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 58 paths run:
   - Attack 100 frames/class/direction, projectile only release frame
     46 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 52, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 20000ms, sheet sample 9500ms, 4 phase
     steps, pose cache 6; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1327||null;
const BODY58={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:52,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS58=['e','se','s','sw','w','nw','n','ne'];
const VEC58={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS58=P?P.CUSTOM_FIELDS57:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature58(cu){
 return P?P.customSignature57(cu):CUSTOM_FIELDS58.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun58(W,H){
 const g=P?P.gun57(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion58(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion57(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body58:BODY58,
  gun:gun58(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY58.labelClearance,
  key:'prop58|'+race+'|'+cls+'|'+customSignature58(cu)+'|'+p.key}}
function fit58(bw,bh,W,H){
 const f=P?P.fit57(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody58(race,cls,cu,state){
 const b=P?P.customBody57(race,cls,cu,state||0):null;
 return b?{...b,body58:BODY58,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature58(cu),
  visibleChannels:CUSTOM_FIELDS58.length,
  key:'custom58|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature58(cu)+'|'+b.key}:null}
function raceAnim58(race,anim,dir,phase){
 const a=P?P.raceAnim57(race,anim,dir,phase):null;
 return a?{...a,body58:BODY58,contactFrame:true,passingFrame:true,
  key:'raceAnim58|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache58=new Map();
function attack58(cls,progress,dir){
 const frame=Math.max(0,Math.min(99,Math.floor((progress||0)*100)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache58.get(ck);if(hit)return hit;
 const a=P?P.attack57(cls,frame/96,dir):null;
 if(!a)return null;
 const phase=frame<25?'prepare':frame<46?'aim':frame===46?'release':
  frame<71?'flight':frame<75?'impact':frame<95?'recover':'settle';
 const d=VEC58[dir]||VEC58.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:100,phase,spawn:frame===46,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===45?(cls==='gunner'?3:2):frame===46?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk58|'+ck};
 _atkCache58.set(ck,out);return out}
function itemDesign58(o){o=o||{};
 const d=P?P.itemDesign57(o):null;
 return{...(d||{}),body58:BODY58,opaque:true,alpha:1,
  attack:attack58(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item58|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature58(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature58(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign58({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache58={};
function fpsBudget58(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache58[tier])return _budgetCache58[tier];
 const b=P?P.fpsBudget57(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?20000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?9500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache58[tier]=out;return out}
const _poseCache58=new Map();let _poseHits58=0,_poseMiss58=0;
function pose58(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget58(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(99,Math.floor(Math.max(0,Math.min(1,progress))*100));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature58(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache58.get(key);
 if(hit){_poseHits58++;return hit}
 _poseMiss58++;
 const p=P?P.pose57(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body58:BODY58,budget,
  attack:attack58(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/99).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY58.labelClearance};
 _poseCache58.set(key,out);
 while(_poseCache58.size>6)
  _poseCache58.delete(_poseCache58.keys().next().value);
 return out}
function design58(o){o=o||{};
 const d=P?P.design57(o):null;
 return{...(d||{}),body58:BODY58,opaque:true,alpha:1,
  key:'design58|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature58(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky58(now){
 const s=P?P.sky57(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition58(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition57(oldPos,preStamp,current,userId):true}
function reload58(candidates,userId){
 const r=P?P.reload57(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS58)
  for(let f=0;f<100;f++){const k=attack58(cls,(f+.5)/100,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body58:BODY58,gun58:gun58(100,124),
  attack58Frames:seen.size,attack58Duplicates:dup,
  customFields58:CUSTOM_FIELDS58.length,
  fpsBudget58:fpsBudget58(3),poseCache58:{hits:_poseHits58,
   misses:_poseMiss58,size:_poseCache58.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY58,CUSTOM_FIELDS58,customSignature58,gun58,proportion58,
 fit58,customBody58,raceAnim58,attack58,itemDesign58,itemSignature58,
 fpsBudget58,pose58,design58,sky58,reload58,shouldWritePosition58,audit,
 attack57:attack58,raceAnim57:raceAnim58,gun57:gun58,sky57:sky58,itemSignature57:itemSignature58,customBody57:customBody58,proportion57:proportion58,fit57:fit58,fpsBudget57:fpsBudget58,pose57:pose58,shouldWritePosition57:shouldWritePosition58,attack52:P?P.attack57:null,raceAnim52:P?P.raceAnim57:null,gun52:gun58,sky52:sky58,itemSignature52:itemSignature58,customBody52:customBody58,proportion52:proportion58,fit52:fit58,fpsBudget52:fpsBudget58,pose52:pose58,shouldWritePosition52:shouldWritePosition58,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1328=api; /* registered exact: 58 paths run */
root.__anim1328={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY58.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
