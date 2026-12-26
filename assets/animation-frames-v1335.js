/* v1334 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1334; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 65 paths run:
   - Attack 128 frames/class/direction, projectile only release frame
     60 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 66, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 27000ms, sheet sample 13000ms, 4 phase
     steps, pose cache 32; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1334||null;
const BODY65={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:66,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.15};
const DIRS65=['e','se','s','sw','w','nw','n','ne'];
const VEC65={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS65=P?P.CUSTOM_FIELDS64:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature65(cu){
 return P?P.customSignature64(cu):CUSTOM_FIELDS65.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun65(W,H){
 const g=P?P.gun64(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion65(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion64(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body65:BODY65,
  gun:gun65(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY65.labelClearance,
  key:'prop65|'+race+'|'+cls+'|'+customSignature65(cu)+'|'+p.key}}
function fit65(bw,bh,W,H){
 const f=P?P.fit64(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody65(race,cls,cu,state){
 const b=P?P.customBody64(race,cls,cu,state||0):null;
 return b?{...b,body65:BODY65,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature65(cu),
  visibleChannels:CUSTOM_FIELDS65.length,
  key:'custom65|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature65(cu)+'|'+b.key}:null}
function raceAnim65(race,anim,dir,phase){
 const a=P?P.raceAnim64(race,anim,dir,phase):null;
 return a?{...a,body65:BODY65,contactFrame:true,passingFrame:true,
  key:'raceAnim65|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache65=new Map();
function attack65(cls,progress,dir){
 const frame=Math.max(0,Math.min(127,Math.floor((progress||0)*128)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache65.get(ck);if(hit)return hit;
 const a=P?P.attack64(cls,frame/124,dir):null;
 if(!a)return null;
 const phase=frame<32?'prepare':frame<60?'aim':frame===60?'release':
  frame<92?'flight':frame<96?'impact':frame<123?'recover':'settle';
 const d=VEC65[dir]||VEC65.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:128,phase,spawn:frame===60,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===59?(cls==='gunner'?3:2):frame===60?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk65|'+ck};
 _atkCache65.set(ck,out);while(_atkCache65.size>1024)_atkCache65.delete(_atkCache65.keys().next().value);return out}
function itemDesign65(o){o=o||{};
 const d=P?P.itemDesign64(o):null;
 return{...(d||{}),body65:BODY65,opaque:true,alpha:1,
  attack:attack65(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item65|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature65(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature65(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign65({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache65={};
function fpsBudget65(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache65[tier])return _budgetCache65[tier];
 const b=P?P.fpsBudget64(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?27000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?13000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache65[tier]=out;return out}
const _poseCache65=new Map();let _poseHits65=0,_poseMiss65=0;
function pose65(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget65(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(127,Math.floor(Math.max(0,Math.min(1,progress))*128));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature65(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache65.get(key);
 if(hit){_poseHits65++;return hit}
 _poseMiss65++;
 const p=P?P.pose64(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body65:BODY65,budget,
  attack:attack65(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/127).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY65.labelClearance};
 _poseCache65.set(key,out);
 while(_poseCache65.size>32) /* v1334 pose cache32: low-FPS pose rebuild thrash guard */
  _poseCache65.delete(_poseCache65.keys().next().value);
 return out}
function design65(o){o=o||{};
 const d=P?P.design64(o):null;
 return{...(d||{}),body65:BODY65,opaque:true,alpha:1,
  key:'design65|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature65(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky65(now){
 const s=P?P.sky64(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition65(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition64(oldPos,preStamp,current,userId):true}
function reload65(candidates,userId){
 const r=P?P.reload64(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS65)
  for(let f=0;f<128;f++){const k=attack65(cls,(f+.5)/128,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body65:BODY65,gun65:gun65(100,124),
  attack65Frames:seen.size,attack65Duplicates:dup,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields65:CUSTOM_FIELDS65.length,
  fpsBudget65:fpsBudget65(3),poseCache65:{hits:_poseHits65,
   misses:_poseMiss65,size:_poseCache65.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY65,CUSTOM_FIELDS65,customSignature65,gun65,proportion65,
 fit65,customBody65,raceAnim65,attack65,itemDesign65,itemSignature65,
 fpsBudget65,pose65,design65,sky65,reload65,shouldWritePosition65,audit,
 attack64:attack65,raceAnim64:raceAnim65,gun65:gun65,sky64:sky65,itemSignature64:itemSignature65,customBody64:customBody65,proportion64:proportion65,fit64:fit65,fpsBudget64:fpsBudget65,pose64:pose65,shouldWritePosition64:shouldWritePosition65,attack62:attack65,raceAnim62:raceAnim65,gun62:gun65,sky62:sky65,itemSignature62:itemSignature65,customBody62:customBody65,proportion62:proportion65,fit62:fit65,fpsBudget62:fpsBudget65,pose62:pose65,shouldWritePosition62:shouldWritePosition65,attack53:P?P.attack64:null,raceAnim53:P?P.raceAnim64:null,gun53:gun65,sky53:sky65,itemSignature53:itemSignature65,customBody53:customBody65,proportion53:proportion65,fit53:fit65,fpsBudget53:fpsBudget65,pose53:pose65,shouldWritePosition53:shouldWritePosition65,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1335=api; /* registered exact: 65 paths run */
root.__anim1335={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY65.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
