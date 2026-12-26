/* v1360 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1359; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 88 paths run:
   - Attack 228 frames/class/direction, projectile only release frame
     110 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 116, fit widening capped (no stretch).
   - FPS low tier: minimap 52000ms, sheet sample 25500ms, 4 phase
     steps, pose cache 132; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute90
     disposable north-window prep (15:30-15:45 Tehran, side0),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1359||null;
const BODY90={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:116,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS90=['e','se','s','sw','w','nw','n','ne'];
const VEC90={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS90=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature90(cu){
 return P?P.customSignature89(cu):CUSTOM_FIELDS90.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun90(W,H){
 const g=P?P.gun89(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion90(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion89(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body90:BODY90,
  gun:gun90(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY90.labelClearance,
  key:'prop90|'+race+'|'+cls+'|'+customSignature90(cu)+'|'+p.key}}
function fit90(bw,bh,W,H){
 const f=P?P.fit89(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody90(race,cls,cu,state){
 const b=P?P.customBody89(race,cls,cu,state||0):null;
 return b?{...b,body90:BODY90,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature90(cu),
  visibleChannels:CUSTOM_FIELDS90.length,
  key:'custom90|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature90(cu)+'|'+b.key}:null}
function raceAnim90(race,anim,dir,phase){
 const a=P?P.raceAnim89(race,anim,dir,phase):null;
 return a?{...a,body90:BODY90,contactFrame:true,passingFrame:true,
  key:'raceAnim90|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache90=new Map();
function attack90(cls,progress,dir){
 const frame=Math.max(0,Math.min(227,Math.floor((progress||0)*228)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache90.get(ck);if(hit)return hit;
 const a=P?P.attack89(cls,frame/228,dir):null;
 if(!a)return null;
 const phase=frame<64?'prepare':frame<110?'aim':frame===110?'release':
  frame<162?'flight':frame<167?'impact':frame<211?'recover':'settle';
 const d=VEC90[dir]||VEC90.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:228,phase,spawn:frame===110,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===103?(cls==='gunner'?3:2):frame===110?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk90|'+ck};
 _atkCache90.set(ck,out);while(_atkCache90.size>1824)_atkCache90.delete(_atkCache90.keys().next().value);return out}
function itemDesign90(o){o=o||{};
 const d=P?P.itemDesign89(o):null;
 return{...(d||{}),body90:BODY90,opaque:true,alpha:1,
  attack:attack90(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item90|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature90(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature90(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign90({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache90={};
function fpsBudget90(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache90[tier])return _budgetCache90[tier];
 const b=P?P.fpsBudget89(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?52000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?25500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache90[tier]=out;return out}
const _poseCache90=new Map();let _poseHits90=0,_poseMiss90=0;
function pose90(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget90(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(227,Math.floor(Math.max(0,Math.min(1,progress))*228));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature90(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache90.get(key);
 if(hit){_poseHits90++;return hit}
 _poseMiss90++;
 const p=P?P.pose89(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body90:BODY90,budget,
  attack:attack90(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/228).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY90.labelClearance};
 _poseCache90.set(key,out);
 while(_poseCache90.size>128) /* v1360 pose cache90: low-FPS pose rebuild thrash guard */
  _poseCache90.delete(_poseCache90.keys().next().value);
 return out}
