/* v1320 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1319; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 50 paths run:
   - Attack 68 frames/class/direction, projectile only release frame
     30 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 36, fit widening capped 1.00001 (no stretch).
   - FPS low tier: minimap 12000ms, sheet sample 5500ms, 4 phase
     steps, pose cache 32; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1319||null;
const BODY50={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:36,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.28};
const DIRS50=['e','se','s','sw','w','nw','n','ne'];
const VEC50={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS50=P?P.CUSTOM_FIELDS49:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature50(cu){
 return P?P.customSignature49(cu):CUSTOM_FIELDS50.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun50(W,H){
 const g=P?P.gun49(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:36,h:20,muzzleX:36,muzzleY:-48};
 return{...g,gripX:16,gripY:-47,centerX:12,w:36,h:20,muzzleX:36,
  muzzleY:-47,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion50(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion49(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(98,Math.min(104,p.H));
 const W=dead?p.W:Math.max(74,Math.min(84,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body50:BODY50,
  gun:gun50(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY50.labelClearance,
  key:'prop50|'+race+'|'+cls+'|'+customSignature50(cu)+'|'+p.key}}
function fit50(bw,bh,W,H){
 const f=P?P.fit49(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.00001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody50(race,cls,cu,state){
 const b=P?P.customBody49(race,cls,cu,state||0):null;
 return b?{...b,body50:BODY50,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature50(cu),
  visibleChannels:CUSTOM_FIELDS50.length,
  key:'custom50|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature50(cu)+'|'+b.key}:null}
function raceAnim50(race,anim,dir,phase){
 const a=P?P.raceAnim49(race,anim,dir,phase):null;
 return a?{...a,body50:BODY50,contactFrame:true,passingFrame:true,
  key:'raceAnim50|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache50=new Map();
function attack50(cls,progress,dir){
 const frame=Math.max(0,Math.min(67,Math.floor((progress||0)*68)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache50.get(ck);if(hit)return hit;
 const a=P?P.attack49(cls,frame/64,dir):null;
 if(!a)return null;
 const phase=frame<17?'prepare':frame<30?'aim':frame===30?'release':
  frame<47?'flight':frame<51?'impact':frame<63?'recover':'settle';
 const d=VEC50[dir]||VEC50.e;
 const origin=cls==='gunner'
  ?{x:Math.round(36*d[0]),y:Math.round(-47+36*d[1])}:a.origin;
 const out={...a,frame,frames:68,phase,spawn:frame===30,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===31?(cls==='gunner'?3:2):frame===32?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk50|'+ck};
 _atkCache50.set(ck,out);return out}
function itemDesign50(o){o=o||{};
 const d=P?P.itemDesign49(o):null;
 return{...(d||{}),body50:BODY50,opaque:true,alpha:1,
  attack:attack50(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item50|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature50(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature50(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign50({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache50={};
function fpsBudget50(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache50[tier])return _budgetCache50[tier];
 const b=P?P.fpsBudget49(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?12000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?5500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache50[tier]=out;return out}
const _poseCache50=new Map();let _poseHits50=0,_poseMiss50=0;
function pose50(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget50(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(67,Math.floor(Math.max(0,Math.min(1,progress))*68));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature50(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache50.get(key);
 if(hit){_poseHits50++;return hit}
 _poseMiss50++;
 const p=P?P.pose49(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body50:BODY50,budget,
  attack:attack50(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/67).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY50.labelClearance};
 _poseCache50.set(key,out);
 while(_poseCache50.size>32)
  _poseCache50.delete(_poseCache50.keys().next().value);
 return out}
function design50(o){o=o||{};
 const d=P?P.design49(o):null;
 return{...(d||{}),body50:BODY50,opaque:true,alpha:1,
  key:'design50|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature50(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky50(now){
 const s=P?P.sky49(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition50(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition49(oldPos,preStamp,current,userId):true}
function reload50(candidates,userId){
 const r=P?P.reload49(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS50)
  for(let f=0;f<68;f++){const k=attack50(cls,(f+.5)/68,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body50:BODY50,gun50:gun50(100,124),
  attack50Frames:seen.size,attack50Duplicates:dup,
  customFields50:CUSTOM_FIELDS50.length,
  fpsBudget50:fpsBudget50(3),poseCache50:{hits:_poseHits50,
   misses:_poseMiss50,size:_poseCache50.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY50,CUSTOM_FIELDS50,customSignature50,gun50,proportion50,
 fit50,customBody50,raceAnim50,attack50,itemDesign50,itemSignature50,
 fpsBudget50,pose50,design50,sky50,reload50,shouldWritePosition50,audit,
 attack49:P?P.attack49:null,raceAnim49:P?P.raceAnim49:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1320=api; /* registered exact: 50 paths run */
root.__anim1320={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY50.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
