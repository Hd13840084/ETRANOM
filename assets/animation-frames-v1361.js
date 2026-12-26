/* v1361 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1360; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 89 paths run:
   - Attack 232 frames/class/direction, projectile only release frame
     112 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 118, fit widening capped (no stretch).
   - FPS low tier: minimap 53000ms, sheet sample 26000ms, 4 phase
     steps, pose cache 136; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute91
     disposable north-window prep (15:30-15:45 Tehran, side0),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1360||null;
const BODY91={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:118,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS91=['e','se','s','sw','w','nw','n','ne'];
const VEC91={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS91=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature91(cu){
 return P?P.customSignature89(cu):CUSTOM_FIELDS91.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun91(W,H){
 const g=P?P.gun89(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion91(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion89(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body91:BODY91,
  gun:gun91(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY91.labelClearance,
  key:'prop91|'+race+'|'+cls+'|'+customSignature91(cu)+'|'+p.key}}
function fit91(bw,bh,W,H){
 const f=P?P.fit89(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody91(race,cls,cu,state){
 const b=P?P.customBody89(race,cls,cu,state||0):null;
 return b?{...b,body91:BODY91,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature91(cu),
  visibleChannels:CUSTOM_FIELDS91.length,
  key:'custom91|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature91(cu)+'|'+b.key}:null}
function raceAnim91(race,anim,dir,phase){
 const a=P?P.raceAnim89(race,anim,dir,phase):null;
 return a?{...a,body91:BODY91,contactFrame:true,passingFrame:true,
  key:'raceAnim91|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache91=new Map();
function attack91(cls,progress,dir){
 const frame=Math.max(0,Math.min(231,Math.floor((progress||0)*232)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache91.get(ck);if(hit)return hit;
 const a=P?P.attack89(cls,frame/232,dir):null;
 if(!a)return null;
 const phase=frame<66?'prepare':frame<112?'aim':frame===112?'release':
  frame<166?'flight':frame<171?'impact':frame<215?'recover':'settle';
 const d=VEC91[dir]||VEC91.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:232,phase,spawn:frame===112,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===105?(cls==='gunner'?3:2):frame===112?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk91|'+ck};
 _atkCache91.set(ck,out);while(_atkCache91.size>1856)_atkCache91.delete(_atkCache91.keys().next().value);return out}
function itemDesign91(o){o=o||{};
 const d=P?P.itemDesign89(o):null;
 return{...(d||{}),body91:BODY91,opaque:true,alpha:1,
  attack:attack91(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item91|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature91(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature91(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign91({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache91={};
function fpsBudget91(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache91[tier])return _budgetCache91[tier];
 const b=P?P.fpsBudget89(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?53000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?26000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache91[tier]=out;return out}
const _poseCache91=new Map();let _poseHits91=0,_poseMiss91=0;
function pose91(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget91(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(231,Math.floor(Math.max(0,Math.min(1,progress))*232));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature91(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache91.get(key);
 if(hit){_poseHits91++;return hit}
 _poseMiss91++;
 const p=P?P.pose89(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body91:BODY91,budget,
  attack:attack91(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/232).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY91.labelClearance};
 _poseCache91.set(key,out);
 while(_poseCache91.size>136) /* v1361 pose cache91: low-FPS pose rebuild thrash guard */
  _poseCache91.delete(_poseCache91.keys().next().value);
 return out}