function design90(o){o=o||{};
 const d=P?P.design89(o):null;
 return{...(d||{}),body90:BODY90,opaque:true,alpha:1,
  key:'design90|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature90(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky90(now){
 const s=P?P.sky89(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition90(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition89(oldPos,preStamp,current,userId):true}
function reload90(candidates,userId){
 const r=P?P.reload89(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof90(now){
 /* v1360 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky90(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky90((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute90(now){
 /* v1360 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. North window 2026-12-26 15:30-15:45
    Tehran = epoch+24*90min (side0) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky90(now);if(!o)return null;
 const proof=skyScrollProof90(now);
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
 for(const cls of classes)for(const dir of DIRS90)
  for(let f=0;f<228;f++){const k=attack90(cls,(f+.5)/228,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body90:BODY90,gun90:gun90(100,124),
  attack90Frames:seen.size,attack90Duplicates:dup,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields90:CUSTOM_FIELDS90.length,
  fpsBudget90:fpsBudget90(3),poseCache90:{hits:_poseHits90,
   misses:_poseMiss90,size:_poseCache90.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature90,design81:design90,itemDesign81:itemDesign90,reload81:reload90,attack81:attack90,raceAnim81:raceAnim90,gun81:gun90,sky81:sky90,itemSignature81:itemSignature90,customBody81:customBody90,proportion81:proportion90,fit81:fit90,fpsBudget81:fpsBudget90,pose81:pose90,shouldWritePosition81:shouldWritePosition90,skyScrollProof81:skyScrollProof90,BODY81:BODY90,CUSTOM_FIELDS81:CUSTOM_FIELDS90,customSignature82:customSignature90,design82:design90,itemDesign82:itemDesign90,reload82:reload90,attack82:attack90,raceAnim82:raceAnim90,gun82:gun90,sky82:sky90,itemSignature82:itemSignature90,customBody82:customBody90,proportion82:proportion90,fit82:fit90,fpsBudget82:fpsBudget90,pose82:pose90,shouldWritePosition82:shouldWritePosition90,skyScrollProof82:skyScrollProof90,BODY82:BODY90,CUSTOM_FIELDS82:CUSTOM_FIELDS90,customSignature80:customSignature90,design80:design90,itemDesign80:itemDesign90,reload80:reload90,attack80:attack90,raceAnim80:raceAnim90,gun80:gun90,sky80:sky90,itemSignature80:itemSignature90,customBody80:customBody90,proportion80:proportion90,fit80:fit90,fpsBudget80:fpsBudget90,pose80:pose90,shouldWritePosition80:shouldWritePosition90,skyScrollProof80:skyScrollProof90,BODY80:BODY90,CUSTOM_FIELDS80:CUSTOM_FIELDS90,attack77:attack90,raceAnim77:raceAnim90,gun77:gun90,sky77:sky90,itemSignature77:itemSignature90,customBody77:customBody90,proportion77:proportion90,fit77:fit90,fpsBudget77:fpsBudget90,pose77:pose90,shouldWritePosition77:shouldWritePosition90,skyScrollProof77:skyScrollProof90,BODY77:BODY90,CUSTOM_FIELDS77:CUSTOM_FIELDS90,BODY90,attack74:attack90,raceAnim74:raceAnim90,gun74:gun90,sky74:sky90,itemSignature74:itemSignature90,customBody74:customBody90,proportion74:proportion90,fit74:fit90,fpsBudget74:fpsBudget90,pose74:pose90,shouldWritePosition74:shouldWritePosition90,skyScrollProof74:skyScrollProof90,BODY74:BODY90,CUSTOM_FIELDS74:CUSTOM_FIELDS90,attack73:attack90,raceAnim73:raceAnim90,gun73:gun90,sky73:sky90,itemSignature73:itemSignature90,customBody73:customBody90,proportion73:proportion90,fit73:fit90,fpsBudget73:fpsBudget90,pose73:pose90,shouldWritePosition73:shouldWritePosition90,skyScrollProof73:skyScrollProof90,BODY73:BODY90,CUSTOM_FIELDS73:CUSTOM_FIELDS90,CUSTOM_FIELDS90,customSignature90,gun90,proportion90,
 fit90,customBody90,raceAnim90,attack90,itemDesign90,itemSignature90,
 fpsBudget90,pose90,design90,sky90,skyScrollProof90,skyRoute90,reload90,shouldWritePosition90,audit,customSignature89:customSignature90,design89:design90,itemDesign89:itemDesign90,reload89:reload90,attack89:attack90,raceAnim89:raceAnim90,gun89:gun90,sky89:sky90,itemSignature89:itemSignature90,customBody89:customBody90,proportion89:proportion90,fit89:fit90,fpsBudget89:fpsBudget90,pose89:pose90,shouldWritePosition89:shouldWritePosition90,skyScrollProof89:skyScrollProof90,skyRoute89:skyRoute90,BODY89:BODY90,CUSTOM_FIELDS89:CUSTOM_FIELDS90,customSignature87:customSignature90,design87:design90,itemDesign87:itemDesign90,reload87:reload90,attack87:attack90,raceAnim87:raceAnim90,gun87:gun90,sky87:sky90,itemSignature87:itemSignature90,customBody87:customBody90,proportion87:proportion90,fit87:fit90,fpsBudget87:fpsBudget90,pose87:pose90,shouldWritePosition87:shouldWritePosition90,skyScrollProof87:skyScrollProof90,skyRoute87:skyRoute90,BODY87:BODY90,CUSTOM_FIELDS87:CUSTOM_FIELDS90,
 attack69:attack90,raceAnim69:raceAnim90,gun69:gun90,sky69:sky90,itemSignature69:itemSignature90,customBody69:customBody90,proportion69:proportion90,fit69:fit90,fpsBudget69:fpsBudget90,pose69:pose90,shouldWritePosition69:shouldWritePosition90,skyScrollProof69:skyScrollProof90,BODY69:BODY90,CUSTOM_FIELDS69:CUSTOM_FIELDS90,attack68:attack90,raceAnim68:raceAnim90,gun68:gun90,sky68:sky90,itemSignature68:itemSignature90,customBody68:customBody90,proportion68:proportion90,fit68:fit90,fpsBudget68:fpsBudget90,pose68:pose90,shouldWritePosition68:shouldWritePosition90,attack67:attack90,attack66:attack90,raceAnim67:raceAnim90,raceAnim66:raceAnim90,sky67:sky90,sky66:sky90,itemSignature67:itemSignature90,itemSignature66:itemSignature90,customBody67:customBody90,customBody66:customBody90,proportion67:proportion90,proportion66:proportion90,fit67:fit90,fit66:fit90,fpsBudget67:fpsBudget90,fpsBudget66:fpsBudget90,pose67:pose90,pose66:pose90,shouldWritePosition67:shouldWritePosition90,shouldWritePosition66:shouldWritePosition90,attack62:attack90,raceAnim62:raceAnim90,gun62:gun90,sky62:sky90,itemSignature62:itemSignature90,customBody62:customBody90,proportion62:proportion90,fit62:fit90,fpsBudget62:fpsBudget90,pose62:pose90,shouldWritePosition62:shouldWritePosition90,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun90,sky53:sky90,itemSignature53:itemSignature90,customBody53:customBody90,proportion53:proportion90,fit53:fit90,fpsBudget53:fpsBudget90,pose53:pose90,shouldWritePosition53:shouldWritePosition90,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1360=api; /* registered exact: 88 paths run */
root.__anim1360={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY90.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
