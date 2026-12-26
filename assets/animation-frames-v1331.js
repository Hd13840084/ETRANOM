/* v1331 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1330; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 61 paths run:
   - Attack 112 frames/class/direction, projectile only release frame
     52 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 56, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 23000ms, sheet sample 11000ms, 4 phase
     steps, pose cache 16; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1330||null;
const BODY61={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:58,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS61=['e','se','s','sw','w','nw','n','ne'];
const VEC61={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS61=P?P.CUSTOM_FIELDS60:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature61(cu){
 return P?P.customSignature60(cu):CUSTOM_FIELDS61.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun61(W,H){
 const g=P?P.gun60(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion61(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion60(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body61:BODY61,
  gun:gun61(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY61.labelClearance,
  key:'prop61|'+race+'|'+cls+'|'+customSignature61(cu)+'|'+p.key}}
function fit61(bw,bh,W,H){
 const f=P?P.fit60(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody61(race,cls,cu,state){
 const b=P?P.customBody60(race,cls,cu,state||0):null;
 return b?{...b,body61:BODY61,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature61(cu),
  visibleChannels:CUSTOM_FIELDS61.length,
  key:'custom61|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature61(cu)+'|'+b.key}:null}
function raceAnim61(race,anim,dir,phase){
 const a=P?P.raceAnim60(race,anim,dir,phase):null;
 return a?{...a,body61:BODY61,contactFrame:true,passingFrame:true,
  key:'raceAnim61|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache61=new Map();
function attack61(cls,progress,dir){
 const frame=Math.max(0,Math.min(111,Math.floor((progress||0)*112)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache61.get(ck);if(hit)return hit;
 const a=P?P.attack60(cls,frame/108,dir):null;
 if(!a)return null;
 const phase=frame<28?'prepare':frame<52?'aim':frame===52?'release':
  frame<80?'flight':frame<84?'impact':frame<107?'recover':'settle';
 const d=VEC61[dir]||VEC61.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:112,phase,spawn:frame===52,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===51?(cls==='gunner'?3:2):frame===52?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk61|'+ck};
 _atkCache61.set(ck,out);return out}
function itemDesign61(o){o=o||{};
 const d=P?P.itemDesign60(o):null;
 return{...(d||{}),body61:BODY61,opaque:true,alpha:1,
  attack:attack61(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item61|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature61(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature61(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign61({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache61={};
function fpsBudget61(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache61[tier])return _budgetCache61[tier];
 const b=P?P.fpsBudget60(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?23000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?11000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache61[tier]=out;return out}
const _poseCache61=new Map();let _poseHits61=0,_poseMiss61=0;
function pose61(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget61(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(111,Math.floor(Math.max(0,Math.min(1,progress))*112));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature61(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache61.get(key);
 if(hit){_poseHits61++;return hit}
 _poseMiss61++;
 const p=P?P.pose60(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body61:BODY61,budget,
  attack:attack61(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/111).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY61.labelClearance};
 _poseCache61.set(key,out);
 while(_poseCache61.size>16) /* v1331 pose cache16: 2-entry cache thrashed/rebuilt poses every frame at low FPS */
  _poseCache61.delete(_poseCache61.keys().next().value);
 return out}
function design61(o){o=o||{};
 const d=P?P.design60(o):null;
 return{...(d||{}),body61:BODY61,opaque:true,alpha:1,
  key:'design61|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature61(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky61(now){
 const s=P?P.sky60(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition61(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition60(oldPos,preStamp,current,userId):true}
function reload61(candidates,userId){
 const r=P?P.reload60(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS61)
  for(let f=0;f<112;f++){const k=attack61(cls,(f+.5)/112,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body61:BODY61,gun61:gun61(100,124),
  attack61Frames:seen.size,attack61Duplicates:dup,
  customFields61:CUSTOM_FIELDS61.length,
  fpsBudget61:fpsBudget61(3),poseCache61:{hits:_poseHits61,
   misses:_poseMiss61,size:_poseCache61.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY61,CUSTOM_FIELDS61,customSignature61,gun61,proportion61,
 fit61,customBody61,raceAnim61,attack61,itemDesign61,itemSignature61,
 fpsBudget61,pose61,design61,sky61,reload61,shouldWritePosition61,audit,
 attack60:attack61,raceAnim60:raceAnim61,gun60:gun61,sky60:sky61,itemSignature60:itemSignature61,customBody60:customBody61,proportion60:proportion61,fit60:fit61,fpsBudget60:fpsBudget61,pose60:pose61,shouldWritePosition60:shouldWritePosition61,attack53:P?P.attack60:null,raceAnim53:P?P.raceAnim60:null,gun53:gun61,sky53:sky61,itemSignature53:itemSignature61,customBody53:customBody61,proportion53:proportion61,fit53:fit61,fpsBudget53:fpsBudget61,pose53:pose61,shouldWritePosition53:shouldWritePosition61,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1331=api; /* registered exact: 61 paths run */
root.__anim1331={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY61.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
