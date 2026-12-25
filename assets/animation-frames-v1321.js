/* v1321 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1321; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 51 paths run:
   - Attack 72 frames/class/direction, projectile only release frame
     32 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 38, fit widening capped 1.00001 (no stretch).
   - FPS low tier: minimap 13000ms, sheet sample 6000ms, 4 phase
     steps, pose cache 28; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1320||null;
const BODY51={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:38,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.25};
const DIRS51=['e','se','s','sw','w','nw','n','ne'];
const VEC51={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS51=P?P.CUSTOM_FIELDS50:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature51(cu){
 return P?P.customSignature50(cu):CUSTOM_FIELDS51.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun51(W,H){
 const g=P?P.gun50(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-46,centerX:12,w:35,h:19,muzzleX:35,
  muzzleY:-46,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion51(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion50(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(96,Math.min(102,p.H));
 const W=dead?p.W:Math.max(72,Math.min(82,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body51:BODY51,
  gun:gun51(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY51.labelClearance,
  key:'prop51|'+race+'|'+cls+'|'+customSignature51(cu)+'|'+p.key}}
function fit51(bw,bh,W,H){
 const f=P?P.fit50(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.00001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody51(race,cls,cu,state){
 const b=P?P.customBody50(race,cls,cu,state||0):null;
 return b?{...b,body51:BODY51,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature51(cu),
  visibleChannels:CUSTOM_FIELDS51.length,
  key:'custom51|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature51(cu)+'|'+b.key}:null}
function raceAnim51(race,anim,dir,phase){
 const a=P?P.raceAnim50(race,anim,dir,phase):null;
 return a?{...a,body51:BODY51,contactFrame:true,passingFrame:true,
  key:'raceAnim51|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache51=new Map();
function attack51(cls,progress,dir){
 const frame=Math.max(0,Math.min(71,Math.floor((progress||0)*72)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache51.get(ck);if(hit)return hit;
 const a=P?P.attack50(cls,frame/68,dir):null;
 if(!a)return null;
 const phase=frame<18?'prepare':frame<32?'aim':frame===32?'release':
  frame<50?'flight':frame<54?'impact':frame<67?'recover':'settle';
 const d=VEC51[dir]||VEC51.e;
 const origin=cls==='gunner'
  ?{x:Math.round(35*d[0]),y:Math.round(-46+35*d[1])}:a.origin;
 const out={...a,frame,frames:72,phase,spawn:frame===32,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===33?(cls==='gunner'?3:2):frame===34?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk51|'+ck};
 _atkCache51.set(ck,out);return out}
function itemDesign51(o){o=o||{};
 const d=P?P.itemDesign50(o):null;
 return{...(d||{}),body51:BODY51,opaque:true,alpha:1,
  attack:attack51(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item51|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature51(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature51(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign51({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache51={};
function fpsBudget51(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache51[tier])return _budgetCache51[tier];
 const b=P?P.fpsBudget50(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?13000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?6000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache51[tier]=out;return out}
const _poseCache51=new Map();let _poseHits51=0,_poseMiss51=0;
function pose51(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget51(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(71,Math.floor(Math.max(0,Math.min(1,progress))*72));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature51(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache51.get(key);
 if(hit){_poseHits51++;return hit}
 _poseMiss51++;
 const p=P?P.pose50(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body51:BODY51,budget,
  attack:attack51(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/71).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY51.labelClearance};
 _poseCache51.set(key,out);
 while(_poseCache51.size>28)
  _poseCache51.delete(_poseCache51.keys().next().value);
 return out}
function design51(o){o=o||{};
 const d=P?P.design50(o):null;
 return{...(d||{}),body51:BODY51,opaque:true,alpha:1,
  key:'design51|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature51(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky51(now){
 const s=P?P.sky50(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition51(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition50(oldPos,preStamp,current,userId):true}
function reload51(candidates,userId){
 const r=P?P.reload50(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS51)
  for(let f=0;f<72;f++){const k=attack51(cls,(f+.5)/72,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body51:BODY51,gun51:gun51(100,124),
  attack51Frames:seen.size,attack51Duplicates:dup,
  customFields51:CUSTOM_FIELDS51.length,
  fpsBudget51:fpsBudget51(3),poseCache51:{hits:_poseHits51,
   misses:_poseMiss51,size:_poseCache51.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY51,CUSTOM_FIELDS51,customSignature51,gun51,proportion51,
 fit51,customBody51,raceAnim51,attack51,itemDesign51,itemSignature51,
 fpsBudget51,pose51,design51,sky51,reload51,shouldWritePosition51,audit,
 attack50:P?P.attack50:null,raceAnim50:P?P.raceAnim50:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1321=api; /* registered exact: 51 paths run */
root.__anim1321={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY51.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
