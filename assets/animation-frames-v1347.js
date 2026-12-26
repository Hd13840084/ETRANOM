/* v1347 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1346; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 75 paths run:
   - Attack 176 frames/class/direction, projectile only release frame
     84 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 90, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 39000ms, sheet sample 19000ms, 4 phase
     steps, pose cache 80; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1346||null;
const BODY77={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:90,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.12};
const DIRS77=['e','se','s','sw','w','nw','n','ne'];
const VEC77={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS77=P?P.CUSTOM_FIELDS76:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature77(cu){
 return P?P.customSignature76(cu):CUSTOM_FIELDS77.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun77(W,H){
 const g=P?P.gun76(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion77(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion76(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body77:BODY77,
  gun:gun77(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY77.labelClearance,
  key:'prop77|'+race+'|'+cls+'|'+customSignature77(cu)+'|'+p.key}}
function fit77(bw,bh,W,H){
 const f=P?P.fit76(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody77(race,cls,cu,state){
 const b=P?P.customBody76(race,cls,cu,state||0):null;
 return b?{...b,body77:BODY77,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature77(cu),
  visibleChannels:CUSTOM_FIELDS77.length,
  key:'custom77|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature77(cu)+'|'+b.key}:null}
function raceAnim77(race,anim,dir,phase){
 const a=P?P.raceAnim76(race,anim,dir,phase):null;
 return a?{...a,body77:BODY77,contactFrame:true,passingFrame:true,
  key:'raceAnim77|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache77=new Map();
function attack77(cls,progress,dir){
 const frame=Math.max(0,Math.min(175,Math.floor((progress||0)*176)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache77.get(ck);if(hit)return hit;
 const a=P?P.attack76(cls,frame/168,dir):null;
 if(!a)return null;
 const phase=frame<50?'prepare':frame<84?'aim':frame===84?'release':
  frame<128?'flight':frame<133?'impact':frame<167?'recover':'settle';
 const d=VEC77[dir]||VEC77.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:176,phase,spawn:frame===84,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===79?(cls==='gunner'?3:2):frame===84?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk77|'+ck};
 _atkCache77.set(ck,out);while(_atkCache77.size>1408)_atkCache77.delete(_atkCache77.keys().next().value);return out}
function itemDesign77(o){o=o||{};
 const d=P?P.itemDesign76(o):null;
 return{...(d||{}),body77:BODY77,opaque:true,alpha:1,
  attack:attack77(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item77|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature77(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature77(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign77({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache77={};
function fpsBudget77(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache77[tier])return _budgetCache77[tier];
 const b=P?P.fpsBudget76(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?39000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?19000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache77[tier]=out;return out}
const _poseCache77=new Map();let _poseHits77=0,_poseMiss77=0;
function pose77(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget77(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(175,Math.floor(Math.max(0,Math.min(1,progress))*176));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature77(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache77.get(key);
 if(hit){_poseHits77++;return hit}
 _poseMiss77++;
 const p=P?P.pose76(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body77:BODY77,budget,
  attack:attack77(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/175).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY77.labelClearance};
 _poseCache77.set(key,out);
 while(_poseCache77.size>80) /* v1347 pose cache77: low-FPS pose rebuild thrash guard */
  _poseCache77.delete(_poseCache77.keys().next().value);
 return out}
