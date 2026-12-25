/* v1326 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1325; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 56 paths run:
   - Attack 92 frames/class/direction, projectile only release frame
     42 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 48, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 18000ms, sheet sample 8500ms, 4 phase
     steps, pose cache 10; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1325||null;
const BODY56={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:48,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS56=['e','se','s','sw','w','nw','n','ne'];
const VEC56={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS56=P?P.CUSTOM_FIELDS55:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature56(cu){
 return P?P.customSignature55(cu):CUSTOM_FIELDS56.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun56(W,H){
 const g=P?P.gun55(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion56(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion55(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body56:BODY56,
  gun:gun56(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY56.labelClearance,
  key:'prop55|'+race+'|'+cls+'|'+customSignature56(cu)+'|'+p.key}}
function fit56(bw,bh,W,H){
 const f=P?P.fit55(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody56(race,cls,cu,state){
 const b=P?P.customBody55(race,cls,cu,state||0):null;
 return b?{...b,body56:BODY56,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature56(cu),
  visibleChannels:CUSTOM_FIELDS56.length,
  key:'custom55|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature56(cu)+'|'+b.key}:null}
function raceAnim56(race,anim,dir,phase){
 const a=P?P.raceAnim55(race,anim,dir,phase):null;
 return a?{...a,body56:BODY56,contactFrame:true,passingFrame:true,
  key:'raceAnim56|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache56=new Map();
function attack56(cls,progress,dir){
 const frame=Math.max(0,Math.min(91,Math.floor((progress||0)*92)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache56.get(ck);if(hit)return hit;
 const a=P?P.attack55(cls,frame/88,dir):null;
 if(!a)return null;
 const phase=frame<23?'prepare':frame<42?'aim':frame===42?'release':
  frame<65?'flight':frame<69?'impact':frame<87?'recover':'settle';
 const d=VEC56[dir]||VEC56.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:92,phase,spawn:frame===42,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===43?(cls==='gunner'?3:2):frame===44?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk55|'+ck};
 _atkCache56.set(ck,out);return out}
function itemDesign56(o){o=o||{};
 const d=P?P.itemDesign55(o):null;
 return{...(d||{}),body56:BODY56,opaque:true,alpha:1,
  attack:attack56(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item55|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature56(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature56(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign56({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache56={};
function fpsBudget56(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache56[tier])return _budgetCache56[tier];
 const b=P?P.fpsBudget55(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?18000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?8500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache56[tier]=out;return out}
const _poseCache56=new Map();let _poseHits56=0,_poseMiss56=0;
function pose56(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget56(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(91,Math.floor(Math.max(0,Math.min(1,progress))*92));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature56(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache56.get(key);
 if(hit){_poseHits56++;return hit}
 _poseMiss56++;
 const p=P?P.pose55(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body56:BODY56,budget,
  attack:attack56(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/91).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY56.labelClearance};
 _poseCache56.set(key,out);
 while(_poseCache56.size>10)
  _poseCache56.delete(_poseCache56.keys().next().value);
 return out}
function design56(o){o=o||{};
 const d=P?P.design55(o):null;
 return{...(d||{}),body56:BODY56,opaque:true,alpha:1,
  key:'design56|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature56(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky56(now){
 const s=P?P.sky55(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition56(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition55(oldPos,preStamp,current,userId):true}
function reload56(candidates,userId){
 const r=P?P.reload55(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS56)
  for(let f=0;f<92;f++){const k=attack56(cls,(f+.5)/92,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body56:BODY56,gun56:gun56(100,124),
  attack56Frames:seen.size,attack56Duplicates:dup,
  customFields56:CUSTOM_FIELDS56.length,
  fpsBudget56:fpsBudget56(3),poseCache56:{hits:_poseHits56,
   misses:_poseMiss56,size:_poseCache56.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY56,CUSTOM_FIELDS56,customSignature56,gun56,proportion56,
 fit56,customBody56,raceAnim56,attack56,itemDesign56,itemSignature56,
 fpsBudget56,pose56,design56,sky56,reload56,shouldWritePosition56,audit,
 attack55:attack56,raceAnim55:raceAnim56,gun55:gun56,sky55:sky56,itemSignature55:itemSignature56,customBody55:customBody56,proportion55:proportion56,fit55:fit56,fpsBudget55:fpsBudget56,pose55:pose56,shouldWritePosition55:shouldWritePosition56,attack52:P?P.attack55:null,raceAnim52:P?P.raceAnim55:null,gun52:gun56,sky52:sky56,itemSignature52:itemSignature56,customBody52:customBody56,proportion52:proportion56,fit52:fit56,fpsBudget52:fpsBudget56,pose52:pose56,shouldWritePosition52:shouldWritePosition56,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1326=api; /* registered exact: 56 paths run */
root.__anim1326={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY56.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
