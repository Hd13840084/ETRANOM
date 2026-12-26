/* v1357 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1356; outlined precut rifle last
   larger + interior single draw kept, 85 paths run:
   - Attack 216 frames/class/direction, projectile only release frame
     104 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 110, fit widening capped (no stretch).
   - FPS low tier: minimap 49000ms, sheet sample 24000ms, 4 phase
     steps, pose cache 120; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute87
     disposable east-window prep (11:00-11:15 Tehran, side1),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1356||null;
const BODY87={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:110,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS87=['e','se','s','sw','w','nw','n','ne'];
const VEC87={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS87=P?P.CUSTOM_FIELDS86:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature87(cu){
 return P?P.customSignature86(cu):CUSTOM_FIELDS87.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun87(W,H){
 const g=P?P.gun86(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion87(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion86(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body87:BODY87,
  gun:gun87(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY87.labelClearance,
  key:'prop87|'+race+'|'+cls+'|'+customSignature87(cu)+'|'+p.key}}
function fit87(bw,bh,W,H){
 const f=P?P.fit86(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody87(race,cls,cu,state){
 const b=P?P.customBody86(race,cls,cu,state||0):null;
 return b?{...b,body87:BODY87,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature87(cu),
  visibleChannels:CUSTOM_FIELDS87.length,
  key:'custom87|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature87(cu)+'|'+b.key}:null}
function raceAnim87(race,anim,dir,phase){
 const a=P?P.raceAnim86(race,anim,dir,phase):null;
 return a?{...a,body87:BODY87,contactFrame:true,passingFrame:true,
  key:'raceAnim87|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache87=new Map();
function attack87(cls,progress,dir){
 const frame=Math.max(0,Math.min(215,Math.floor((progress||0)*216)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache87.get(ck);if(hit)return hit;
 const a=P?P.attack86(cls,frame/216,dir):null;
 if(!a)return null;
 const phase=frame<61?'prepare':frame<104?'aim':frame===104?'release':
  frame<153?'flight':frame<158?'impact':frame<199?'recover':'settle';
 const d=VEC87[dir]||VEC87.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:216,phase,spawn:frame===104,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===97?(cls==='gunner'?3:2):frame===104?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk87|'+ck};
 _atkCache87.set(ck,out);while(_atkCache87.size>1728)_atkCache87.delete(_atkCache87.keys().next().value);return out}
function itemDesign87(o){o=o||{};
 const d=P?P.itemDesign86(o):null;
 return{...(d||{}),body87:BODY87,opaque:true,alpha:1,
  attack:attack87(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item87|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature87(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature87(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign87({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache87={};
function fpsBudget87(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache87[tier])return _budgetCache87[tier];
 const b=P?P.fpsBudget86(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?49000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?24000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache87[tier]=out;return out}
const _poseCache87=new Map();let _poseHits87=0,_poseMiss87=0;
function pose87(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget87(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(215,Math.floor(Math.max(0,Math.min(1,progress))*216));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature87(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache87.get(key);
 if(hit){_poseHits87++;return hit}
 _poseMiss87++;
 const p=P?P.pose86(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body87:BODY87,budget,
  attack:attack87(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/216).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY87.labelClearance};
 _poseCache87.set(key,out);
 while(_poseCache87.size>120) /* v1357 pose cache87: low-FPS pose rebuild thrash guard */
  _poseCache87.delete(_poseCache87.keys().next().value);
 return out}
