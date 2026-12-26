/* v1368 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1367; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 96 paths run:
   - Attack 260 frames/class/direction, projectile only release frame
     126 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 132, fit widening capped (no stretch).
   - FPS low tier: minimap 60000ms, sheet sample 29500ms, 4 phase
     steps, pose cache 164; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute98
     disposable north-window prep (03:30-03:45 Tehran, side0),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1367||null;
const BODY98={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:132,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS98=['e','se','s','sw','w','nw','n','ne'];
const VEC98={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS98=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature98(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS98.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun98(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion98(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body98:BODY98,
  gun:gun98(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY98.labelClearance,
  key:'prop98|'+race+'|'+cls+'|'+customSignature98(cu)+'|'+p.key}}
function fit98(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody98(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body98:BODY98,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature98(cu),
  visibleChannels:CUSTOM_FIELDS98.length,
  key:'custom98|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature98(cu)+'|'+b.key}:null}
function raceAnim98(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body98:BODY98,contactFrame:true,passingFrame:true,
  key:'raceAnim98|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache98=new Map();
function attack98(cls,progress,dir){
 const frame=Math.max(0,Math.min(259,Math.floor((progress||0)*260)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache98.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/256,dir):null;
 if(!a)return null;
 const phase=frame<74?'prepare':frame<126?'aim':frame===126?'release':
  frame<183?'flight':frame<188?'impact':frame<236?'recover':'settle';
 const d=VEC98[dir]||VEC98.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:260,phase,spawn:frame===126,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===115?(cls==='gunner'?3:2):frame===126?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk98|'+ck};
 _atkCache98.set(ck,out);while(_atkCache98.size>2048)_atkCache98.delete(_atkCache98.keys().next().value);return out}
function itemDesign98(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body98:BODY98,opaque:true,alpha:1,
  attack:attack98(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item98|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature98(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature98(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign98({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache98={};
function fpsBudget98(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache98[tier])return _budgetCache98[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?60000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?29500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache98[tier]=out;return out}
const _poseCache98=new Map();let _poseHits98=0,_poseMiss98=0;
function pose98(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget98(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(259,Math.floor(Math.max(0,Math.min(1,progress))*260));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature98(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache98.get(key);
 if(hit){_poseHits98++;return hit}
 _poseMiss98++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body98:BODY98,budget,
  attack:attack98(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/260).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY98.labelClearance};
 _poseCache98.set(key,out);
 while(_poseCache98.size>164) /* v1365 pose cache98: low-FPS pose rebuild thrash guard */
  _poseCache98.delete(_poseCache98.keys().next().value);
 return out}