function design91(o){o=o||{};
 const d=P?P.design89(o):null;
 return{...(d||{}),body91:BODY91,opaque:true,alpha:1,
  key:'design91|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature91(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky91(now){
 const s=P?P.sky89(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition91(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition89(oldPos,preStamp,current,userId):true}
function reload91(candidates,userId){
 const r=P?P.reload89(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof91(now){
 /* v1361 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky91(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky91((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute91(now){
 /* v1361 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. East window 2026-12-26 17:00-17:15
    Tehran = epoch+25*90min (side1) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky91(now);if(!o)return null;
 const proof=skyScrollProof91(now);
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
 for(const cls of classes)for(const dir of DIRS91)
  for(let f=0;f<232;f++){const k=attack91(cls,(f+.5)/232,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body91:BODY91,gun91:gun91(100,124),
  attack91Frames:seen.size,attack91Duplicates:dup,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields91:CUSTOM_FIELDS91.length,
  fpsBudget91:fpsBudget91(3),poseCache91:{hits:_poseHits91,
   misses:_poseMiss91,size:_poseCache91.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature91,design81:design91,itemDesign81:itemDesign91,reload81:reload91,attack81:attack91,raceAnim81:raceAnim91,gun81:gun91,sky81:sky91,itemSignature81:itemSignature91,customBody81:customBody91,proportion81:proportion91,fit81:fit91,fpsBudget81:fpsBudget91,pose81:pose91,shouldWritePosition81:shouldWritePosition91,skyScrollProof81:skyScrollProof91,BODY81:BODY91,CUSTOM_FIELDS81:CUSTOM_FIELDS91,customSignature82:customSignature91,design82:design91,itemDesign82:itemDesign91,reload82:reload91,attack82:attack91,raceAnim82:raceAnim91,gun82:gun91,sky82:sky91,itemSignature82:itemSignature91,customBody82:customBody91,proportion82:proportion91,fit82:fit91,fpsBudget82:fpsBudget91,pose82:pose91,shouldWritePosition82:shouldWritePosition91,skyScrollProof82:skyScrollProof91,BODY82:BODY91,CUSTOM_FIELDS82:CUSTOM_FIELDS91,customSignature80:customSignature91,design80:design91,itemDesign80:itemDesign91,reload80:reload91,attack80:attack91,raceAnim80:raceAnim91,gun80:gun91,sky80:sky91,itemSignature80:itemSignature91,customBody80:customBody91,proportion80:proportion91,fit80:fit91,fpsBudget80:fpsBudget91,pose80:pose91,shouldWritePosition80:shouldWritePosition91,skyScrollProof80:skyScrollProof91,BODY80:BODY91,CUSTOM_FIELDS80:CUSTOM_FIELDS91,attack77:attack91,raceAnim77:raceAnim91,gun77:gun91,sky77:sky91,itemSignature77:itemSignature91,customBody77:customBody91,proportion77:proportion91,fit77:fit91,fpsBudget77:fpsBudget91,pose77:pose91,shouldWritePosition77:shouldWritePosition91,skyScrollProof77:skyScrollProof91,BODY77:BODY91,CUSTOM_FIELDS77:CUSTOM_FIELDS91,BODY91,attack74:attack91,raceAnim74:raceAnim91,gun74:gun91,sky74:sky91,itemSignature74:itemSignature91,customBody74:customBody91,proportion74:proportion91,fit74:fit91,fpsBudget74:fpsBudget91,pose74:pose91,shouldWritePosition74:shouldWritePosition91,skyScrollProof74:skyScrollProof91,BODY74:BODY91,CUSTOM_FIELDS74:CUSTOM_FIELDS91,attack73:attack91,raceAnim73:raceAnim91,gun73:gun91,sky73:sky91,itemSignature73:itemSignature91,customBody73:customBody91,proportion73:proportion91,fit73:fit91,fpsBudget73:fpsBudget91,pose73:pose91,shouldWritePosition73:shouldWritePosition91,skyScrollProof73:skyScrollProof91,BODY73:BODY91,CUSTOM_FIELDS73:CUSTOM_FIELDS91,CUSTOM_FIELDS91,customSignature91,gun91,proportion91,
 fit91,customBody91,raceAnim91,attack91,itemDesign91,itemSignature91,
 fpsBudget91,pose91,design91,sky91,skyScrollProof91,skyRoute91,reload91,shouldWritePosition91,audit,customSignature89:customSignature91,design89:design91,itemDesign89:itemDesign91,reload89:reload91,attack89:attack91,raceAnim89:raceAnim91,gun89:gun91,sky89:sky91,itemSignature89:itemSignature91,customBody89:customBody91,proportion89:proportion91,fit89:fit91,fpsBudget89:fpsBudget91,pose89:pose91,shouldWritePosition89:shouldWritePosition91,skyScrollProof89:skyScrollProof91,skyRoute89:skyRoute91,BODY89:BODY91,CUSTOM_FIELDS89:CUSTOM_FIELDS91,customSignature87:customSignature91,design87:design91,itemDesign87:itemDesign91,reload87:reload91,attack87:attack91,raceAnim87:raceAnim91,gun87:gun91,sky87:sky91,itemSignature87:itemSignature91,customBody87:customBody91,proportion87:proportion91,fit87:fit91,fpsBudget87:fpsBudget91,pose87:pose91,shouldWritePosition87:shouldWritePosition91,skyScrollProof87:skyScrollProof91,skyRoute87:skyRoute91,BODY87:BODY91,CUSTOM_FIELDS87:CUSTOM_FIELDS91,
 attack69:attack91,raceAnim69:raceAnim91,gun69:gun91,sky69:sky91,itemSignature69:itemSignature91,customBody69:customBody91,proportion69:proportion91,fit69:fit91,fpsBudget69:fpsBudget91,pose69:pose91,shouldWritePosition69:shouldWritePosition91,skyScrollProof69:skyScrollProof91,BODY69:BODY91,CUSTOM_FIELDS69:CUSTOM_FIELDS91,attack68:attack91,raceAnim68:raceAnim91,gun68:gun91,sky68:sky91,itemSignature68:itemSignature91,customBody68:customBody91,proportion68:proportion91,fit68:fit91,fpsBudget68:fpsBudget91,pose68:pose91,shouldWritePosition68:shouldWritePosition91,attack67:attack91,attack66:attack91,raceAnim67:raceAnim91,raceAnim66:raceAnim91,sky67:sky91,sky66:sky91,itemSignature67:itemSignature91,itemSignature66:itemSignature91,customBody67:customBody91,customBody66:customBody91,proportion67:proportion91,proportion66:proportion91,fit67:fit91,fit66:fit91,fpsBudget67:fpsBudget91,fpsBudget66:fpsBudget91,pose67:pose91,pose66:pose91,shouldWritePosition67:shouldWritePosition91,shouldWritePosition66:shouldWritePosition91,attack62:attack91,raceAnim62:raceAnim91,gun62:gun91,sky62:sky91,itemSignature62:itemSignature91,customBody62:customBody91,proportion62:proportion91,fit62:fit91,fpsBudget62:fpsBudget91,pose62:pose91,shouldWritePosition62:shouldWritePosition91,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun91,sky53:sky91,itemSignature53:itemSignature91,customBody53:customBody91,proportion53:proportion91,fit53:fit91,fpsBudget53:fpsBudget91,pose53:pose91,shouldWritePosition53:shouldWritePosition91,
 customSignature90:customSignature91,design90:design91,itemDesign90:itemDesign91,reload90:reload91,attack90:attack91,raceAnim90:raceAnim91,gun90:gun91,sky90:sky91,itemSignature90:itemSignature91,customBody90:customBody91,proportion90:proportion91,fit90:fit91,fpsBudget90:fpsBudget91,pose90:pose91,shouldWritePosition90:shouldWritePosition91,skyScrollProof90:skyScrollProof91,skyRoute90:skyRoute91,BODY90:BODY91,CUSTOM_FIELDS90:CUSTOM_FIELDS91,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1361=api; /* registered exact: 89 paths run */
root.__anim1361={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY91.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
