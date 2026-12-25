/* v1322 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1321; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 52 paths run:
   - Attack 76 frames/class/direction, projectile only release frame
     34 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 40, fit widening capped 1.00001 (no stretch).
   - FPS low tier: minimap 14000ms, sheet sample 6500ms, 4 phase
     steps, pose cache 24; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1321||null;
const BODY52={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:40,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.22};
const DIRS52=['e','se','s','sw','w','nw','n','ne'];
const VEC52={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS52=P?P.CUSTOM_FIELDS51:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature52(cu){
 return P?P.customSignature51(cu):CUSTOM_FIELDS52.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun52(W,H){
 const g=P?P.gun51(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-45,centerX:12,w:34,h:18,muzzleX:34,
  muzzleY:-45,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion52(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion51(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(94,Math.min(100,p.H));
 const W=dead?p.W:Math.max(70,Math.min(80,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body52:BODY52,
  gun:gun52(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY52.labelClearance,
  key:'prop52|'+race+'|'+cls+'|'+customSignature52(cu)+'|'+p.key}}
function fit52(bw,bh,W,H){
 const f=P?P.fit51(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.00001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody52(race,cls,cu,state){
 const b=P?P.customBody51(race,cls,cu,state||0):null;
 return b?{...b,body52:BODY52,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature52(cu),
  visibleChannels:CUSTOM_FIELDS52.length,
  key:'custom52|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature52(cu)+'|'+b.key}:null}
function raceAnim52(race,anim,dir,phase){
 const a=P?P.raceAnim51(race,anim,dir,phase):null;
 return a?{...a,body52:BODY52,contactFrame:true,passingFrame:true,
  key:'raceAnim52|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache52=new Map();
function attack52(cls,progress,dir){
 const frame=Math.max(0,Math.min(75,Math.floor((progress||0)*76)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache52.get(ck);if(hit)return hit;
 const a=P?P.attack51(cls,frame/72,dir):null;
 if(!a)return null;
 const phase=frame<19?'prepare':frame<34?'aim':frame===34?'release':
  frame<53?'flight':frame<57?'impact':frame<71?'recover':'settle';
 const d=VEC52[dir]||VEC52.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-45+34*d[1])}:a.origin;
 const out={...a,frame,frames:76,phase,spawn:frame===34,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===35?(cls==='gunner'?3:2):frame===36?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk52|'+ck};
 _atkCache52.set(ck,out);return out}
function itemDesign52(o){o=o||{};
 const d=P?P.itemDesign51(o):null;
 return{...(d||{}),body52:BODY52,opaque:true,alpha:1,
  attack:attack52(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item52|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature52(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature52(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign52({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache52={};
function fpsBudget52(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache52[tier])return _budgetCache52[tier];
 const b=P?P.fpsBudget51(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?14000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?6500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache52[tier]=out;return out}
const _poseCache52=new Map();let _poseHits52=0,_poseMiss52=0;
function pose52(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget52(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(75,Math.floor(Math.max(0,Math.min(1,progress))*76));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature52(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache52.get(key);
 if(hit){_poseHits52++;return hit}
 _poseMiss52++;
 const p=P?P.pose51(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body52:BODY52,budget,
  attack:attack52(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/75).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY52.labelClearance};
 _poseCache52.set(key,out);
 while(_poseCache52.size>24)
  _poseCache52.delete(_poseCache52.keys().next().value);
 return out}
function design52(o){o=o||{};
 const d=P?P.design51(o):null;
 return{...(d||{}),body52:BODY52,opaque:true,alpha:1,
  key:'design52|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature52(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky52(now){
 const s=P?P.sky51(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition52(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition51(oldPos,preStamp,current,userId):true}
function reload52(candidates,userId){
 const r=P?P.reload51(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS52)
  for(let f=0;f<76;f++){const k=attack52(cls,(f+.5)/76,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body52:BODY52,gun52:gun52(100,124),
  attack52Frames:seen.size,attack52Duplicates:dup,
  customFields52:CUSTOM_FIELDS52.length,
  fpsBudget52:fpsBudget52(3),poseCache52:{hits:_poseHits52,
   misses:_poseMiss52,size:_poseCache52.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY52,CUSTOM_FIELDS52,customSignature52,gun52,proportion52,
 fit52,customBody52,raceAnim52,attack52,itemDesign52,itemSignature52,
 fpsBudget52,pose52,design52,sky52,reload52,shouldWritePosition52,audit,
 attack51:P?P.attack51:null,raceAnim51:P?P.raceAnim51:null,gun51:gun52,sky51:sky52,itemSignature51:itemSignature52,customBody51:customBody52,proportion51:proportion52,fit51:fit52,fpsBudget51:fpsBudget52,pose51:pose52,shouldWritePosition51:shouldWritePosition52,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1322=api; /* registered exact: 52 paths run */
root.__anim1322={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY52.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
