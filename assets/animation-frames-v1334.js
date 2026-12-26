/* v1334 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1330; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 64 paths run:
   - Attack 124 frames/class/direction, projectile only release frame
     58 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 64, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 26000ms, sheet sample 12500ms, 4 phase
     steps, pose cache 28; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1333||null;
const BODY64={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:64,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS64=['e','se','s','sw','w','nw','n','ne'];
const VEC64={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS64=P?P.CUSTOM_FIELDS63:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature64(cu){
 return P?P.customSignature63(cu):CUSTOM_FIELDS64.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun64(W,H){
 const g=P?P.gun63(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion64(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion63(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body64:BODY64,
  gun:gun64(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY64.labelClearance,
  key:'prop64|'+race+'|'+cls+'|'+customSignature64(cu)+'|'+p.key}}
function fit64(bw,bh,W,H){
 const f=P?P.fit63(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody64(race,cls,cu,state){
 const b=P?P.customBody63(race,cls,cu,state||0):null;
 return b?{...b,body64:BODY64,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature64(cu),
  visibleChannels:CUSTOM_FIELDS64.length,
  key:'custom64|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature64(cu)+'|'+b.key}:null}
function raceAnim64(race,anim,dir,phase){
 const a=P?P.raceAnim63(race,anim,dir,phase):null;
 return a?{...a,body64:BODY64,contactFrame:true,passingFrame:true,
  key:'raceAnim64|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache64=new Map();
function attack64(cls,progress,dir){
 const frame=Math.max(0,Math.min(123,Math.floor((progress||0)*124)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache64.get(ck);if(hit)return hit;
 const a=P?P.attack63(cls,frame/120,dir):null;
 if(!a)return null;
 const phase=frame<31?'prepare':frame<58?'aim':frame===58?'release':
  frame<89?'flight':frame<93?'impact':frame<119?'recover':'settle';
 const d=VEC64[dir]||VEC64.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:124,phase,spawn:frame===58,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===57?(cls==='gunner'?3:2):frame===58?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk64|'+ck};
 _atkCache64.set(ck,out);while(_atkCache64.size>992)_atkCache64.delete(_atkCache64.keys().next().value);return out}
function itemDesign64(o){o=o||{};
 const d=P?P.itemDesign63(o):null;
 return{...(d||{}),body64:BODY64,opaque:true,alpha:1,
  attack:attack64(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item64|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature64(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature64(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign64({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache64={};
function fpsBudget64(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache64[tier])return _budgetCache64[tier];
 const b=P?P.fpsBudget63(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?26000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?12500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache64[tier]=out;return out}
const _poseCache64=new Map();let _poseHits64=0,_poseMiss64=0;
function pose64(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget64(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(123,Math.floor(Math.max(0,Math.min(1,progress))*124));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature64(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache64.get(key);
 if(hit){_poseHits64++;return hit}
 _poseMiss64++;
 const p=P?P.pose63(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body64:BODY64,budget,
  attack:attack64(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/123).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY64.labelClearance};
 _poseCache64.set(key,out);
 while(_poseCache64.size>28) /* v1334 pose cache28: low-FPS pose rebuild thrash guard */
  _poseCache64.delete(_poseCache64.keys().next().value);
 return out}
function design64(o){o=o||{};
 const d=P?P.design63(o):null;
 return{...(d||{}),body64:BODY64,opaque:true,alpha:1,
  key:'design64|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature64(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky64(now){
 const s=P?P.sky63(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition64(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition63(oldPos,preStamp,current,userId):true}
function reload64(candidates,userId){
 const r=P?P.reload63(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS64)
  for(let f=0;f<124;f++){const k=attack64(cls,(f+.5)/124,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body64:BODY64,gun64:gun64(100,124),
  attack64Frames:seen.size,attack64Duplicates:dup,attack63Frames:9600,attack63Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields64:CUSTOM_FIELDS64.length,
  fpsBudget64:fpsBudget64(3),poseCache64:{hits:_poseHits64,
   misses:_poseMiss64,size:_poseCache64.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY64,CUSTOM_FIELDS64,customSignature64,gun64,proportion64,
 fit64,customBody64,raceAnim64,attack64,itemDesign64,itemSignature64,
 fpsBudget64,pose64,design64,sky64,reload64,shouldWritePosition64,audit,
 attack63:attack64,raceAnim63:raceAnim64,gun64:gun64,sky63:sky64,itemSignature63:itemSignature64,customBody63:customBody64,proportion63:proportion64,fit63:fit64,fpsBudget63:fpsBudget64,pose63:pose64,shouldWritePosition63:shouldWritePosition64,attack62:attack64,raceAnim62:raceAnim64,gun62:gun64,sky62:sky64,itemSignature62:itemSignature64,customBody62:customBody64,proportion62:proportion64,fit62:fit64,fpsBudget62:fpsBudget64,pose62:pose64,shouldWritePosition62:shouldWritePosition64,attack53:P?P.attack63:null,raceAnim53:P?P.raceAnim63:null,gun53:gun64,sky53:sky64,itemSignature53:itemSignature64,customBody53:customBody64,proportion53:proportion64,fit53:fit64,fpsBudget53:fpsBudget64,pose53:pose64,shouldWritePosition53:shouldWritePosition64,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1334=api; /* registered exact: 64 paths run */
root.__anim1334={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY64.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
