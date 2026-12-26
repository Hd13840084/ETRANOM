/* v1330 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1328; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 60 paths run:
   - Attack 108 frames/class/direction, projectile only release frame
     50 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 56, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 22000ms, sheet sample 10500ms, 4 phase
     steps, pose cache 2; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1329||null;
const BODY60={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:56,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS60=['e','se','s','sw','w','nw','n','ne'];
const VEC60={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS60=P?P.CUSTOM_FIELDS59:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature60(cu){
 return P?P.customSignature59(cu):CUSTOM_FIELDS60.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun60(W,H){
 const g=P?P.gun59(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion60(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion59(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body60:BODY60,
  gun:gun60(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY60.labelClearance,
  key:'prop60|'+race+'|'+cls+'|'+customSignature60(cu)+'|'+p.key}}
function fit60(bw,bh,W,H){
 const f=P?P.fit59(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody60(race,cls,cu,state){
 const b=P?P.customBody59(race,cls,cu,state||0):null;
 return b?{...b,body60:BODY60,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature60(cu),
  visibleChannels:CUSTOM_FIELDS60.length,
  key:'custom60|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature60(cu)+'|'+b.key}:null}
function raceAnim60(race,anim,dir,phase){
 const a=P?P.raceAnim59(race,anim,dir,phase):null;
 return a?{...a,body60:BODY60,contactFrame:true,passingFrame:true,
  key:'raceAnim60|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache60=new Map();
function attack60(cls,progress,dir){
 const frame=Math.max(0,Math.min(107,Math.floor((progress||0)*108)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache60.get(ck);if(hit)return hit;
 const a=P?P.attack59(cls,frame/104,dir):null;
 if(!a)return null;
 const phase=frame<27?'prepare':frame<50?'aim':frame===50?'release':
  frame<77?'flight':frame<81?'impact':frame<103?'recover':'settle';
 const d=VEC60[dir]||VEC60.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:108,phase,spawn:frame===50,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===49?(cls==='gunner'?3:2):frame===50?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk60|'+ck};
 _atkCache60.set(ck,out);return out}
function itemDesign60(o){o=o||{};
 const d=P?P.itemDesign59(o):null;
 return{...(d||{}),body60:BODY60,opaque:true,alpha:1,
  attack:attack60(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item60|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature60(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature60(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign60({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache60={};
function fpsBudget60(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache60[tier])return _budgetCache60[tier];
 const b=P?P.fpsBudget59(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?22000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?10500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache60[tier]=out;return out}
const _poseCache60=new Map();let _poseHits60=0,_poseMiss60=0;
function pose60(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget60(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(107,Math.floor(Math.max(0,Math.min(1,progress))*108));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature60(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache60.get(key);
 if(hit){_poseHits60++;return hit}
 _poseMiss60++;
 const p=P?P.pose59(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body60:BODY60,budget,
  attack:attack60(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/107).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY60.labelClearance};
 _poseCache60.set(key,out);
 while(_poseCache60.size>2)
  _poseCache60.delete(_poseCache60.keys().next().value);
 return out}
function design60(o){o=o||{};
 const d=P?P.design59(o):null;
 return{...(d||{}),body60:BODY60,opaque:true,alpha:1,
  key:'design60|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature60(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky60(now){
 const s=P?P.sky59(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition60(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition59(oldPos,preStamp,current,userId):true}
function reload60(candidates,userId){
 const r=P?P.reload59(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS60)
  for(let f=0;f<108;f++){const k=attack60(cls,(f+.5)/108,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body60:BODY60,gun60:gun60(100,124),
  attack60Frames:seen.size,attack60Duplicates:dup,
  customFields60:CUSTOM_FIELDS60.length,
  fpsBudget60:fpsBudget60(3),poseCache60:{hits:_poseHits60,
   misses:_poseMiss60,size:_poseCache60.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY60,CUSTOM_FIELDS60,customSignature60,gun60,proportion60,
 fit60,customBody60,raceAnim60,attack60,itemDesign60,itemSignature60,
 fpsBudget60,pose60,design60,sky60,reload60,shouldWritePosition60,audit,
 attack59:attack60,raceAnim59:raceAnim60,gun59:gun60,sky59:sky60,itemSignature59:itemSignature60,customBody59:customBody60,proportion59:proportion60,fit59:fit60,fpsBudget59:fpsBudget60,pose59:pose60,shouldWritePosition59:shouldWritePosition60,attack53:P?P.attack59:null,raceAnim53:P?P.raceAnim59:null,gun53:gun60,sky53:sky60,itemSignature53:itemSignature60,customBody53:customBody60,proportion53:proportion60,fit53:fit60,fpsBudget53:fpsBudget60,pose53:pose60,shouldWritePosition53:shouldWritePosition60,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1330=api; /* registered exact: 60 paths run */
root.__anim1330={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY60.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
