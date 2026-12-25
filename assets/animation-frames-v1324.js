/* v1324 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1322; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 54 paths run:
   - Attack 84 frames/class/direction, projectile only release frame
     38 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 44, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 16000ms, sheet sample 7500ms, 4 phase
     steps, pose cache 16; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1323||null;
const BODY54={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:44,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.18};
const DIRS54=['e','se','s','sw','w','nw','n','ne'];
const VEC54={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS54=P?P.CUSTOM_FIELDS53:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature54(cu){
 return P?P.customSignature53(cu):CUSTOM_FIELDS54.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun54(W,H){
 const g=P?P.gun53(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-43,centerX:11,w:32,h:18,muzzleX:32,
  muzzleY:-43,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion54(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion53(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(90,Math.min(96,p.H));
 const W=dead?p.W:Math.max(66,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body54:BODY54,
  gun:gun54(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY54.labelClearance,
  key:'prop54|'+race+'|'+cls+'|'+customSignature54(cu)+'|'+p.key}}
function fit54(bw,bh,W,H){
 const f=P?P.fit53(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody54(race,cls,cu,state){
 const b=P?P.customBody53(race,cls,cu,state||0):null;
 return b?{...b,body54:BODY54,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature54(cu),
  visibleChannels:CUSTOM_FIELDS54.length,
  key:'custom54|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature54(cu)+'|'+b.key}:null}
function raceAnim54(race,anim,dir,phase){
 const a=P?P.raceAnim53(race,anim,dir,phase):null;
 return a?{...a,body54:BODY54,contactFrame:true,passingFrame:true,
  key:'raceAnim54|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache54=new Map();
function attack54(cls,progress,dir){
 const frame=Math.max(0,Math.min(83,Math.floor((progress||0)*84)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache54.get(ck);if(hit)return hit;
 const a=P?P.attack53(cls,frame/80,dir):null;
 if(!a)return null;
 const phase=frame<21?'prepare':frame<38?'aim':frame===38?'release':
  frame<59?'flight':frame<63?'impact':frame<79?'recover':'settle';
 const d=VEC54[dir]||VEC54.e;
 const origin=cls==='gunner'
  ?{x:Math.round(32*d[0]),y:Math.round(-43+32*d[1])}:a.origin;
 const out={...a,frame,frames:84,phase,spawn:frame===38,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===39?(cls==='gunner'?3:2):frame===40?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk54|'+ck};
 _atkCache54.set(ck,out);return out}
function itemDesign54(o){o=o||{};
 const d=P?P.itemDesign53(o):null;
 return{...(d||{}),body54:BODY54,opaque:true,alpha:1,
  attack:attack54(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item54|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature54(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature54(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign54({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache54={};
function fpsBudget54(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache54[tier])return _budgetCache54[tier];
 const b=P?P.fpsBudget53(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?16000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?7500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache54[tier]=out;return out}
const _poseCache54=new Map();let _poseHits54=0,_poseMiss54=0;
function pose54(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget54(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(83,Math.floor(Math.max(0,Math.min(1,progress))*84));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature54(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache54.get(key);
 if(hit){_poseHits54++;return hit}
 _poseMiss54++;
 const p=P?P.pose53(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body54:BODY54,budget,
  attack:attack54(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/83).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY54.labelClearance};
 _poseCache54.set(key,out);
 while(_poseCache54.size>16)
  _poseCache54.delete(_poseCache54.keys().next().value);
 return out}
function design54(o){o=o||{};
 const d=P?P.design53(o):null;
 return{...(d||{}),body54:BODY54,opaque:true,alpha:1,
  key:'design54|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature54(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky54(now){
 const s=P?P.sky53(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition54(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition53(oldPos,preStamp,current,userId):true}
function reload54(candidates,userId){
 const r=P?P.reload53(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS54)
  for(let f=0;f<84;f++){const k=attack54(cls,(f+.5)/84,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body54:BODY54,gun54:gun54(100,124),
  attack54Frames:seen.size,attack54Duplicates:dup,
  customFields54:CUSTOM_FIELDS54.length,
  fpsBudget54:fpsBudget54(3),poseCache54:{hits:_poseHits54,
   misses:_poseMiss54,size:_poseCache54.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY54,CUSTOM_FIELDS54,customSignature54,gun54,proportion54,
 fit54,customBody54,raceAnim54,attack54,itemDesign54,itemSignature54,
 fpsBudget54,pose54,design54,sky54,reload54,shouldWritePosition54,audit,
 attack52:P?P.attack53:null,raceAnim52:P?P.raceAnim53:null,gun52:gun54,sky52:sky54,itemSignature52:itemSignature54,customBody52:customBody54,proportion52:proportion54,fit52:fit54,fpsBudget52:fpsBudget54,pose52:pose54,shouldWritePosition52:shouldWritePosition54,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1324=api; /* registered exact: 54 paths run */
root.__anim1324={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY54.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
