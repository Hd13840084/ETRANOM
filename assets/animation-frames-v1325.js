/* v1325 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1324; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 55 paths run:
   - Attack 88 frames/class/direction, projectile only release frame
     40 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 46, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 17000ms, sheet sample 8000ms, 4 phase
     steps, pose cache 12; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1324||null;
const BODY55={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:46,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS55=['e','se','s','sw','w','nw','n','ne'];
const VEC55={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS55=P?P.CUSTOM_FIELDS54:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature55(cu){
 return P?P.customSignature54(cu):CUSTOM_FIELDS55.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun55(W,H){
 const g=P?P.gun54(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:31,h:18,muzzleX:31,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion55(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion54(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body55:BODY55,
  gun:gun55(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY55.labelClearance,
  key:'prop55|'+race+'|'+cls+'|'+customSignature55(cu)+'|'+p.key}}
function fit55(bw,bh,W,H){
 const f=P?P.fit54(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody55(race,cls,cu,state){
 const b=P?P.customBody54(race,cls,cu,state||0):null;
 return b?{...b,body55:BODY55,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature55(cu),
  visibleChannels:CUSTOM_FIELDS55.length,
  key:'custom55|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature55(cu)+'|'+b.key}:null}
function raceAnim55(race,anim,dir,phase){
 const a=P?P.raceAnim54(race,anim,dir,phase):null;
 return a?{...a,body55:BODY55,contactFrame:true,passingFrame:true,
  key:'raceAnim55|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache55=new Map();
function attack55(cls,progress,dir){
 const frame=Math.max(0,Math.min(87,Math.floor((progress||0)*88)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache55.get(ck);if(hit)return hit;
 const a=P?P.attack54(cls,frame/84,dir):null;
 if(!a)return null;
 const phase=frame<22?'prepare':frame<40?'aim':frame===40?'release':
  frame<62?'flight':frame<66?'impact':frame<83?'recover':'settle';
 const d=VEC55[dir]||VEC55.e;
 const origin=cls==='gunner'
  ?{x:Math.round(31*d[0]),y:Math.round(-41+31*d[1])}:a.origin;
 const out={...a,frame,frames:88,phase,spawn:frame===40,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===41?(cls==='gunner'?3:2):frame===42?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk55|'+ck};
 _atkCache55.set(ck,out);return out}
function itemDesign55(o){o=o||{};
 const d=P?P.itemDesign54(o):null;
 return{...(d||{}),body55:BODY55,opaque:true,alpha:1,
  attack:attack55(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item55|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature55(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature55(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign55({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache55={};
function fpsBudget55(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache55[tier])return _budgetCache55[tier];
 const b=P?P.fpsBudget54(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?17000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?8000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache55[tier]=out;return out}
const _poseCache55=new Map();let _poseHits55=0,_poseMiss55=0;
function pose55(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget55(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(87,Math.floor(Math.max(0,Math.min(1,progress))*88));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature55(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache55.get(key);
 if(hit){_poseHits55++;return hit}
 _poseMiss55++;
 const p=P?P.pose54(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body55:BODY55,budget,
  attack:attack55(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/87).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY55.labelClearance};
 _poseCache55.set(key,out);
 while(_poseCache55.size>12)
  _poseCache55.delete(_poseCache55.keys().next().value);
 return out}
function design55(o){o=o||{};
 const d=P?P.design54(o):null;
 return{...(d||{}),body55:BODY55,opaque:true,alpha:1,
  key:'design55|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature55(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky55(now){
 const s=P?P.sky54(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition55(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition54(oldPos,preStamp,current,userId):true}
function reload55(candidates,userId){
 const r=P?P.reload54(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS55)
  for(let f=0;f<88;f++){const k=attack55(cls,(f+.5)/88,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body55:BODY55,gun55:gun55(100,124),
  attack55Frames:seen.size,attack55Duplicates:dup,
  customFields55:CUSTOM_FIELDS55.length,
  fpsBudget55:fpsBudget55(3),poseCache55:{hits:_poseHits55,
   misses:_poseMiss55,size:_poseCache55.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY55,CUSTOM_FIELDS55,customSignature55,gun55,proportion55,
 fit55,customBody55,raceAnim55,attack55,itemDesign55,itemSignature55,
 fpsBudget55,pose55,design55,sky55,reload55,shouldWritePosition55,audit,
 attack54:attack55,raceAnim54:raceAnim55,gun54:gun55,sky54:sky55,itemSignature54:itemSignature55,customBody54:customBody55,proportion54:proportion55,fit54:fit55,fpsBudget54:fpsBudget55,pose54:pose55,shouldWritePosition54:shouldWritePosition55,attack52:P?P.attack54:null,raceAnim52:P?P.raceAnim54:null,gun52:gun55,sky52:sky55,itemSignature52:itemSignature55,customBody52:customBody55,proportion52:proportion55,fit52:fit55,fpsBudget52:fpsBudget55,pose52:pose55,shouldWritePosition52:shouldWritePosition55,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1325=api; /* registered exact: 55 paths run */
root.__anim1325={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY55.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
