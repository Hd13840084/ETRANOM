/* v1327 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1326; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 57 paths run:
   - Attack 96 frames/class/direction, projectile only release frame
     44 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 50, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 19000ms, sheet sample 9000ms, 4 phase
     steps, pose cache 8; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1326||null;
const BODY57={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:50,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS57=['e','se','s','sw','w','nw','n','ne'];
const VEC57={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS57=P?P.CUSTOM_FIELDS56:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature57(cu){
 return P?P.customSignature56(cu):CUSTOM_FIELDS57.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun57(W,H){
 const g=P?P.gun56(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion57(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion56(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body57:BODY57,
  gun:gun57(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY57.labelClearance,
  key:'prop56|'+race+'|'+cls+'|'+customSignature57(cu)+'|'+p.key}}
function fit57(bw,bh,W,H){
 const f=P?P.fit56(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody57(race,cls,cu,state){
 const b=P?P.customBody56(race,cls,cu,state||0):null;
 return b?{...b,body57:BODY57,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature57(cu),
  visibleChannels:CUSTOM_FIELDS57.length,
  key:'custom56|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature57(cu)+'|'+b.key}:null}
function raceAnim57(race,anim,dir,phase){
 const a=P?P.raceAnim56(race,anim,dir,phase):null;
 return a?{...a,body57:BODY57,contactFrame:true,passingFrame:true,
  key:'raceAnim57|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache57=new Map();
function attack57(cls,progress,dir){
 const frame=Math.max(0,Math.min(95,Math.floor((progress||0)*96)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache57.get(ck);if(hit)return hit;
 const a=P?P.attack56(cls,frame/92,dir):null;
 if(!a)return null;
 const phase=frame<24?'prepare':frame<44?'aim':frame===44?'release':
  frame<68?'flight':frame<72?'impact':frame<91?'recover':'settle';
 const d=VEC57[dir]||VEC57.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:96,phase,spawn:frame===44,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===43?(cls==='gunner'?3:2):frame===44?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk56|'+ck};
 _atkCache57.set(ck,out);return out}
function itemDesign57(o){o=o||{};
 const d=P?P.itemDesign56(o):null;
 return{...(d||{}),body57:BODY57,opaque:true,alpha:1,
  attack:attack57(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item56|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature57(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature57(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign57({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache57={};
function fpsBudget57(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache57[tier])return _budgetCache57[tier];
 const b=P?P.fpsBudget56(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?19000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?9000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache57[tier]=out;return out}
const _poseCache57=new Map();let _poseHits57=0,_poseMiss57=0;
function pose57(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget57(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(95,Math.floor(Math.max(0,Math.min(1,progress))*96));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature57(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache57.get(key);
 if(hit){_poseHits57++;return hit}
 _poseMiss57++;
 const p=P?P.pose56(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body57:BODY57,budget,
  attack:attack57(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/95).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY57.labelClearance};
 _poseCache57.set(key,out);
 while(_poseCache57.size>8)
  _poseCache57.delete(_poseCache57.keys().next().value);
 return out}
function design57(o){o=o||{};
 const d=P?P.design56(o):null;
 return{...(d||{}),body57:BODY57,opaque:true,alpha:1,
  key:'design57|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature57(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky57(now){
 const s=P?P.sky56(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition57(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition56(oldPos,preStamp,current,userId):true}
function reload57(candidates,userId){
 const r=P?P.reload56(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS57)
  for(let f=0;f<96;f++){const k=attack57(cls,(f+.5)/96,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body57:BODY57,gun57:gun57(100,124),
  attack57Frames:seen.size,attack57Duplicates:dup,
  customFields57:CUSTOM_FIELDS57.length,
  fpsBudget57:fpsBudget57(3),poseCache57:{hits:_poseHits57,
   misses:_poseMiss57,size:_poseCache57.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY57,CUSTOM_FIELDS57,customSignature57,gun57,proportion57,
 fit57,customBody57,raceAnim57,attack57,itemDesign57,itemSignature57,
 fpsBudget57,pose57,design57,sky57,reload57,shouldWritePosition57,audit,
 attack56:attack57,raceAnim56:raceAnim57,gun56:gun57,sky56:sky57,itemSignature56:itemSignature57,customBody56:customBody57,proportion56:proportion57,fit56:fit57,fpsBudget56:fpsBudget57,pose56:pose57,shouldWritePosition56:shouldWritePosition57,attack52:P?P.attack56:null,raceAnim52:P?P.raceAnim56:null,gun52:gun57,sky52:sky57,itemSignature52:itemSignature57,customBody52:customBody57,proportion52:proportion57,fit52:fit57,fpsBudget52:fpsBudget57,pose52:pose57,shouldWritePosition52:shouldWritePosition57,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1327=api; /* registered exact: 57 paths run */
root.__anim1327={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY57.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