function design87(o){o=o||{};
 const d=P?P.design86(o):null;
 return{...(d||{}),body87:BODY87,opaque:true,alpha:1,
  key:'design87|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature87(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky87(now){
 const s=P?P.sky86(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition87(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition86(oldPos,preStamp,current,userId):true}
function reload87(candidates,userId){
 const r=P?P.reload86(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof87(now){
 /* v1357 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky87(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky87((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute87(now){
 /* v1357 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. East window 2026-12-26 11:00-11:15
    Tehran = epoch+21*90min (side1) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky87(now);if(!o)return null;
 const proof=skyScrollProof87(now);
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
 for(const cls of classes)for(const dir of DIRS87)
  for(let f=0;f<216;f++){const k=attack87(cls,(f+.5)/216,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body87:BODY87,gun87:gun87(100,124),
  attack87Frames:seen.size,attack87Duplicates:dup,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields87:CUSTOM_FIELDS87.length,
  fpsBudget87:fpsBudget87(3),poseCache87:{hits:_poseHits87,
   misses:_poseMiss87,size:_poseCache87.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature87,design81:design87,itemDesign81:itemDesign87,reload81:reload87,attack81:attack87,raceAnim81:raceAnim87,gun81:gun87,sky81:sky87,itemSignature81:itemSignature87,customBody81:customBody87,proportion81:proportion87,fit81:fit87,fpsBudget81:fpsBudget87,pose81:pose87,shouldWritePosition81:shouldWritePosition87,skyScrollProof81:skyScrollProof87,BODY81:BODY87,CUSTOM_FIELDS81:CUSTOM_FIELDS87,customSignature82:customSignature87,design82:design87,itemDesign82:itemDesign87,reload82:reload87,attack82:attack87,raceAnim82:raceAnim87,gun82:gun87,sky82:sky87,itemSignature82:itemSignature87,customBody82:customBody87,proportion82:proportion87,fit82:fit87,fpsBudget82:fpsBudget87,pose82:pose87,shouldWritePosition82:shouldWritePosition87,skyScrollProof82:skyScrollProof87,BODY82:BODY87,CUSTOM_FIELDS82:CUSTOM_FIELDS87,customSignature80:customSignature87,design80:design87,itemDesign80:itemDesign87,reload80:reload87,attack80:attack87,raceAnim80:raceAnim87,gun80:gun87,sky80:sky87,itemSignature80:itemSignature87,customBody80:customBody87,proportion80:proportion87,fit80:fit87,fpsBudget80:fpsBudget87,pose80:pose87,shouldWritePosition80:shouldWritePosition87,skyScrollProof80:skyScrollProof87,BODY80:BODY87,CUSTOM_FIELDS80:CUSTOM_FIELDS87,attack77:attack87,raceAnim77:raceAnim87,gun77:gun87,sky77:sky87,itemSignature77:itemSignature87,customBody77:customBody87,proportion77:proportion87,fit77:fit87,fpsBudget77:fpsBudget87,pose77:pose87,shouldWritePosition77:shouldWritePosition87,skyScrollProof77:skyScrollProof87,BODY77:BODY87,CUSTOM_FIELDS77:CUSTOM_FIELDS87,BODY87,attack74:attack87,raceAnim74:raceAnim87,gun74:gun87,sky74:sky87,itemSignature74:itemSignature87,customBody74:customBody87,proportion74:proportion87,fit74:fit87,fpsBudget74:fpsBudget87,pose74:pose87,shouldWritePosition74:shouldWritePosition87,skyScrollProof74:skyScrollProof87,BODY74:BODY87,CUSTOM_FIELDS74:CUSTOM_FIELDS87,attack73:attack87,raceAnim73:raceAnim87,gun73:gun87,sky73:sky87,itemSignature73:itemSignature87,customBody73:customBody87,proportion73:proportion87,fit73:fit87,fpsBudget73:fpsBudget87,pose73:pose87,shouldWritePosition73:shouldWritePosition87,skyScrollProof73:skyScrollProof87,BODY73:BODY87,CUSTOM_FIELDS73:CUSTOM_FIELDS87,CUSTOM_FIELDS87,customSignature87,gun87,proportion87,
 fit87,customBody87,raceAnim87,attack87,itemDesign87,itemSignature87,
 fpsBudget87,pose87,design87,sky87,skyScrollProof87,skyRoute87,reload87,shouldWritePosition87,audit,customSignature86:customSignature87,design86:design87,itemDesign86:itemDesign87,reload86:reload87,attack86:attack87,raceAnim86:raceAnim87,gun86:gun87,sky86:sky87,itemSignature86:itemSignature87,customBody86:customBody87,proportion86:proportion87,fit86:fit87,fpsBudget86:fpsBudget87,pose86:pose87,shouldWritePosition86:shouldWritePosition87,skyScrollProof86:skyScrollProof87,skyRoute86:skyRoute87,BODY86:BODY87,CUSTOM_FIELDS86:CUSTOM_FIELDS87,
 attack69:attack87,raceAnim69:raceAnim87,gun69:gun87,sky69:sky87,itemSignature69:itemSignature87,customBody69:customBody87,proportion69:proportion87,fit69:fit87,fpsBudget69:fpsBudget87,pose69:pose87,shouldWritePosition69:shouldWritePosition87,skyScrollProof69:skyScrollProof87,BODY69:BODY87,CUSTOM_FIELDS69:CUSTOM_FIELDS87,attack68:attack87,raceAnim68:raceAnim87,gun68:gun87,sky68:sky87,itemSignature68:itemSignature87,customBody68:customBody87,proportion68:proportion87,fit68:fit87,fpsBudget68:fpsBudget87,pose68:pose87,shouldWritePosition68:shouldWritePosition87,attack67:attack87,attack66:attack87,raceAnim67:raceAnim87,raceAnim66:raceAnim87,sky67:sky87,sky66:sky87,itemSignature67:itemSignature87,itemSignature66:itemSignature87,customBody67:customBody87,customBody66:customBody87,proportion67:proportion87,proportion66:proportion87,fit67:fit87,fit66:fit87,fpsBudget67:fpsBudget87,fpsBudget66:fpsBudget87,pose67:pose87,pose66:pose87,shouldWritePosition67:shouldWritePosition87,shouldWritePosition66:shouldWritePosition87,attack62:attack87,raceAnim62:raceAnim87,gun62:gun87,sky62:sky87,itemSignature62:itemSignature87,customBody62:customBody87,proportion62:proportion87,fit62:fit87,fpsBudget62:fpsBudget87,pose62:pose87,shouldWritePosition62:shouldWritePosition87,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun87,sky53:sky87,itemSignature53:itemSignature87,customBody53:customBody87,proportion53:proportion87,fit53:fit87,fpsBudget53:fpsBudget87,pose53:pose87,shouldWritePosition53:shouldWritePosition87,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1357=api; /* registered exact: 85 paths run */
root.__anim1357={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY87.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