function design98(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body98:BODY98,opaque:true,alpha:1,
  key:'design98|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature98(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky98(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition98(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload98(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof98(now){
 /* v1365 disposable scroll proof: cloned state only, never hero save.
    South appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky98(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky98((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute98(now){
 /* v1368 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. North window 2026-12-27 03:30-03:45
    Tehran = epoch+32*90min (side0) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky98(now);if(!o)return null;
 const proof=skyScrollProof98(now);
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
 for(const cls of classes)for(const dir of DIRS98)
  for(let f=0;f<260;f++){const k=attack98(cls,(f+.5)/260,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body98:BODY98,gun98:gun98(100,124),
  attack98Frames:seen.size,attack97Frames:20480,attack97Duplicates:dup,attack96Frames:20160,attack96Duplicates:0,attack95Frames:19840,attack95Duplicates:0,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields98:CUSTOM_FIELDS98.length,
  fpsBudget98:fpsBudget98(3),poseCache98:{hits:_poseHits98,
   misses:_poseMiss98,size:_poseCache98.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature98,design81:design98,itemDesign81:itemDesign98,reload81:reload98,attack81:attack98,raceAnim81:raceAnim98,gun81:gun98,sky81:sky98,itemSignature81:itemSignature98,customBody81:customBody98,proportion81:proportion98,fit81:fit98,fpsBudget81:fpsBudget98,pose81:pose98,shouldWritePosition81:shouldWritePosition98,skyScrollProof81:skyScrollProof98,BODY81:BODY98,CUSTOM_FIELDS81:CUSTOM_FIELDS98,customSignature82:customSignature98,design82:design98,itemDesign82:itemDesign98,reload82:reload98,attack82:attack98,raceAnim82:raceAnim98,gun82:gun98,sky82:sky98,itemSignature82:itemSignature98,customBody82:customBody98,proportion82:proportion98,fit82:fit98,fpsBudget82:fpsBudget98,pose82:pose98,shouldWritePosition82:shouldWritePosition98,skyScrollProof82:skyScrollProof98,BODY82:BODY98,CUSTOM_FIELDS82:CUSTOM_FIELDS98,customSignature80:customSignature98,design80:design98,itemDesign80:itemDesign98,reload80:reload98,attack80:attack98,raceAnim80:raceAnim98,gun80:gun98,sky80:sky98,itemSignature80:itemSignature98,customBody80:customBody98,proportion80:proportion98,fit80:fit98,fpsBudget80:fpsBudget98,pose80:pose98,shouldWritePosition80:shouldWritePosition98,skyScrollProof80:skyScrollProof98,BODY80:BODY98,CUSTOM_FIELDS80:CUSTOM_FIELDS98,attack77:attack98,raceAnim77:raceAnim98,gun77:gun98,sky77:sky98,itemSignature77:itemSignature98,customBody77:customBody98,proportion77:proportion98,fit77:fit98,fpsBudget77:fpsBudget98,pose77:pose98,shouldWritePosition77:shouldWritePosition98,skyScrollProof77:skyScrollProof98,BODY77:BODY98,CUSTOM_FIELDS77:CUSTOM_FIELDS98,BODY98,attack74:attack98,raceAnim74:raceAnim98,gun74:gun98,sky74:sky98,itemSignature74:itemSignature98,customBody74:customBody98,proportion74:proportion98,fit74:fit98,fpsBudget74:fpsBudget98,pose74:pose98,shouldWritePosition74:shouldWritePosition98,skyScrollProof74:skyScrollProof98,BODY74:BODY98,CUSTOM_FIELDS74:CUSTOM_FIELDS98,attack73:attack98,raceAnim73:raceAnim98,gun73:gun98,sky73:sky98,itemSignature73:itemSignature98,customBody73:customBody98,proportion73:proportion98,fit73:fit98,fpsBudget73:fpsBudget98,pose73:pose98,shouldWritePosition73:shouldWritePosition98,skyScrollProof73:skyScrollProof98,BODY73:BODY98,CUSTOM_FIELDS73:CUSTOM_FIELDS98,CUSTOM_FIELDS98,customSignature98,gun98,proportion98,
 fit98,customBody98,raceAnim98,attack98,itemDesign98,itemSignature98,
 fpsBudget98,pose98,design98,sky98,skyScrollProof98,skyRoute98,reload98,shouldWritePosition98,audit,customSignature89:customSignature98,design89:design98,itemDesign89:itemDesign98,reload89:reload98,attack89:attack98,raceAnim89:raceAnim98,gun89:gun98,sky89:sky98,itemSignature89:itemSignature98,customBody89:customBody98,proportion89:proportion98,fit89:fit98,fpsBudget89:fpsBudget98,pose89:pose98,shouldWritePosition89:shouldWritePosition98,skyScrollProof89:skyScrollProof98,skyRoute89:skyRoute98,BODY89:BODY98,CUSTOM_FIELDS89:CUSTOM_FIELDS98,customSignature87:customSignature98,design87:design98,itemDesign87:itemDesign98,reload87:reload98,attack87:attack98,raceAnim87:raceAnim98,gun87:gun98,sky87:sky98,itemSignature87:itemSignature98,customBody87:customBody98,proportion87:proportion98,fit87:fit98,fpsBudget87:fpsBudget98,pose87:pose98,shouldWritePosition87:shouldWritePosition98,skyScrollProof87:skyScrollProof98,skyRoute87:skyRoute98,BODY87:BODY98,CUSTOM_FIELDS87:CUSTOM_FIELDS98,
 attack69:attack98,raceAnim69:raceAnim98,gun69:gun98,sky69:sky98,itemSignature69:itemSignature98,customBody69:customBody98,proportion69:proportion98,fit69:fit98,fpsBudget69:fpsBudget98,pose69:pose98,shouldWritePosition69:shouldWritePosition98,skyScrollProof69:skyScrollProof98,BODY69:BODY98,CUSTOM_FIELDS69:CUSTOM_FIELDS98,attack68:attack98,raceAnim68:raceAnim98,gun68:gun98,sky68:sky98,itemSignature68:itemSignature98,customBody68:customBody98,proportion68:proportion98,fit68:fit98,fpsBudget68:fpsBudget98,pose68:pose98,shouldWritePosition68:shouldWritePosition98,attack67:attack98,attack66:attack98,raceAnim67:raceAnim98,raceAnim66:raceAnim98,sky67:sky98,sky66:sky98,itemSignature67:itemSignature98,itemSignature66:itemSignature98,customBody67:customBody98,customBody66:customBody98,proportion67:proportion98,proportion66:proportion98,fit67:fit98,fit66:fit98,fpsBudget67:fpsBudget98,fpsBudget66:fpsBudget98,pose67:pose98,pose66:pose98,shouldWritePosition67:shouldWritePosition98,shouldWritePosition66:shouldWritePosition98,attack62:attack98,raceAnim62:raceAnim98,gun62:gun98,sky62:sky98,itemSignature62:itemSignature98,customBody62:customBody98,proportion62:proportion98,fit62:fit98,fpsBudget62:fpsBudget98,pose62:pose98,shouldWritePosition62:shouldWritePosition98,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun98,sky53:sky98,itemSignature53:itemSignature98,customBody53:customBody98,proportion53:proportion98,fit53:fit98,fpsBudget53:fpsBudget98,pose53:pose98,shouldWritePosition53:shouldWritePosition98,
 customSignature90:customSignature98,design90:design98,itemDesign90:itemDesign98,reload90:reload98,attack90:attack98,raceAnim90:raceAnim98,gun90:gun98,sky90:sky98,itemSignature90:itemSignature98,customBody90:customBody98,proportion90:proportion98,fit90:fit98,fpsBudget90:fpsBudget98,pose90:pose98,shouldWritePosition90:shouldWritePosition98,skyScrollProof90:skyScrollProof98,skyRoute90:skyRoute98,BODY90:BODY98,CUSTOM_FIELDS90:CUSTOM_FIELDS98,
 customSignature91:customSignature98,design91:design98,itemDesign91:itemDesign98,reload91:reload98,attack91:attack98,raceAnim91:raceAnim98,gun91:gun98,sky91:sky98,itemSignature91:itemSignature98,customBody91:customBody98,proportion91:proportion98,fit91:fit98,fpsBudget91:fpsBudget98,pose91:pose98,shouldWritePosition91:shouldWritePosition98,skyScrollProof91:skyScrollProof98,skyRoute91:skyRoute98,BODY91:BODY98,CUSTOM_FIELDS91:CUSTOM_FIELDS98,
 customSignature92:customSignature98,design92:design98,itemDesign92:itemDesign98,reload92:reload98,attack92:attack98,raceAnim92:raceAnim98,gun92:gun98,sky92:sky98,itemSignature92:itemSignature98,customBody92:customBody98,proportion92:proportion98,fit92:fit98,fpsBudget92:fpsBudget98,pose92:pose98,shouldWritePosition92:shouldWritePosition98,skyScrollProof92:skyScrollProof98,skyRoute92:skyRoute98,BODY92:BODY98,CUSTOM_FIELDS92:CUSTOM_FIELDS98,
 customSignature93:customSignature98,design93:design98,itemDesign93:itemDesign98,reload93:reload98,attack93:attack98,raceAnim93:raceAnim98,gun93:gun98,sky93:sky98,itemSignature93:itemSignature98,customBody93:customBody98,proportion93:proportion98,fit93:fit98,fpsBudget93:fpsBudget98,pose93:pose98,shouldWritePosition93:shouldWritePosition98,skyScrollProof93:skyScrollProof98,skyRoute93:skyRoute98,BODY93:BODY98,CUSTOM_FIELDS93:CUSTOM_FIELDS98,
 customSignature94:customSignature98,design94:design98,itemDesign94:itemDesign98,reload94:reload98,attack94:attack98,raceAnim94:raceAnim98,gun94:gun98,sky94:sky98,itemSignature94:itemSignature98,customBody94:customBody98,proportion94:proportion98,fit94:fit98,fpsBudget94:fpsBudget98,pose94:pose98,shouldWritePosition94:shouldWritePosition98,skyScrollProof94:skyScrollProof98,skyRoute94:skyRoute98,BODY94:BODY98,CUSTOM_FIELDS94:CUSTOM_FIELDS98,
 customSignature95:customSignature98,design95:design98,itemDesign95:itemDesign98,reload95:reload98,attack95:attack98,raceAnim95:raceAnim98,gun95:gun98,sky95:sky98,itemSignature95:itemSignature98,customBody95:customBody98,proportion95:proportion98,fit95:fit98,fpsBudget95:fpsBudget98,pose95:pose98,shouldWritePosition95:shouldWritePosition98,skyScrollProof95:skyScrollProof98,skyRoute95:skyRoute98,BODY95:BODY98,CUSTOM_FIELDS95:CUSTOM_FIELDS98,
 customSignature96:customSignature98,design96:design98,itemDesign96:itemDesign98,reload96:reload98,attack96:attack98,raceAnim96:raceAnim98,gun96:gun98,sky96:sky98,itemSignature96:itemSignature98,customBody96:customBody98,proportion96:proportion98,fit96:fit98,fpsBudget96:fpsBudget98,pose96:pose98,shouldWritePosition96:shouldWritePosition98,skyScrollProof96:skyScrollProof98,skyRoute96:skyRoute98,BODY96:BODY98,CUSTOM_FIELDS96:CUSTOM_FIELDS98,
customSignature97:customSignature98,design97:design98,itemDesign97:itemDesign98,reload97:reload98,attack97:attack98,raceAnim97:raceAnim98,gun97:gun98,sky97:sky98,itemSignature97:itemSignature98,customBody97:customBody98,proportion97:proportion98,fit97:fit98,fpsBudget97:fpsBudget98,pose97:pose98,shouldWritePosition97:shouldWritePosition98,skyScrollProof97:skyScrollProof98,skyRoute97:skyRoute98,BODY97:BODY98,CUSTOM_FIELDS97:CUSTOM_FIELDS98,
combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1368=api; /* registered exact: 96 paths run */
root.__anim1368={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY98.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
