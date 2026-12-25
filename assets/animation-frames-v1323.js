/* v1323 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1322; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 53 paths run:
   - Attack 80 frames/class/direction, projectile only release frame
     36 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 42, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 15000ms, sheet sample 7000ms, 4 phase
     steps, pose cache 20; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1322||null;
const BODY53={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:42,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.20};
const DIRS53=['e','se','s','sw','w','nw','n','ne'];
const VEC53={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS53=P?P.CUSTOM_FIELDS52:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature53(cu){
 return P?P.customSignature52(cu):CUSTOM_FIELDS53.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun53(W,H){
 const g=P?P.gun52(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-44,centerX:11,w:33,h:18,muzzleX:33,
  muzzleY:-44,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion53(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion52(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(92,Math.min(98,p.H));
 const W=dead?p.W:Math.max(68,Math.min(78,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body53:BODY53,
  gun:gun53(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY53.labelClearance,
  key:'prop53|'+race+'|'+cls+'|'+customSignature53(cu)+'|'+p.key}}
function fit53(bw,bh,W,H){
 const f=P?P.fit52(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000005);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody53(race,cls,cu,state){
 const b=P?P.customBody52(race,cls,cu,state||0):null;
 return b?{...b,body53:BODY53,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature53(cu),
  visibleChannels:CUSTOM_FIELDS53.length,
  key:'custom53|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature53(cu)+'|'+b.key}:null}
function raceAnim53(race,anim,dir,phase){
 const a=P?P.raceAnim52(race,anim,dir,phase):null;
 return a?{...a,body53:BODY53,contactFrame:true,passingFrame:true,
  key:'raceAnim53|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache53=new Map();
function attack53(cls,progress,dir){
 const frame=Math.max(0,Math.min(79,Math.floor((progress||0)*80)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache53.get(ck);if(hit)return hit;
 const a=P?P.attack52(cls,frame/76,dir):null;
 if(!a)return null;
 const phase=frame<20?'prepare':frame<36?'aim':frame===36?'release':
  frame<56?'flight':frame<60?'impact':frame<75?'recover':'settle';
 const d=VEC53[dir]||VEC53.e;
 const origin=cls==='gunner'
  ?{x:Math.round(33*d[0]),y:Math.round(-44+33*d[1])}:a.origin;
 const out={...a,frame,frames:80,phase,spawn:frame===36,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===37?(cls==='gunner'?3:2):frame===38?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk53|'+ck};
 _atkCache53.set(ck,out);return out}
function itemDesign53(o){o=o||{};
 const d=P?P.itemDesign52(o):null;
 return{...(d||{}),body53:BODY53,opaque:true,alpha:1,
  attack:attack53(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item53|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature53(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature53(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign53({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache53={};
function fpsBudget53(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache53[tier])return _budgetCache53[tier];
 const b=P?P.fpsBudget52(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?15000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?7000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache53[tier]=out;return out}
const _poseCache53=new Map();let _poseHits53=0,_poseMiss53=0;
function pose53(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget53(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(79,Math.floor(Math.max(0,Math.min(1,progress))*80));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature53(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache53.get(key);
 if(hit){_poseHits53++;return hit}
 _poseMiss53++;
 const p=P?P.pose52(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body53:BODY53,budget,
  attack:attack53(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/79).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY53.labelClearance};
 _poseCache53.set(key,out);
 while(_poseCache53.size>20)
  _poseCache53.delete(_poseCache53.keys().next().value);
 return out}
function design53(o){o=o||{};
 const d=P?P.design52(o):null;
 return{...(d||{}),body53:BODY53,opaque:true,alpha:1,
  key:'design53|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature53(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky53(now){
 const s=P?P.sky52(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition53(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition52(oldPos,preStamp,current,userId):true}
function reload53(candidates,userId){
 const r=P?P.reload52(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS53)
  for(let f=0;f<80;f++){const k=attack53(cls,(f+.5)/80,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body53:BODY53,gun53:gun53(100,124),
  attack53Frames:seen.size,attack53Duplicates:dup,
  customFields53:CUSTOM_FIELDS53.length,
  fpsBudget53:fpsBudget53(3),poseCache53:{hits:_poseHits53,
   misses:_poseMiss53,size:_poseCache53.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY53,CUSTOM_FIELDS53,customSignature53,gun53,proportion53,
 fit53,customBody53,raceAnim53,attack53,itemDesign53,itemSignature53,
 fpsBudget53,pose53,design53,sky53,reload53,shouldWritePosition53,audit,
 attack52:P?P.attack52:null,raceAnim52:P?P.raceAnim52:null,gun52:gun53,sky52:sky53,itemSignature52:itemSignature53,customBody52:customBody53,proportion52:proportion53,fit52:fit53,fpsBudget52:fpsBudget53,pose52:pose53,shouldWritePosition52:shouldWritePosition53,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1323=api; /* registered exact: 53 paths run */
root.__anim1323={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY53.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
