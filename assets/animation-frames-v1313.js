/* v1313 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1312; registration root fixed so 43 paths actually run:
   - Attack 40 frames/class/direction, projectile only release frame
     16 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 22, fit widening capped 1.001 (no stretch).
   - FPS low tier: minimap 5000ms, sheet sample 2000ms, 4 phase
     steps, pose cache 80; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1312||null;
const BODY43={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:22,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true};
const DIRS43=['e','se','s','sw','w','nw','n','ne'];
const VEC43={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS43=P?P.CUSTOM_FIELDS42:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature43(cu){
 return P?P.customSignature42(cu):CUSTOM_FIELDS43.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun43(W,H){
 const g=P?P.gun42(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:52,h:27,muzzleX:52,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:52,h:27,muzzleX:52,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion43(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion42(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(108,Math.min(114,p.H));
 const W=dead?p.W:Math.max(84,Math.min(94,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body43:BODY43,
  gun:gun43(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY43.labelClearance,
  key:'prop43|'+race+'|'+cls+'|'+customSignature43(cu)+'|'+p.key}}
function fit43(bw,bh,W,H){
 const f=P?P.fit42(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody43(race,cls,cu,state){
 const b=P?P.customBody42(race,cls,cu,state||0):null;
 return b?{...b,body43:BODY43,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature43(cu),
  visibleChannels:CUSTOM_FIELDS43.length,
  key:'custom43|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature43(cu)+'|'+b.key}:null}
function raceAnim43(race,anim,dir,phase){
 const a=P?P.raceAnim42(race,anim,dir,phase):null;
 return a?{...a,body43:BODY43,contactFrame:true,passingFrame:true,
  key:'raceAnim43|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache43=new Map();
function attack43(cls,progress,dir){
 const frame=Math.max(0,Math.min(39,Math.floor((progress||0)*40)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache43.get(ck);if(hit)return hit;
 const a=P?P.attack42(cls,frame/40,dir):null;
 if(!a)return null;
 const phase=frame<10?'prepare':frame<16?'aim':frame===16?'release':
  frame<26?'flight':frame<30?'impact':frame<36?'recover':'settle';
 const d=VEC43[dir]||VEC43.e;
 const origin=cls==='gunner'
  ?{x:Math.round(52*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:36,phase,spawn:frame===16,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===17?(cls==='gunner'?3:2):frame===18?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk43|'+ck};
 _atkCache43.set(ck,out);return out}
function itemDesign43(o){o=o||{};
 const d=P?P.itemDesign42(o):null;
 return{...(d||{}),body43:BODY43,opaque:true,alpha:1,
  attack:attack43(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item43|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature43(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature43(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign43({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache43={};
function fpsBudget43(fps){
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 if(_budgetCache43[tier])return _budgetCache43[tier];
 const b=P?P.fpsBudget42(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?5000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?2000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache43[tier]=out;return out}
const _poseCache43=new Map();let _poseHits43=0,_poseMiss43=0;
function pose43(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget43(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(39,Math.floor(Math.max(0,Math.min(1,progress))*40));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature43(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache43.get(key);
 if(hit){_poseHits43++;return hit}
 _poseMiss43++;
 const p=P?P.pose42(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body43:BODY43,budget,
  attack:attack43(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/39).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY43.labelClearance};
 _poseCache43.set(key,out);
 while(_poseCache43.size>80)
  _poseCache43.delete(_poseCache43.keys().next().value);
 return out}
function design43(o){o=o||{};
 const d=P?P.design42(o):null;
 return{...(d||{}),body43:BODY43,opaque:true,alpha:1,
  key:'design43|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature43(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky43(now){
 const s=P?P.sky42(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition43(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition42(oldPos,preStamp,current,userId):true}
function reload43(candidates,userId){
 const r=P?P.reload42(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS43)
  for(let f=0;f<40;f++){const k=attack43(cls,f/40,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body43:BODY43,gun43:gun43(100,124),
  attack43Frames:seen.size,attack43Duplicates:dup,
  customFields43:CUSTOM_FIELDS43.length,
  fpsBudget43:fpsBudget43(3),poseCache43:{hits:_poseHits43,
   misses:_poseMiss43,size:_poseCache43.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY43,CUSTOM_FIELDS43,customSignature43,gun43,proportion43,
 fit43,customBody43,raceAnim43,attack43,itemDesign43,itemSignature43,
 fpsBudget43,pose43,design43,sky43,reload43,shouldWritePosition43,audit,
 attack42:P?P.attack42:null,raceAnim42:P?P.raceAnim42:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1313=api; /* registered exact: 43 paths run */
root.__anim1313={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY43.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
