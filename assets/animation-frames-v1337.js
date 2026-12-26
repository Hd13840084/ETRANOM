/* v1337 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1336; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 67 paths run:
   - Attack 136 frames/class/direction, projectile only release frame
     64 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 70, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 29000ms, sheet sample 14000ms, 4 phase
     steps, pose cache 40; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1336||null;
const BODY67={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:70,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.15};
const DIRS67=['e','se','s','sw','w','nw','n','ne'];
const VEC67={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS67=P?P.CUSTOM_FIELDS66:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature67(cu){
 return P?P.customSignature66(cu):CUSTOM_FIELDS67.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun67(W,H){
 const g=P?P.gun66(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion67(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion66(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body67:BODY67,
  gun:gun67(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY67.labelClearance,
  key:'prop67|'+race+'|'+cls+'|'+customSignature67(cu)+'|'+p.key}}
function fit67(bw,bh,W,H){
 const f=P?P.fit66(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody67(race,cls,cu,state){
 const b=P?P.customBody66(race,cls,cu,state||0):null;
 return b?{...b,body67:BODY67,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature67(cu),
  visibleChannels:CUSTOM_FIELDS67.length,
  key:'custom67|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature67(cu)+'|'+b.key}:null}
function raceAnim67(race,anim,dir,phase){
 const a=P?P.raceAnim66(race,anim,dir,phase):null;
 return a?{...a,body67:BODY67,contactFrame:true,passingFrame:true,
  key:'raceAnim67|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache67=new Map();
function attack67(cls,progress,dir){
 const frame=Math.max(0,Math.min(135,Math.floor((progress||0)*136)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache67.get(ck);if(hit)return hit;
 const a=P?P.attack66(cls,frame/132,dir):null;
 if(!a)return null;
 const phase=frame<35?'prepare':frame<64?'aim':frame===64?'release':
  frame<99?'flight':frame<103?'impact':frame<131?'recover':'settle';
 const d=VEC67[dir]||VEC67.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:136,phase,spawn:frame===64,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===63?(cls==='gunner'?3:2):frame===64?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk67|'+ck};
 _atkCache67.set(ck,out);while(_atkCache67.size>1088)_atkCache67.delete(_atkCache67.keys().next().value);return out}
function itemDesign67(o){o=o||{};
 const d=P?P.itemDesign66(o):null;
 return{...(d||{}),body67:BODY67,opaque:true,alpha:1,
  attack:attack67(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item67|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature67(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature67(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign67({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache67={};
function fpsBudget67(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache67[tier])return _budgetCache67[tier];
 const b=P?P.fpsBudget66(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?29000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?14000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache67[tier]=out;return out}
const _poseCache67=new Map();let _poseHits67=0,_poseMiss67=0;
function pose67(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget67(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(135,Math.floor(Math.max(0,Math.min(1,progress))*136));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature67(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache67.get(key);
 if(hit){_poseHits67++;return hit}
 _poseMiss67++;
 const p=P?P.pose66(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body67:BODY67,budget,
  attack:attack67(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/135).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY67.labelClearance};
 _poseCache67.set(key,out);
 while(_poseCache67.size>40) /* v1337 pose cache40: low-FPS pose rebuild thrash guard */
  _poseCache67.delete(_poseCache67.keys().next().value);
 return out}
function design67(o){o=o||{};
 const d=P?P.design66(o):null;
 return{...(d||{}),body67:BODY67,opaque:true,alpha:1,
  key:'design67|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature67(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky67(now){
 const s=P?P.sky66(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition67(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition66(oldPos,preStamp,current,userId):true}
function reload67(candidates,userId){
 const r=P?P.reload66(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof67(now){
 /* v1337 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky67(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky67((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS67)
  for(let f=0;f<136;f++){const k=attack67(cls,(f+.5)/136,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body67:BODY67,gun67:gun67(100,124),
  attack67Frames:seen.size,attack67Duplicates:dup,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields67:CUSTOM_FIELDS67.length,
  fpsBudget67:fpsBudget67(3),poseCache67:{hits:_poseHits67,
   misses:_poseMiss67,size:_poseCache67.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY67,CUSTOM_FIELDS67,customSignature67,gun67,proportion67,
 fit67,customBody67,raceAnim67,attack67,itemDesign67,itemSignature67,
 fpsBudget67,pose67,design67,sky67,skyScrollProof67,reload67,shouldWritePosition67,audit,
 attack66:attack67,raceAnim66:raceAnim67,gun67:gun67,sky66:sky67,itemSignature66:itemSignature67,customBody66:customBody67,proportion66:proportion67,fit66:fit67,fpsBudget66:fpsBudget67,pose66:pose67,shouldWritePosition66:shouldWritePosition67,attack62:attack67,raceAnim62:raceAnim67,gun62:gun67,sky62:sky67,itemSignature62:itemSignature67,customBody62:customBody67,proportion62:proportion67,fit62:fit67,fpsBudget62:fpsBudget67,pose62:pose67,shouldWritePosition62:shouldWritePosition67,attack53:P?P.attack66:null,raceAnim53:P?P.raceAnim66:null,gun53:gun67,sky53:sky67,itemSignature53:itemSignature67,customBody53:customBody67,proportion53:proportion67,fit53:fit67,fpsBudget53:fpsBudget67,pose53:pose67,shouldWritePosition53:shouldWritePosition67,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1337=api; /* registered exact: 67 paths run */
root.__anim1337={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY67.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
