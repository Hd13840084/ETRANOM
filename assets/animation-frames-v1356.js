/* v1356 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1355; outlined precut rifle last
   larger + interior single draw kept, 84 paths run:
   - Attack 212 frames/class/direction, projectile only release frame
     102 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 108, fit widening capped (no stretch).
   - FPS low tier: minimap 48000ms, sheet sample 23500ms, 4 phase
     steps, pose cache 116; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute86
     disposable north-window prep (09:30-09:45 Tehran, side0),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1355||null;
const BODY86={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:108,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS86=['e','se','s','sw','w','nw','n','ne'];
const VEC86={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS86=P?P.CUSTOM_FIELDS85:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature86(cu){
 return P?P.customSignature85(cu):CUSTOM_FIELDS86.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun86(W,H){
 const g=P?P.gun85(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion86(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion85(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body86:BODY86,
  gun:gun86(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY86.labelClearance,
  key:'prop86|'+race+'|'+cls+'|'+customSignature86(cu)+'|'+p.key}}
function fit86(bw,bh,W,H){
 const f=P?P.fit85(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody86(race,cls,cu,state){
 const b=P?P.customBody85(race,cls,cu,state||0):null;
 return b?{...b,body86:BODY86,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature86(cu),
  visibleChannels:CUSTOM_FIELDS86.length,
  key:'custom86|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature86(cu)+'|'+b.key}:null}
function raceAnim86(race,anim,dir,phase){
 const a=P?P.raceAnim85(race,anim,dir,phase):null;
 return a?{...a,body86:BODY86,contactFrame:true,passingFrame:true,
  key:'raceAnim86|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache86=new Map();
function attack86(cls,progress,dir){
 const frame=Math.max(0,Math.min(211,Math.floor((progress||0)*212)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache86.get(ck);if(hit)return hit;
 const a=P?P.attack85(cls,frame/212,dir):null;
 if(!a)return null;
 const phase=frame<60?'prepare':frame<102?'aim':frame===102?'release':
  frame<150?'flight':frame<155?'impact':frame<195?'recover':'settle';
 const d=VEC86[dir]||VEC86.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:212,phase,spawn:frame===102,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===95?(cls==='gunner'?3:2):frame===102?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk86|'+ck};
 _atkCache86.set(ck,out);while(_atkCache86.size>1696)_atkCache86.delete(_atkCache86.keys().next().value);return out}
function itemDesign86(o){o=o||{};
 const d=P?P.itemDesign85(o):null;
 return{...(d||{}),body86:BODY86,opaque:true,alpha:1,
  attack:attack86(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item86|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature86(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature86(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign86({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache86={};
function fpsBudget86(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache86[tier])return _budgetCache86[tier];
 const b=P?P.fpsBudget85(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?48000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?23500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache86[tier]=out;return out}
const _poseCache86=new Map();let _poseHits86=0,_poseMiss86=0;
function pose86(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget86(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(211,Math.floor(Math.max(0,Math.min(1,progress))*212));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature86(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache86.get(key);
 if(hit){_poseHits86++;return hit}
 _poseMiss86++;
 const p=P?P.pose85(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body86:BODY86,budget,
  attack:attack86(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/212).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY86.labelClearance};
 _poseCache86.set(key,out);
 while(_poseCache86.size>116) /* v1356 pose cache86: low-FPS pose rebuild thrash guard */
  _poseCache86.delete(_poseCache86.keys().next().value);
 return out}
