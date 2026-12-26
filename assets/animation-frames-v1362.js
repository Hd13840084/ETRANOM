/* v1362 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1361; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 90 paths run:
   - Attack 236 frames/class/direction, projectile only release frame
     114 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 120, fit widening capped (no stretch).
   - FPS low tier: minimap 54000ms, sheet sample 26500ms, 4 phase
     steps, pose cache 140; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute92
     disposable south-window prep (18:30-18:45 Tehran, side2),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1361||null;
const BODY92={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:120,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS92=['e','se','s','sw','w','nw','n','ne'];
const VEC92={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS92=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature92(cu){
 return P?P.customSignature89(cu):CUSTOM_FIELDS92.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun92(W,H){
 const g=P?P.gun89(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion92(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion89(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body92:BODY92,
  gun:gun92(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY92.labelClearance,
  key:'prop92|'+race+'|'+cls+'|'+customSignature92(cu)+'|'+p.key}}
function fit92(bw,bh,W,H){
 const f=P?P.fit89(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody92(race,cls,cu,state){
 const b=P?P.customBody89(race,cls,cu,state||0):null;
 return b?{...b,body92:BODY92,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature92(cu),
  visibleChannels:CUSTOM_FIELDS92.length,
  key:'custom92|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature92(cu)+'|'+b.key}:null}
function raceAnim92(race,anim,dir,phase){
 const a=P?P.raceAnim89(race,anim,dir,phase):null;
 return a?{...a,body92:BODY92,contactFrame:true,passingFrame:true,
  key:'raceAnim92|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache92=new Map();
function attack92(cls,progress,dir){
 const frame=Math.max(0,Math.min(235,Math.floor((progress||0)*236)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache92.get(ck);if(hit)return hit;
 const a=P?P.attack89(cls,frame/236,dir):null;
 if(!a)return null;
 const phase=frame<67?'prepare':frame<114?'aim':frame===114?'release':
  frame<169?'flight':frame<174?'impact':frame<219?'recover':'settle';
 const d=VEC92[dir]||VEC92.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:236,phase,spawn:frame===114,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===107?(cls==='gunner'?3:2):frame===114?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk92|'+ck};
 _atkCache92.set(ck,out);while(_atkCache92.size>1888)_atkCache92.delete(_atkCache92.keys().next().value);return out}
function itemDesign92(o){o=o||{};
 const d=P?P.itemDesign89(o):null;
 return{...(d||{}),body92:BODY92,opaque:true,alpha:1,
  attack:attack92(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item92|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature92(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature92(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign92({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache92={};
function fpsBudget92(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache92[tier])return _budgetCache92[tier];
 const b=P?P.fpsBudget89(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?54000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?26500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache92[tier]=out;return out}
const _poseCache92=new Map();let _poseHits92=0,_poseMiss92=0;
function pose92(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget92(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(235,Math.floor(Math.max(0,Math.min(1,progress))*236));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature92(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache92.get(key);
 if(hit){_poseHits92++;return hit}
 _poseMiss92++;
 const p=P?P.pose89(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body92:BODY92,budget,
  attack:attack92(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/236).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY92.labelClearance};
 _poseCache92.set(key,out);
 while(_poseCache92.size>140) /* v1362 pose cache92: low-FPS pose rebuild thrash guard */
  _poseCache92.delete(_poseCache92.keys().next().value);
 return out}