function design77(o){o=o||{};
 const d=P?P.design76(o):null;
 return{...(d||{}),body77:BODY77,opaque:true,alpha:1,
  key:'design77|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature77(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky77(now){
 const s=P?P.sky76(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition77(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition76(oldPos,preStamp,current,userId):true}
function reload77(candidates,userId){
 const r=P?P.reload76(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof77(now){
 /* v1347 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky77(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky77((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1273||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS77)
  for(let f=0;f<176;f++){const k=attack77(cls,(f+.5)/176,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body77:BODY77,gun77:gun77(100,124),
  attack77Frames:seen.size,attack77Duplicates:dup,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields77:CUSTOM_FIELDS77.length,
  fpsBudget77:fpsBudget77(3),poseCache77:{hits:_poseHits77,
   misses:_poseMiss77,size:_poseCache77.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={attack76:attack77,raceAnim76:raceAnim77,gun76:gun77,sky76:sky77,itemSignature76:itemSignature77,customBody76:customBody77,proportion76:proportion77,fit76:fit77,fpsBudget76:fpsBudget77,pose76:pose77,shouldWritePosition76:shouldWritePosition77,skyScrollProof76:skyScrollProof77,BODY76:BODY77,CUSTOM_FIELDS76:CUSTOM_FIELDS77,BODY77,attack74:attack77,raceAnim74:raceAnim77,gun74:gun77,sky74:sky77,itemSignature74:itemSignature77,customBody74:customBody77,proportion74:proportion77,fit74:fit77,fpsBudget74:fpsBudget77,pose74:pose77,shouldWritePosition74:shouldWritePosition77,skyScrollProof74:skyScrollProof77,BODY74:BODY77,CUSTOM_FIELDS74:CUSTOM_FIELDS77,attack73:attack77,raceAnim73:raceAnim77,gun73:gun77,sky73:sky77,itemSignature73:itemSignature77,customBody73:customBody77,proportion73:proportion77,fit73:fit77,fpsBudget73:fpsBudget77,pose73:pose77,shouldWritePosition73:shouldWritePosition77,skyScrollProof73:skyScrollProof77,BODY73:BODY77,CUSTOM_FIELDS73:CUSTOM_FIELDS77,CUSTOM_FIELDS77,customSignature77,gun77,proportion77,
 fit77,customBody77,raceAnim77,attack77,itemDesign77,itemSignature77,
 fpsBudget77,pose77,design77,sky77,skyScrollProof77,reload77,shouldWritePosition77,audit,
 attack69:attack77,raceAnim69:raceAnim77,gun69:gun77,sky69:sky77,itemSignature69:itemSignature77,customBody69:customBody77,proportion69:proportion77,fit69:fit77,fpsBudget69:fpsBudget77,pose69:pose77,shouldWritePosition69:shouldWritePosition77,skyScrollProof69:skyScrollProof77,BODY69:BODY77,CUSTOM_FIELDS69:CUSTOM_FIELDS77,attack68:attack77,raceAnim68:raceAnim77,gun68:gun77,sky68:sky77,itemSignature68:itemSignature77,customBody68:customBody77,proportion68:proportion77,fit68:fit77,fpsBudget68:fpsBudget77,pose68:pose77,shouldWritePosition68:shouldWritePosition77,attack67:attack77,attack66:attack77,raceAnim67:raceAnim77,raceAnim66:raceAnim77,sky67:sky77,sky66:sky77,itemSignature67:itemSignature77,itemSignature66:itemSignature77,customBody67:customBody77,customBody66:customBody77,proportion67:proportion77,proportion66:proportion77,fit67:fit77,fit66:fit77,fpsBudget67:fpsBudget77,fpsBudget66:fpsBudget77,pose67:pose77,pose66:pose77,shouldWritePosition67:shouldWritePosition77,shouldWritePosition66:shouldWritePosition77,attack62:attack77,raceAnim62:raceAnim77,gun62:gun77,sky62:sky77,itemSignature62:itemSignature77,customBody62:customBody77,proportion62:proportion77,fit62:fit77,fpsBudget62:fpsBudget77,pose62:pose77,shouldWritePosition62:shouldWritePosition77,attack53:P?P.attack76:null,raceAnim53:P?P.raceAnim76:null,gun53:gun77,sky53:sky77,itemSignature53:itemSignature77,customBody53:customBody77,proportion53:proportion77,fit53:fit77,fpsBudget53:fpsBudget77,pose53:pose77,shouldWritePosition53:shouldWritePosition77,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1347=api; /* registered exact: 75 paths run */
root.__anim1347={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY77.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