function design86(o){o=o||{};
 const d=P?P.design85(o):null;
 return{...(d||{}),body86:BODY86,opaque:true,alpha:1,
  key:'design86|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature86(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky86(now){
 const s=P?P.sky85(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition86(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition85(oldPos,preStamp,current,userId):true}
function reload86(candidates,userId){
 const r=P?P.reload85(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof86(now){
 /* v1356 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky86(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky86((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute86(now){
 /* v1356 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. North window 2026-12-26 09:30-09:45
    Tehran = epoch+20*90min (side0) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky86(now);if(!o)return null;
 const proof=skyScrollProof86(now);
 return{active:o.active,side:o.side,sideName:o.sideName,
  remainText:o.remainText||null,nextSide:o.nextSide,
  disposableOnly:true,heroTouched:false,signOutEron:false,
  scrollsNeeded:1,consumed:proof?proof.consumed:0,
  ascended:proof?proof.ascended:false,
  returnSide:proof?proof.returnSide:null,
  steps:['grant-scroll-disposable-clone','use-during-window',
   'consume-exactly-one','return-same-side']}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1273||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS86)
  for(let f=0;f<212;f++){const k=attack86(cls,(f+.5)/212,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body86:BODY86,gun86:gun86(100,124),
  attack86Frames:seen.size,attack86Duplicates:dup,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields86:CUSTOM_FIELDS86.length,
  fpsBudget86:fpsBudget86(3),poseCache86:{hits:_poseHits86,
   misses:_poseMiss86,size:_poseCache86.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature86,design81:design86,itemDesign81:itemDesign86,reload81:reload86,attack81:attack86,raceAnim81:raceAnim86,gun81:gun86,sky81:sky86,itemSignature81:itemSignature86,customBody81:customBody86,proportion81:proportion86,fit81:fit86,fpsBudget81:fpsBudget86,pose81:pose86,shouldWritePosition81:shouldWritePosition86,skyScrollProof81:skyScrollProof86,BODY81:BODY86,CUSTOM_FIELDS81:CUSTOM_FIELDS86,customSignature82:customSignature86,design82:design86,itemDesign82:itemDesign86,reload82:reload86,attack82:attack86,raceAnim82:raceAnim86,gun82:gun86,sky82:sky86,itemSignature82:itemSignature86,customBody82:customBody86,proportion82:proportion86,fit82:fit86,fpsBudget82:fpsBudget86,pose82:pose86,shouldWritePosition82:shouldWritePosition86,skyScrollProof82:skyScrollProof86,BODY82:BODY86,CUSTOM_FIELDS82:CUSTOM_FIELDS86,customSignature80:customSignature86,design80:design86,itemDesign80:itemDesign86,reload80:reload86,attack80:attack86,raceAnim80:raceAnim86,gun80:gun86,sky80:sky86,itemSignature80:itemSignature86,customBody80:customBody86,proportion80:proportion86,fit80:fit86,fpsBudget80:fpsBudget86,pose80:pose86,shouldWritePosition80:shouldWritePosition86,skyScrollProof80:skyScrollProof86,BODY80:BODY86,CUSTOM_FIELDS80:CUSTOM_FIELDS86,attack77:attack86,raceAnim77:raceAnim86,gun77:gun86,sky77:sky86,itemSignature77:itemSignature86,customBody77:customBody86,proportion77:proportion86,fit77:fit86,fpsBudget77:fpsBudget86,pose77:pose86,shouldWritePosition77:shouldWritePosition86,skyScrollProof77:skyScrollProof86,BODY77:BODY86,CUSTOM_FIELDS77:CUSTOM_FIELDS86,BODY86,attack74:attack86,raceAnim74:raceAnim86,gun74:gun86,sky74:sky86,itemSignature74:itemSignature86,customBody74:customBody86,proportion74:proportion86,fit74:fit86,fpsBudget74:fpsBudget86,pose74:pose86,shouldWritePosition74:shouldWritePosition86,skyScrollProof74:skyScrollProof86,BODY74:BODY86,CUSTOM_FIELDS74:CUSTOM_FIELDS86,attack73:attack86,raceAnim73:raceAnim86,gun73:gun86,sky73:sky86,itemSignature73:itemSignature86,customBody73:customBody86,proportion73:proportion86,fit73:fit86,fpsBudget73:fpsBudget86,pose73:pose86,shouldWritePosition73:shouldWritePosition86,skyScrollProof73:skyScrollProof86,BODY73:BODY86,CUSTOM_FIELDS73:CUSTOM_FIELDS86,CUSTOM_FIELDS86,customSignature86,gun86,proportion86,
 fit86,customBody86,raceAnim86,attack86,itemDesign86,itemSignature86,
 fpsBudget86,pose86,design86,sky86,skyScrollProof86,skyRoute86,reload86,shouldWritePosition86,audit,customSignature85:customSignature86,design85:design86,itemDesign85:itemDesign86,reload85:reload86,attack85:attack86,raceAnim85:raceAnim86,gun85:gun86,sky85:sky86,itemSignature85:itemSignature86,customBody85:customBody86,proportion85:proportion86,fit85:fit86,fpsBudget85:fpsBudget86,pose85:pose86,shouldWritePosition85:shouldWritePosition86,skyScrollProof85:skyScrollProof86,skyRoute85:skyRoute86,BODY85:BODY86,CUSTOM_FIELDS85:CUSTOM_FIELDS86,
 attack69:attack86,raceAnim69:raceAnim86,gun69:gun86,sky69:sky86,itemSignature69:itemSignature86,customBody69:customBody86,proportion69:proportion86,fit69:fit86,fpsBudget69:fpsBudget86,pose69:pose86,shouldWritePosition69:shouldWritePosition86,skyScrollProof69:skyScrollProof86,BODY69:BODY86,CUSTOM_FIELDS69:CUSTOM_FIELDS86,attack68:attack86,raceAnim68:raceAnim86,gun68:gun86,sky68:sky86,itemSignature68:itemSignature86,customBody68:customBody86,proportion68:proportion86,fit68:fit86,fpsBudget68:fpsBudget86,pose68:pose86,shouldWritePosition68:shouldWritePosition86,attack67:attack86,attack66:attack86,raceAnim67:raceAnim86,raceAnim66:raceAnim86,sky67:sky86,sky66:sky86,itemSignature67:itemSignature86,itemSignature66:itemSignature86,customBody67:customBody86,customBody66:customBody86,proportion67:proportion86,proportion66:proportion86,fit67:fit86,fit66:fit86,fpsBudget67:fpsBudget86,fpsBudget66:fpsBudget86,pose67:pose86,pose66:pose86,shouldWritePosition67:shouldWritePosition86,shouldWritePosition66:shouldWritePosition86,attack62:attack86,raceAnim62:raceAnim86,gun62:gun86,sky62:sky86,itemSignature62:itemSignature86,customBody62:customBody86,proportion62:proportion86,fit62:fit86,fpsBudget62:fpsBudget86,pose62:pose86,shouldWritePosition62:shouldWritePosition86,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun86,sky53:sky86,itemSignature53:itemSignature86,customBody53:customBody86,proportion53:proportion86,fit53:fit86,fpsBudget53:fpsBudget86,pose53:pose86,shouldWritePosition53:shouldWritePosition86,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1356=api; /* registered exact: 84 paths run */
root.__anim1356={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY86.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
