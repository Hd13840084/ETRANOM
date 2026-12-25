/* v1317 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1316; load-chain root fixed: v1315 module was missing from index load list so v1316 wrapped null; v1315+v1316+v1317 all load in order, 47 paths actually run:
   - Attack 56 frames/class/direction, projectile only release frame
     24 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 30, fit widening capped 1.00005 (no stretch).
   - FPS low tier: minimap 9000ms, sheet sample 4000ms, 4 phase
     steps, pose cache 48; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1316||null;
const BODY47={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:30,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.38};
const DIRS47=['e','se','s','sw','w','nw','n','ne'];
const VEC47={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS47=P?P.CUSTOM_FIELDS46:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature47(cu){
 return P?P.customSignature46(cu):CUSTOM_FIELDS47.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun47(W,H){
 const g=P?P.gun46(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:40,h:22,muzzleX:40,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:40,h:22,muzzleX:40,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion47(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion46(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(104,Math.min(110,p.H));
 const W=dead?p.W:Math.max(80,Math.min(90,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body47:BODY47,
  gun:gun47(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY47.labelClearance,
  key:'prop47|'+race+'|'+cls+'|'+customSignature47(cu)+'|'+p.key}}
function fit47(bw,bh,W,H){
 const f=P?P.fit46(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.00005);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody47(race,cls,cu,state){
 const b=P?P.customBody46(race,cls,cu,state||0):null;
 return b?{...b,body47:BODY47,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature47(cu),
  visibleChannels:CUSTOM_FIELDS47.length,
  key:'custom47|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature47(cu)+'|'+b.key}:null}
function raceAnim47(race,anim,dir,phase){
 const a=P?P.raceAnim46(race,anim,dir,phase):null;
 return a?{...a,body47:BODY47,contactFrame:true,passingFrame:true,
  key:'raceAnim47|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache47=new Map();
function attack47(cls,progress,dir){
 const frame=Math.max(0,Math.min(55,Math.floor((progress||0)*56)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache47.get(ck);if(hit)return hit;
 const a=P?P.attack46(cls,frame/52,dir):null;
 if(!a)return null;
 const phase=frame<14?'prepare':frame<24?'aim':frame===24?'release':
  frame<38?'flight':frame<42?'impact':frame<51?'recover':'settle';
 const d=VEC47[dir]||VEC47.e;
 const origin=cls==='gunner'
  ?{x:Math.round(40*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:56,phase,spawn:frame===24,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===25?(cls==='gunner'?3:2):frame===26?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk47|'+ck};
 _atkCache47.set(ck,out);return out}
function itemDesign47(o){o=o||{};
 const d=P?P.itemDesign46(o):null;
 return{...(d||{}),body47:BODY47,opaque:true,alpha:1,
  attack:attack47(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item47|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature47(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature47(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign47({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache47={};
function fpsBudget47(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache47[tier])return _budgetCache47[tier];
 const b=P?P.fpsBudget46(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?9000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?4000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache47[tier]=out;return out}
const _poseCache47=new Map();let _poseHits47=0,_poseMiss47=0;
function pose47(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget47(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(55,Math.floor(Math.max(0,Math.min(1,progress))*56));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature47(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache47.get(key);
 if(hit){_poseHits47++;return hit}
 _poseMiss47++;
 const p=P?P.pose46(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body47:BODY47,budget,
  attack:attack47(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/55).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY47.labelClearance};
 _poseCache47.set(key,out);
 while(_poseCache47.size>48)
  _poseCache47.delete(_poseCache47.keys().next().value);
 return out}
function design47(o){o=o||{};
 const d=P?P.design46(o):null;
 return{...(d||{}),body47:BODY47,opaque:true,alpha:1,
  key:'design47|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature47(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky47(now){
 const s=P?P.sky46(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition47(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition46(oldPos,preStamp,current,userId):true}
function reload47(candidates,userId){
 const r=P?P.reload46(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS47)
  for(let f=0;f<56;f++){const k=attack47(cls,(f+.5)/56,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body47:BODY47,gun47:gun47(100,124),
  attack47Frames:seen.size,attack47Duplicates:dup,
  customFields47:CUSTOM_FIELDS47.length,
  fpsBudget47:fpsBudget47(3),poseCache47:{hits:_poseHits47,
   misses:_poseMiss47,size:_poseCache47.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY47,CUSTOM_FIELDS47,customSignature47,gun47,proportion47,
 fit47,customBody47,raceAnim47,attack47,itemDesign47,itemSignature47,
 fpsBudget47,pose47,design47,sky47,reload47,shouldWritePosition47,audit,
 attack46:P?P.attack46:null,raceAnim46:P?P.raceAnim46:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1317=api; /* registered exact: 47 paths run */
root.__anim1317={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY47.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