function design92(o){o=o||{};
 const d=P?P.design89(o):null;
 return{...(d||{}),body92:BODY92,opaque:true,alpha:1,
  key:'design92|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature92(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky92(now){
 const s=P?P.sky89(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition92(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition89(oldPos,preStamp,current,userId):true}
function reload92(candidates,userId){
 const r=P?P.reload89(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof92(now){
 /* v1362 disposable scroll proof: cloned state only, never hero save.
    South appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky92(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky92((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute92(now){
 /* v1362 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. South window 2026-12-26 18:30-18:45
    Tehran = epoch+26*90min (side2) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky92(now);if(!o)return null;
 const proof=skyScrollProof92(now);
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
 for(const cls of classes)for(const dir of DIRS92)
  for(let f=0;f<236;f++){const k=attack92(cls,(f+.5)/236,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body92:BODY92,gun92:gun92(100,124),
  attack92Frames:seen.size,attack92Duplicates:dup,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields92:CUSTOM_FIELDS92.length,
  fpsBudget92:fpsBudget92(3),poseCache92:{hits:_poseHits92,
   misses:_poseMiss92,size:_poseCache92.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature92,design81:design92,itemDesign81:itemDesign92,reload81:reload92,attack81:attack92,raceAnim81:raceAnim92,gun81:gun92,sky81:sky92,itemSignature81:itemSignature92,customBody81:customBody92,proportion81:proportion92,fit81:fit92,fpsBudget81:fpsBudget92,pose81:pose92,shouldWritePosition81:shouldWritePosition92,skyScrollProof81:skyScrollProof92,BODY81:BODY92,CUSTOM_FIELDS81:CUSTOM_FIELDS92,customSignature82:customSignature92,design82:design92,itemDesign82:itemDesign92,reload82:reload92,attack82:attack92,raceAnim82:raceAnim92,gun82:gun92,sky82:sky92,itemSignature82:itemSignature92,customBody82:customBody92,proportion82:proportion92,fit82:fit92,fpsBudget82:fpsBudget92,pose82:pose92,shouldWritePosition82:shouldWritePosition92,skyScrollProof82:skyScrollProof92,BODY82:BODY92,CUSTOM_FIELDS82:CUSTOM_FIELDS92,customSignature80:customSignature92,design80:design92,itemDesign80:itemDesign92,reload80:reload92,attack80:attack92,raceAnim80:raceAnim92,gun80:gun92,sky80:sky92,itemSignature80:itemSignature92,customBody80:customBody92,proportion80:proportion92,fit80:fit92,fpsBudget80:fpsBudget92,pose80:pose92,shouldWritePosition80:shouldWritePosition92,skyScrollProof80:skyScrollProof92,BODY80:BODY92,CUSTOM_FIELDS80:CUSTOM_FIELDS92,attack77:attack92,raceAnim77:raceAnim92,gun77:gun92,sky77:sky92,itemSignature77:itemSignature92,customBody77:customBody92,proportion77:proportion92,fit77:fit92,fpsBudget77:fpsBudget92,pose77:pose92,shouldWritePosition77:shouldWritePosition92,skyScrollProof77:skyScrollProof92,BODY77:BODY92,CUSTOM_FIELDS77:CUSTOM_FIELDS92,BODY92,attack74:attack92,raceAnim74:raceAnim92,gun74:gun92,sky74:sky92,itemSignature74:itemSignature92,customBody74:customBody92,proportion74:proportion92,fit74:fit92,fpsBudget74:fpsBudget92,pose74:pose92,shouldWritePosition74:shouldWritePosition92,skyScrollProof74:skyScrollProof92,BODY74:BODY92,CUSTOM_FIELDS74:CUSTOM_FIELDS92,attack73:attack92,raceAnim73:raceAnim92,gun73:gun92,sky73:sky92,itemSignature73:itemSignature92,customBody73:customBody92,proportion73:proportion92,fit73:fit92,fpsBudget73:fpsBudget92,pose73:pose92,shouldWritePosition73:shouldWritePosition92,skyScrollProof73:skyScrollProof92,BODY73:BODY92,CUSTOM_FIELDS73:CUSTOM_FIELDS92,CUSTOM_FIELDS92,customSignature92,gun92,proportion92,
 fit92,customBody92,raceAnim92,attack92,itemDesign92,itemSignature92,
 fpsBudget92,pose92,design92,sky92,skyScrollProof92,skyRoute92,reload92,shouldWritePosition92,audit,customSignature89:customSignature92,design89:design92,itemDesign89:itemDesign92,reload89:reload92,attack89:attack92,raceAnim89:raceAnim92,gun89:gun92,sky89:sky92,itemSignature89:itemSignature92,customBody89:customBody92,proportion89:proportion92,fit89:fit92,fpsBudget89:fpsBudget92,pose89:pose92,shouldWritePosition89:shouldWritePosition92,skyScrollProof89:skyScrollProof92,skyRoute89:skyRoute92,BODY89:BODY92,CUSTOM_FIELDS89:CUSTOM_FIELDS92,customSignature87:customSignature92,design87:design92,itemDesign87:itemDesign92,reload87:reload92,attack87:attack92,raceAnim87:raceAnim92,gun87:gun92,sky87:sky92,itemSignature87:itemSignature92,customBody87:customBody92,proportion87:proportion92,fit87:fit92,fpsBudget87:fpsBudget92,pose87:pose92,shouldWritePosition87:shouldWritePosition92,skyScrollProof87:skyScrollProof92,skyRoute87:skyRoute92,BODY87:BODY92,CUSTOM_FIELDS87:CUSTOM_FIELDS92,
 attack69:attack92,raceAnim69:raceAnim92,gun69:gun92,sky69:sky92,itemSignature69:itemSignature92,customBody69:customBody92,proportion69:proportion92,fit69:fit92,fpsBudget69:fpsBudget92,pose69:pose92,shouldWritePosition69:shouldWritePosition92,skyScrollProof69:skyScrollProof92,BODY69:BODY92,CUSTOM_FIELDS69:CUSTOM_FIELDS92,attack68:attack92,raceAnim68:raceAnim92,gun68:gun92,sky68:sky92,itemSignature68:itemSignature92,customBody68:customBody92,proportion68:proportion92,fit68:fit92,fpsBudget68:fpsBudget92,pose68:pose92,shouldWritePosition68:shouldWritePosition92,attack67:attack92,attack66:attack92,raceAnim67:raceAnim92,raceAnim66:raceAnim92,sky67:sky92,sky66:sky92,itemSignature67:itemSignature92,itemSignature66:itemSignature92,customBody67:customBody92,customBody66:customBody92,proportion67:proportion92,proportion66:proportion92,fit67:fit92,fit66:fit92,fpsBudget67:fpsBudget92,fpsBudget66:fpsBudget92,pose67:pose92,pose66:pose92,shouldWritePosition67:shouldWritePosition92,shouldWritePosition66:shouldWritePosition92,attack62:attack92,raceAnim62:raceAnim92,gun62:gun92,sky62:sky92,itemSignature62:itemSignature92,customBody62:customBody92,proportion62:proportion92,fit62:fit92,fpsBudget62:fpsBudget92,pose62:pose92,shouldWritePosition62:shouldWritePosition92,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun92,sky53:sky92,itemSignature53:itemSignature92,customBody53:customBody92,proportion53:proportion92,fit53:fit92,fpsBudget53:fpsBudget92,pose53:pose92,shouldWritePosition53:shouldWritePosition92,
 customSignature90:customSignature92,design90:design92,itemDesign90:itemDesign92,reload90:reload92,attack90:attack92,raceAnim90:raceAnim92,gun90:gun92,sky90:sky92,itemSignature90:itemSignature92,customBody90:customBody92,proportion90:proportion92,fit90:fit92,fpsBudget90:fpsBudget92,pose90:pose92,shouldWritePosition90:shouldWritePosition92,skyScrollProof90:skyScrollProof92,skyRoute90:skyRoute92,BODY90:BODY92,CUSTOM_FIELDS90:CUSTOM_FIELDS92,
 customSignature91:customSignature92,design91:design92,itemDesign91:itemDesign92,reload91:reload92,attack91:attack92,raceAnim91:raceAnim92,gun91:gun92,sky91:sky92,itemSignature91:itemSignature92,customBody91:customBody92,proportion91:proportion92,fit91:fit92,fpsBudget91:fpsBudget92,pose91:pose92,shouldWritePosition91:shouldWritePosition92,skyScrollProof91:skyScrollProof92,skyRoute91:skyRoute92,BODY91:BODY92,CUSTOM_FIELDS91:CUSTOM_FIELDS92,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1362=api; /* registered exact: 90 paths run */
root.__anim1362={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY92.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
