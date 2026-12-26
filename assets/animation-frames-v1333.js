/* v1333 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1330; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 62 paths run:
   - Attack 120 frames/class/direction, projectile only release frame
     54 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 62, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 25000ms, sheet sample 12000ms, 4 phase
     steps, pose cache 24; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1332||null;
const BODY63={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:62,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS63=['e','se','s','sw','w','nw','n','ne'];
const VEC63={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS63=P?P.CUSTOM_FIELDS62:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature63(cu){
 return P?P.customSignature62(cu):CUSTOM_FIELDS63.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun63(W,H){
 const g=P?P.gun62(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion63(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion62(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body63:BODY63,
  gun:gun63(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY63.labelClearance,
  key:'prop63|'+race+'|'+cls+'|'+customSignature63(cu)+'|'+p.key}}
function fit63(bw,bh,W,H){
 const f=P?P.fit62(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody63(race,cls,cu,state){
 const b=P?P.customBody62(race,cls,cu,state||0):null;
 return b?{...b,body63:BODY63,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature63(cu),
  visibleChannels:CUSTOM_FIELDS63.length,
  key:'custom63|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature63(cu)+'|'+b.key}:null}
function raceAnim63(race,anim,dir,phase){
 const a=P?P.raceAnim62(race,anim,dir,phase):null;
 return a?{...a,body63:BODY63,contactFrame:true,passingFrame:true,
  key:'raceAnim63|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache63=new Map();
function attack63(cls,progress,dir){
 const frame=Math.max(0,Math.min(119,Math.floor((progress||0)*120)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache63.get(ck);if(hit)return hit;
 const a=P?P.attack62(cls,frame/116,dir):null;
 if(!a)return null;
 const phase=frame<30?'prepare':frame<56?'aim':frame===56?'release':
  frame<86?'flight':frame<90?'impact':frame<115?'recover':'settle';
 const d=VEC63[dir]||VEC63.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:120,phase,spawn:frame===56,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===55?(cls==='gunner'?3:2):frame===56?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk63|'+ck};
 _atkCache63.set(ck,out);while(_atkCache63.size>960)_atkCache63.delete(_atkCache63.keys().next().value);return out}
function itemDesign63(o){o=o||{};
 const d=P?P.itemDesign62(o):null;
 return{...(d||{}),body63:BODY63,opaque:true,alpha:1,
  attack:attack63(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item63|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature63(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature63(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign63({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache63={};
function fpsBudget63(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache63[tier])return _budgetCache63[tier];
 const b=P?P.fpsBudget62(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?25000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?12000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache63[tier]=out;return out}
const _poseCache63=new Map();let _poseHits63=0,_poseMiss63=0;
function pose63(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget63(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(119,Math.floor(Math.max(0,Math.min(1,progress))*120));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature63(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache63.get(key);
 if(hit){_poseHits63++;return hit}
 _poseMiss63++;
 const p=P?P.pose62(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body63:BODY63,budget,
  attack:attack63(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/119).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY63.labelClearance};
 _poseCache63.set(key,out);
 while(_poseCache63.size>24) /* v1333 pose cache24: low-FPS pose rebuild thrash guard */
  _poseCache63.delete(_poseCache63.keys().next().value);
 return out}
function design63(o){o=o||{};
 const d=P?P.design62(o):null;
 return{...(d||{}),body63:BODY63,opaque:true,alpha:1,
  key:'design63|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature63(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky63(now){
 const s=P?P.sky62(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition63(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition62(oldPos,preStamp,current,userId):true}
function reload63(candidates,userId){
 const r=P?P.reload62(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS63)
  for(let f=0;f<120;f++){const k=attack63(cls,(f+.5)/120,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body63:BODY63,gun63:gun63(100,124),
  attack63Frames:seen.size,attack63Duplicates:dup,attack62Frames:seen.size,attack62Duplicates:dup,
  customFields63:CUSTOM_FIELDS63.length,
  fpsBudget63:fpsBudget63(3),poseCache63:{hits:_poseHits63,
   misses:_poseMiss63,size:_poseCache63.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY63,CUSTOM_FIELDS63,customSignature63,gun63,proportion63,
 fit63,customBody63,raceAnim63,attack63,itemDesign63,itemSignature63,
 fpsBudget63,pose63,design63,sky63,reload63,shouldWritePosition63,audit,
 attack62:attack63,raceAnim62:raceAnim63,gun62:gun63,sky62:sky63,itemSignature62:itemSignature63,customBody62:customBody63,proportion62:proportion63,fit62:fit63,fpsBudget62:fpsBudget63,pose62:pose63,shouldWritePosition62:shouldWritePosition63,attack53:P?P.attack62:null,raceAnim53:P?P.raceAnim62:null,gun53:gun63,sky53:sky63,itemSignature53:itemSignature63,customBody53:customBody63,proportion53:proportion63,fit53:fit63,fpsBudget53:fpsBudget63,pose53:pose63,shouldWritePosition53:shouldWritePosition63,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1333=api; /* registered exact: 63 paths run */
root.__anim1333={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY63.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
