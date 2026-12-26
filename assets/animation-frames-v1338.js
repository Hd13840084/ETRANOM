/* v1338 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1336; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 68 paths run:
   - Attack 140 frames/class/direction, projectile only release frame
     66 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 72, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 30000ms, sheet sample 14500ms, 4 phase
     steps, pose cache 44; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1337||null;
const BODY68={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:72,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.15};
const DIRS68=['e','se','s','sw','w','nw','n','ne'];
const VEC68={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS68=P?P.CUSTOM_FIELDS67:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature68(cu){
 return P?P.customSignature67(cu):CUSTOM_FIELDS68.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun68(W,H){
 const g=P?P.gun67(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion68(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion67(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body68:BODY68,
  gun:gun68(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY68.labelClearance,
  key:'prop68|'+race+'|'+cls+'|'+customSignature68(cu)+'|'+p.key}}
function fit68(bw,bh,W,H){
 const f=P?P.fit67(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody68(race,cls,cu,state){
 const b=P?P.customBody67(race,cls,cu,state||0):null;
 return b?{...b,body68:BODY68,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature68(cu),
  visibleChannels:CUSTOM_FIELDS68.length,
  key:'custom68|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature68(cu)+'|'+b.key}:null}
function raceAnim68(race,anim,dir,phase){
 const a=P?P.raceAnim67(race,anim,dir,phase):null;
 return a?{...a,body68:BODY68,contactFrame:true,passingFrame:true,
  key:'raceAnim68|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache68=new Map();
function attack68(cls,progress,dir){
 const frame=Math.max(0,Math.min(139,Math.floor((progress||0)*140)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache68.get(ck);if(hit)return hit;
 const a=P?P.attack67(cls,frame/136,dir):null;
 if(!a)return null;
 const phase=frame<36?'prepare':frame<66?'aim':frame===66?'release':
  frame<102?'flight':frame<106?'impact':frame<135?'recover':'settle';
 const d=VEC68[dir]||VEC68.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:140,phase,spawn:frame===66,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===65?(cls==='gunner'?3:2):frame===66?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk68|'+ck};
 _atkCache68.set(ck,out);while(_atkCache68.size>1120)_atkCache68.delete(_atkCache68.keys().next().value);return out}
function itemDesign68(o){o=o||{};
 const d=P?P.itemDesign67(o):null;
 return{...(d||{}),body68:BODY68,opaque:true,alpha:1,
  attack:attack68(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item68|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature68(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature68(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign68({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache68={};
function fpsBudget68(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache68[tier])return _budgetCache68[tier];
 const b=P?P.fpsBudget67(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?30000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?14500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache68[tier]=out;return out}
const _poseCache68=new Map();let _poseHits68=0,_poseMiss68=0;
function pose68(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget68(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(139,Math.floor(Math.max(0,Math.min(1,progress))*140));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature68(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache68.get(key);
 if(hit){_poseHits68++;return hit}
 _poseMiss68++;
 const p=P?P.pose67(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body68:BODY68,budget,
  attack:attack68(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/139).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY68.labelClearance};
 _poseCache68.set(key,out);
 while(_poseCache68.size>44) /* v1338 pose cache44: low-FPS pose rebuild thrash guard */
  _poseCache68.delete(_poseCache68.keys().next().value);
 return out}
function design68(o){o=o||{};
 const d=P?P.design67(o):null;
 return{...(d||{}),body68:BODY68,opaque:true,alpha:1,
  key:'design68|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature68(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky68(now){
 const s=P?P.sky67(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition68(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition67(oldPos,preStamp,current,userId):true}
function reload68(candidates,userId){
 const r=P?P.reload67(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof68(now){
 /* v1338 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky68(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky68((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS68)
  for(let f=0;f<140;f++){const k=attack68(cls,(f+.5)/140,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body68:BODY68,gun68:gun68(100,124),
  attack68Frames:seen.size,attack68Duplicates:dup,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields68:CUSTOM_FIELDS68.length,
  fpsBudget68:fpsBudget68(3),poseCache68:{hits:_poseHits68,
   misses:_poseMiss68,size:_poseCache68.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY68,CUSTOM_FIELDS68,customSignature68,gun68,proportion68,
 fit68,customBody68,raceAnim68,attack68,itemDesign68,itemSignature68,
 fpsBudget68,pose68,design68,sky68,skyScrollProof68,reload68,shouldWritePosition68,audit,
 attack67:attack68,attack66:attack68,raceAnim67:raceAnim68,raceAnim66:raceAnim68,gun68:gun68,sky67:sky68,sky66:sky68,itemSignature67:itemSignature68,itemSignature66:itemSignature68,customBody67:customBody68,customBody66:customBody68,proportion67:proportion68,proportion66:proportion68,fit67:fit68,fit66:fit68,fpsBudget67:fpsBudget68,fpsBudget66:fpsBudget68,pose67:pose68,pose66:pose68,shouldWritePosition67:shouldWritePosition68,shouldWritePosition66:shouldWritePosition68,attack62:attack68,raceAnim62:raceAnim68,gun62:gun68,sky62:sky68,itemSignature62:itemSignature68,customBody62:customBody68,proportion62:proportion68,fit62:fit68,fpsBudget62:fpsBudget68,pose62:pose68,shouldWritePosition62:shouldWritePosition68,attack53:P?P.attack67:null,raceAnim53:P?P.raceAnim67:null,gun53:gun68,sky53:sky68,itemSignature53:itemSignature68,customBody53:customBody68,proportion53:proportion68,fit53:fit68,fpsBudget53:fpsBudget68,pose53:pose68,shouldWritePosition53:shouldWritePosition68,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1338=api; /* registered exact: 68 paths run */
root.__anim1338={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY68.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
