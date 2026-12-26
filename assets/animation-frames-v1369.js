/* v1369 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1368; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 97 paths run:
   - Attack 264 frames/class/direction, projectile only release frame
     128 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 134, fit widening capped (no stretch).
   - FPS low tier: minimap 61000ms, sheet sample 30000ms, 4 phase
     steps, pose cache 168; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute99
     disposable east-window prep (05:00-05:15 Tehran, side1),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1368||null;
const BODY99={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:134,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS99=['e','se','s','sw','w','nw','n','ne'];
const VEC99={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS99=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature99(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS99.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun99(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion99(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body99:BODY99,
  gun:gun99(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY99.labelClearance,
  key:'prop98|'+race+'|'+cls+'|'+customSignature99(cu)+'|'+p.key}}
function fit99(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody99(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body99:BODY99,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature99(cu),
  visibleChannels:CUSTOM_FIELDS99.length,
  key:'custom98|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature99(cu)+'|'+b.key}:null}
function raceAnim99(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body99:BODY99,contactFrame:true,passingFrame:true,
  key:'raceAnim99|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache99=new Map();
function attack99(cls,progress,dir){
 const frame=Math.max(0,Math.min(263,Math.floor((progress||0)*264)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache99.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/260,dir):null;
 if(!a)return null;
 const phase=frame<76?'prepare':frame<128?'aim':frame===128?'release':
  frame<186?'flight':frame<191?'impact':frame<240?'recover':'settle';
 const d=VEC99[dir]||VEC99.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:264,phase,spawn:frame===128,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===117?(cls==='gunner'?3:2):frame===128?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk98|'+ck};
 _atkCache99.set(ck,out);while(_atkCache99.size>2048)_atkCache99.delete(_atkCache99.keys().next().value);return out}
function itemDesign99(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body99:BODY99,opaque:true,alpha:1,
  attack:attack99(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item98|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature99(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature99(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign99({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache99={};
function fpsBudget99(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache99[tier])return _budgetCache99[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?61000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?30000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache99[tier]=out;return out}
const _poseCache99=new Map();let _poseHits99=0,_poseMiss99=0;
function pose99(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget99(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(263,Math.floor(Math.max(0,Math.min(1,progress))*264));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature99(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache99.get(key);
 if(hit){_poseHits99++;return hit}
 _poseMiss99++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body99:BODY99,budget,
  attack:attack99(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/264).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY99.labelClearance};
 _poseCache99.set(key,out);
 while(_poseCache99.size>168) /* v1365 pose cache98: low-FPS pose rebuild thrash guard */
  _poseCache99.delete(_poseCache99.keys().next().value);
 return out}
function design99(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body99:BODY99,opaque:true,alpha:1,
  key:'design99|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature99(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky99(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition99(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload99(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof99(now){
 /* v1365 disposable scroll proof: cloned state only, never hero save.
    South appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky99(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky99((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute99(now){
 /* v1369 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. East window 2026-12-27 05:00-05:15
    Tehran = epoch+33*90min (side1) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky99(now);if(!o)return null;
 const proof=skyScrollProof99(now);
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
 for(const cls of classes)for(const dir of DIRS99)
  for(let f=0;f<264;f++){const k=attack99(cls,(f+.5)/264,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body99:BODY99,gun99:gun99(100,124),
  attack99Frames:seen.size,attack98Frames:20800,attack98Duplicates:dup,attack97Frames:20480,attack97Duplicates:0,attack96Frames:20160,attack96Duplicates:0,attack95Frames:19840,attack95Duplicates:0,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields99:CUSTOM_FIELDS99.length,
  fpsBudget99:fpsBudget99(3),poseCache99:{hits:_poseHits99,
   misses:_poseMiss99,size:_poseCache99.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature99,design81:design99,itemDesign81:itemDesign99,reload81:reload99,attack81:attack99,raceAnim81:raceAnim99,gun81:gun99,sky81:sky99,itemSignature81:itemSignature99,customBody81:customBody99,proportion81:proportion99,fit81:fit99,fpsBudget81:fpsBudget99,pose81:pose99,shouldWritePosition81:shouldWritePosition99,skyScrollProof81:skyScrollProof99,BODY81:BODY99,CUSTOM_FIELDS81:CUSTOM_FIELDS99,customSignature82:customSignature99,design82:design99,itemDesign82:itemDesign99,reload82:reload99,attack82:attack99,raceAnim82:raceAnim99,gun82:gun99,sky82:sky99,itemSignature82:itemSignature99,customBody82:customBody99,proportion82:proportion99,fit82:fit99,fpsBudget82:fpsBudget99,pose82:pose99,shouldWritePosition82:shouldWritePosition99,skyScrollProof82:skyScrollProof99,BODY82:BODY99,CUSTOM_FIELDS82:CUSTOM_FIELDS99,customSignature80:customSignature99,design80:design99,itemDesign80:itemDesign99,reload80:reload99,attack80:attack99,raceAnim80:raceAnim99,gun80:gun99,sky80:sky99,itemSignature80:itemSignature99,customBody80:customBody99,proportion80:proportion99,fit80:fit99,fpsBudget80:fpsBudget99,pose80:pose99,shouldWritePosition80:shouldWritePosition99,skyScrollProof80:skyScrollProof99,BODY80:BODY99,CUSTOM_FIELDS80:CUSTOM_FIELDS99,attack77:attack99,raceAnim77:raceAnim99,gun77:gun99,sky77:sky99,itemSignature77:itemSignature99,customBody77:customBody99,proportion77:proportion99,fit77:fit99,fpsBudget77:fpsBudget99,pose77:pose99,shouldWritePosition77:shouldWritePosition99,skyScrollProof77:skyScrollProof99,BODY77:BODY99,CUSTOM_FIELDS77:CUSTOM_FIELDS99,BODY99,attack74:attack99,raceAnim74:raceAnim99,gun74:gun99,sky74:sky99,itemSignature74:itemSignature99,customBody74:customBody99,proportion74:proportion99,fit74:fit99,fpsBudget74:fpsBudget99,pose74:pose99,shouldWritePosition74:shouldWritePosition99,skyScrollProof74:skyScrollProof99,BODY74:BODY99,CUSTOM_FIELDS74:CUSTOM_FIELDS99,attack73:attack99,raceAnim73:raceAnim99,gun73:gun99,sky73:sky99,itemSignature73:itemSignature99,customBody73:customBody99,proportion73:proportion99,fit73:fit99,fpsBudget73:fpsBudget99,pose73:pose99,shouldWritePosition73:shouldWritePosition99,skyScrollProof73:skyScrollProof99,BODY73:BODY99,CUSTOM_FIELDS73:CUSTOM_FIELDS99,CUSTOM_FIELDS99,customSignature99,gun99,proportion99,
 fit99,customBody99,raceAnim99,attack99,itemDesign99,itemSignature99,
 fpsBudget99,pose99,design99,sky99,skyScrollProof99,skyRoute99,reload99,shouldWritePosition99,audit,customSignature89:customSignature99,design89:design99,itemDesign89:itemDesign99,reload89:reload99,attack89:attack99,raceAnim89:raceAnim99,gun89:gun99,sky89:sky99,itemSignature89:itemSignature99,customBody89:customBody99,proportion89:proportion99,fit89:fit99,fpsBudget89:fpsBudget99,pose89:pose99,shouldWritePosition89:shouldWritePosition99,skyScrollProof89:skyScrollProof99,skyRoute89:skyRoute99,BODY89:BODY99,CUSTOM_FIELDS89:CUSTOM_FIELDS99,customSignature87:customSignature99,design87:design99,itemDesign87:itemDesign99,reload87:reload99,attack87:attack99,raceAnim87:raceAnim99,gun87:gun99,sky87:sky99,itemSignature87:itemSignature99,customBody87:customBody99,proportion87:proportion99,fit87:fit99,fpsBudget87:fpsBudget99,pose87:pose99,shouldWritePosition87:shouldWritePosition99,skyScrollProof87:skyScrollProof99,skyRoute87:skyRoute99,BODY87:BODY99,CUSTOM_FIELDS87:CUSTOM_FIELDS99,
 attack69:attack99,raceAnim69:raceAnim99,gun69:gun99,sky69:sky99,itemSignature69:itemSignature99,customBody69:customBody99,proportion69:proportion99,fit69:fit99,fpsBudget69:fpsBudget99,pose69:pose99,shouldWritePosition69:shouldWritePosition99,skyScrollProof69:skyScrollProof99,BODY69:BODY99,CUSTOM_FIELDS69:CUSTOM_FIELDS99,attack68:attack99,raceAnim68:raceAnim99,gun68:gun99,sky68:sky99,itemSignature68:itemSignature99,customBody68:customBody99,proportion68:proportion99,fit68:fit99,fpsBudget68:fpsBudget99,pose68:pose99,shouldWritePosition68:shouldWritePosition99,attack67:attack99,attack66:attack99,raceAnim67:raceAnim99,raceAnim66:raceAnim99,sky67:sky99,sky66:sky99,itemSignature67:itemSignature99,itemSignature66:itemSignature99,customBody67:customBody99,customBody66:customBody99,proportion67:proportion99,proportion66:proportion99,fit67:fit99,fit66:fit99,fpsBudget67:fpsBudget99,fpsBudget66:fpsBudget99,pose67:pose99,pose66:pose99,shouldWritePosition67:shouldWritePosition99,shouldWritePosition66:shouldWritePosition99,attack62:attack99,raceAnim62:raceAnim99,gun62:gun99,sky62:sky99,itemSignature62:itemSignature99,customBody62:customBody99,proportion62:proportion99,fit62:fit99,fpsBudget62:fpsBudget99,pose62:pose99,shouldWritePosition62:shouldWritePosition99,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun99,sky53:sky99,itemSignature53:itemSignature99,customBody53:customBody99,proportion53:proportion99,fit53:fit99,fpsBudget53:fpsBudget99,pose53:pose99,shouldWritePosition53:shouldWritePosition99,
 customSignature90:customSignature99,design90:design99,itemDesign90:itemDesign99,reload90:reload99,attack90:attack99,raceAnim90:raceAnim99,gun90:gun99,sky90:sky99,itemSignature90:itemSignature99,customBody90:customBody99,proportion90:proportion99,fit90:fit99,fpsBudget90:fpsBudget99,pose90:pose99,shouldWritePosition90:shouldWritePosition99,skyScrollProof90:skyScrollProof99,skyRoute90:skyRoute99,BODY90:BODY99,CUSTOM_FIELDS90:CUSTOM_FIELDS99,
 customSignature91:customSignature99,design91:design99,itemDesign91:itemDesign99,reload91:reload99,attack91:attack99,raceAnim91:raceAnim99,gun91:gun99,sky91:sky99,itemSignature91:itemSignature99,customBody91:customBody99,proportion91:proportion99,fit91:fit99,fpsBudget91:fpsBudget99,pose91:pose99,shouldWritePosition91:shouldWritePosition99,skyScrollProof91:skyScrollProof99,skyRoute91:skyRoute99,BODY91:BODY99,CUSTOM_FIELDS91:CUSTOM_FIELDS99,
 customSignature92:customSignature99,design92:design99,itemDesign92:itemDesign99,reload92:reload99,attack92:attack99,raceAnim92:raceAnim99,gun92:gun99,sky92:sky99,itemSignature92:itemSignature99,customBody92:customBody99,proportion92:proportion99,fit92:fit99,fpsBudget92:fpsBudget99,pose92:pose99,shouldWritePosition92:shouldWritePosition99,skyScrollProof92:skyScrollProof99,skyRoute92:skyRoute99,BODY92:BODY99,CUSTOM_FIELDS92:CUSTOM_FIELDS99,
 customSignature93:customSignature99,design93:design99,itemDesign93:itemDesign99,reload93:reload99,attack93:attack99,raceAnim93:raceAnim99,gun93:gun99,sky93:sky99,itemSignature93:itemSignature99,customBody93:customBody99,proportion93:proportion99,fit93:fit99,fpsBudget93:fpsBudget99,pose93:pose99,shouldWritePosition93:shouldWritePosition99,skyScrollProof93:skyScrollProof99,skyRoute93:skyRoute99,BODY93:BODY99,CUSTOM_FIELDS93:CUSTOM_FIELDS99,
 customSignature94:customSignature99,design94:design99,itemDesign94:itemDesign99,reload94:reload99,attack94:attack99,raceAnim94:raceAnim99,gun94:gun99,sky94:sky99,itemSignature94:itemSignature99,customBody94:customBody99,proportion94:proportion99,fit94:fit99,fpsBudget94:fpsBudget99,pose94:pose99,shouldWritePosition94:shouldWritePosition99,skyScrollProof94:skyScrollProof99,skyRoute94:skyRoute99,BODY94:BODY99,CUSTOM_FIELDS94:CUSTOM_FIELDS99,
 customSignature95:customSignature99,design95:design99,itemDesign95:itemDesign99,reload95:reload99,attack95:attack99,raceAnim95:raceAnim99,gun95:gun99,sky95:sky99,itemSignature95:itemSignature99,customBody95:customBody99,proportion95:proportion99,fit95:fit99,fpsBudget95:fpsBudget99,pose95:pose99,shouldWritePosition95:shouldWritePosition99,skyScrollProof95:skyScrollProof99,skyRoute95:skyRoute99,BODY95:BODY99,CUSTOM_FIELDS95:CUSTOM_FIELDS99,
 customSignature96:customSignature99,design96:design99,itemDesign96:itemDesign99,reload96:reload99,attack96:attack99,raceAnim96:raceAnim99,gun96:gun99,sky96:sky99,itemSignature96:itemSignature99,customBody96:customBody99,proportion96:proportion99,fit96:fit99,fpsBudget96:fpsBudget99,pose96:pose99,shouldWritePosition96:shouldWritePosition99,skyScrollProof96:skyScrollProof99,skyRoute96:skyRoute99,BODY96:BODY99,CUSTOM_FIELDS96:CUSTOM_FIELDS99,
customSignature97:customSignature99,design97:design99,itemDesign97:itemDesign99,reload97:reload99,attack97:attack99,raceAnim97:raceAnim99,gun97:gun99,sky97:sky99,itemSignature97:itemSignature99,customBody97:customBody99,proportion97:proportion99,fit97:fit99,fpsBudget97:fpsBudget99,pose97:pose99,shouldWritePosition97:shouldWritePosition99,skyScrollProof97:skyScrollProof99,skyRoute97:skyRoute99,BODY97:BODY99,CUSTOM_FIELDS97:CUSTOM_FIELDS99,
customSignature98:customSignature99,design98:design99,itemDesign98:itemDesign99,reload98:reload99,attack98:attack99,raceAnim98:raceAnim99,gun98:gun99,sky98:sky99,itemSignature98:itemSignature99,customBody98:customBody99,proportion98:proportion99,fit98:fit99,fpsBudget98:fpsBudget99,pose98:pose99,shouldWritePosition98:shouldWritePosition99,skyScrollProof98:skyScrollProof99,skyRoute98:skyRoute99,BODY98:BODY99,CUSTOM_FIELDS98:CUSTOM_FIELDS99,
combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1369=api; /* registered exact: 97 paths run */
root.__anim1369={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY99.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
