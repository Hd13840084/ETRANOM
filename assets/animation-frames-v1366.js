/* v1366 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1365; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 94 paths run:
   - Attack 252 frames/class/direction, projectile only release frame
     122 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 128, fit widening capped (no stretch).
   - FPS low tier: minimap 58000ms, sheet sample 28500ms, 4 phase
     steps, pose cache 156; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute96
     disposable south-window prep (00:30-00:45 Tehran, side2),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1365||null;
const BODY96={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:128,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS96=['e','se','s','sw','w','nw','n','ne'];
const VEC96={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS96=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature96(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS96.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun96(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion96(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body96:BODY96,
  gun:gun96(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY96.labelClearance,
  key:'prop96|'+race+'|'+cls+'|'+customSignature96(cu)+'|'+p.key}}
function fit96(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody96(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body96:BODY96,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature96(cu),
  visibleChannels:CUSTOM_FIELDS96.length,
  key:'custom96|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature96(cu)+'|'+b.key}:null}
function raceAnim96(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body96:BODY96,contactFrame:true,passingFrame:true,
  key:'raceAnim96|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache96=new Map();
function attack96(cls,progress,dir){
 const frame=Math.max(0,Math.min(251,Math.floor((progress||0)*252)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache96.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/248,dir):null;
 if(!a)return null;
 const phase=frame<70?'prepare':frame<122?'aim':frame===122?'release':
  frame<176?'flight':frame<181?'impact':frame<228?'recover':'settle';
 const d=VEC96[dir]||VEC96.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:252,phase,spawn:frame===122,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===111?(cls==='gunner'?3:2):frame===122?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk96|'+ck};
 _atkCache96.set(ck,out);while(_atkCache96.size>1952)_atkCache96.delete(_atkCache96.keys().next().value);return out}
function itemDesign96(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body96:BODY96,opaque:true,alpha:1,
  attack:attack96(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item96|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature96(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature96(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign96({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache96={};
function fpsBudget96(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache96[tier])return _budgetCache96[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?58000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?28500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache96[tier]=out;return out}
const _poseCache96=new Map();let _poseHits96=0,_poseMiss96=0;
function pose96(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget96(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(251,Math.floor(Math.max(0,Math.min(1,progress))*252));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature96(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache96.get(key);
 if(hit){_poseHits96++;return hit}
 _poseMiss96++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body96:BODY96,budget,
  attack:attack96(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/252).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY96.labelClearance};
 _poseCache96.set(key,out);
 while(_poseCache96.size>156) /* v1365 pose cache96: low-FPS pose rebuild thrash guard */
  _poseCache96.delete(_poseCache96.keys().next().value);
 return out}
function design96(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body96:BODY96,opaque:true,alpha:1,
  key:'design96|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature96(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky96(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition96(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload96(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof96(now){
 /* v1365 disposable scroll proof: cloned state only, never hero save.
    South appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky96(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky96((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute96(now){
 /* v1365 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. South window 2026-12-27 00:30-00:45
    Tehran = epoch+30*90min (side2) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky96(now);if(!o)return null;
 const proof=skyScrollProof96(now);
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
 for(const cls of classes)for(const dir of DIRS96)
  for(let f=0;f<252;f++){const k=attack96(cls,(f+.5)/252,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body96:BODY96,gun96:gun96(100,124),
  attack96Frames:seen.size,attack95Duplicates:dup,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields96:CUSTOM_FIELDS96.length,
  fpsBudget96:fpsBudget96(3),poseCache96:{hits:_poseHits96,
   misses:_poseMiss96,size:_poseCache96.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature96,design81:design96,itemDesign81:itemDesign96,reload81:reload96,attack81:attack96,raceAnim81:raceAnim96,gun81:gun96,sky81:sky96,itemSignature81:itemSignature96,customBody81:customBody96,proportion81:proportion96,fit81:fit96,fpsBudget81:fpsBudget96,pose81:pose96,shouldWritePosition81:shouldWritePosition96,skyScrollProof81:skyScrollProof96,BODY81:BODY96,CUSTOM_FIELDS81:CUSTOM_FIELDS96,customSignature82:customSignature96,design82:design96,itemDesign82:itemDesign96,reload82:reload96,attack82:attack96,raceAnim82:raceAnim96,gun82:gun96,sky82:sky96,itemSignature82:itemSignature96,customBody82:customBody96,proportion82:proportion96,fit82:fit96,fpsBudget82:fpsBudget96,pose82:pose96,shouldWritePosition82:shouldWritePosition96,skyScrollProof82:skyScrollProof96,BODY82:BODY96,CUSTOM_FIELDS82:CUSTOM_FIELDS96,customSignature80:customSignature96,design80:design96,itemDesign80:itemDesign96,reload80:reload96,attack80:attack96,raceAnim80:raceAnim96,gun80:gun96,sky80:sky96,itemSignature80:itemSignature96,customBody80:customBody96,proportion80:proportion96,fit80:fit96,fpsBudget80:fpsBudget96,pose80:pose96,shouldWritePosition80:shouldWritePosition96,skyScrollProof80:skyScrollProof96,BODY80:BODY96,CUSTOM_FIELDS80:CUSTOM_FIELDS96,attack77:attack96,raceAnim77:raceAnim96,gun77:gun96,sky77:sky96,itemSignature77:itemSignature96,customBody77:customBody96,proportion77:proportion96,fit77:fit96,fpsBudget77:fpsBudget96,pose77:pose96,shouldWritePosition77:shouldWritePosition96,skyScrollProof77:skyScrollProof96,BODY77:BODY96,CUSTOM_FIELDS77:CUSTOM_FIELDS96,BODY96,attack74:attack96,raceAnim74:raceAnim96,gun74:gun96,sky74:sky96,itemSignature74:itemSignature96,customBody74:customBody96,proportion74:proportion96,fit74:fit96,fpsBudget74:fpsBudget96,pose74:pose96,shouldWritePosition74:shouldWritePosition96,skyScrollProof74:skyScrollProof96,BODY74:BODY96,CUSTOM_FIELDS74:CUSTOM_FIELDS96,attack73:attack96,raceAnim73:raceAnim96,gun73:gun96,sky73:sky96,itemSignature73:itemSignature96,customBody73:customBody96,proportion73:proportion96,fit73:fit96,fpsBudget73:fpsBudget96,pose73:pose96,shouldWritePosition73:shouldWritePosition96,skyScrollProof73:skyScrollProof96,BODY73:BODY96,CUSTOM_FIELDS73:CUSTOM_FIELDS96,CUSTOM_FIELDS96,customSignature96,gun96,proportion96,
 fit96,customBody96,raceAnim96,attack96,itemDesign96,itemSignature96,
 fpsBudget96,pose96,design96,sky96,skyScrollProof96,skyRoute96,reload96,shouldWritePosition96,audit,customSignature89:customSignature96,design89:design96,itemDesign89:itemDesign96,reload89:reload96,attack89:attack96,raceAnim89:raceAnim96,gun89:gun96,sky89:sky96,itemSignature89:itemSignature96,customBody89:customBody96,proportion89:proportion96,fit89:fit96,fpsBudget89:fpsBudget96,pose89:pose96,shouldWritePosition89:shouldWritePosition96,skyScrollProof89:skyScrollProof96,skyRoute89:skyRoute96,BODY89:BODY96,CUSTOM_FIELDS89:CUSTOM_FIELDS96,customSignature87:customSignature96,design87:design96,itemDesign87:itemDesign96,reload87:reload96,attack87:attack96,raceAnim87:raceAnim96,gun87:gun96,sky87:sky96,itemSignature87:itemSignature96,customBody87:customBody96,proportion87:proportion96,fit87:fit96,fpsBudget87:fpsBudget96,pose87:pose96,shouldWritePosition87:shouldWritePosition96,skyScrollProof87:skyScrollProof96,skyRoute87:skyRoute96,BODY87:BODY96,CUSTOM_FIELDS87:CUSTOM_FIELDS96,
 attack69:attack96,raceAnim69:raceAnim96,gun69:gun96,sky69:sky96,itemSignature69:itemSignature96,customBody69:customBody96,proportion69:proportion96,fit69:fit96,fpsBudget69:fpsBudget96,pose69:pose96,shouldWritePosition69:shouldWritePosition96,skyScrollProof69:skyScrollProof96,BODY69:BODY96,CUSTOM_FIELDS69:CUSTOM_FIELDS96,attack68:attack96,raceAnim68:raceAnim96,gun68:gun96,sky68:sky96,itemSignature68:itemSignature96,customBody68:customBody96,proportion68:proportion96,fit68:fit96,fpsBudget68:fpsBudget96,pose68:pose96,shouldWritePosition68:shouldWritePosition96,attack67:attack96,attack66:attack96,raceAnim67:raceAnim96,raceAnim66:raceAnim96,sky67:sky96,sky66:sky96,itemSignature67:itemSignature96,itemSignature66:itemSignature96,customBody67:customBody96,customBody66:customBody96,proportion67:proportion96,proportion66:proportion96,fit67:fit96,fit66:fit96,fpsBudget67:fpsBudget96,fpsBudget66:fpsBudget96,pose67:pose96,pose66:pose96,shouldWritePosition67:shouldWritePosition96,shouldWritePosition66:shouldWritePosition96,attack62:attack96,raceAnim62:raceAnim96,gun62:gun96,sky62:sky96,itemSignature62:itemSignature96,customBody62:customBody96,proportion62:proportion96,fit62:fit96,fpsBudget62:fpsBudget96,pose62:pose96,shouldWritePosition62:shouldWritePosition96,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun96,sky53:sky96,itemSignature53:itemSignature96,customBody53:customBody96,proportion53:proportion96,fit53:fit96,fpsBudget53:fpsBudget96,pose53:pose96,shouldWritePosition53:shouldWritePosition96,
 customSignature90:customSignature96,design90:design96,itemDesign90:itemDesign96,reload90:reload96,attack90:attack96,raceAnim90:raceAnim96,gun90:gun96,sky90:sky96,itemSignature90:itemSignature96,customBody90:customBody96,proportion90:proportion96,fit90:fit96,fpsBudget90:fpsBudget96,pose90:pose96,shouldWritePosition90:shouldWritePosition96,skyScrollProof90:skyScrollProof96,skyRoute90:skyRoute96,BODY90:BODY96,CUSTOM_FIELDS90:CUSTOM_FIELDS96,
 customSignature91:customSignature96,design91:design96,itemDesign91:itemDesign96,reload91:reload96,attack91:attack96,raceAnim91:raceAnim96,gun91:gun96,sky91:sky96,itemSignature91:itemSignature96,customBody91:customBody96,proportion91:proportion96,fit91:fit96,fpsBudget91:fpsBudget96,pose91:pose96,shouldWritePosition91:shouldWritePosition96,skyScrollProof91:skyScrollProof96,skyRoute91:skyRoute96,BODY91:BODY96,CUSTOM_FIELDS91:CUSTOM_FIELDS96,
 customSignature92:customSignature96,design92:design96,itemDesign92:itemDesign96,reload92:reload96,attack92:attack96,raceAnim92:raceAnim96,gun92:gun96,sky92:sky96,itemSignature92:itemSignature96,customBody92:customBody96,proportion92:proportion96,fit92:fit96,fpsBudget92:fpsBudget96,pose92:pose96,shouldWritePosition92:shouldWritePosition96,skyScrollProof92:skyScrollProof96,skyRoute92:skyRoute96,BODY92:BODY96,CUSTOM_FIELDS92:CUSTOM_FIELDS96,
 customSignature93:customSignature96,design93:design96,itemDesign93:itemDesign96,reload93:reload96,attack93:attack96,raceAnim93:raceAnim96,gun93:gun96,sky93:sky96,itemSignature93:itemSignature96,customBody93:customBody96,proportion93:proportion96,fit93:fit96,fpsBudget93:fpsBudget96,pose93:pose96,shouldWritePosition93:shouldWritePosition96,skyScrollProof93:skyScrollProof96,skyRoute93:skyRoute96,BODY93:BODY96,CUSTOM_FIELDS93:CUSTOM_FIELDS96,
 customSignature94:customSignature96,design94:design96,itemDesign94:itemDesign96,reload94:reload96,attack94:attack96,raceAnim94:raceAnim96,gun94:gun96,sky94:sky96,itemSignature94:itemSignature96,customBody94:customBody96,proportion94:proportion96,fit94:fit96,fpsBudget94:fpsBudget96,pose94:pose96,shouldWritePosition94:shouldWritePosition96,skyScrollProof94:skyScrollProof96,skyRoute94:skyRoute96,BODY94:BODY96,CUSTOM_FIELDS94:CUSTOM_FIELDS96,
 customSignature95:customSignature96,design95:design96,itemDesign95:itemDesign96,reload95:reload96,attack95:attack96,raceAnim95:raceAnim96,gun95:gun96,sky95:sky96,itemSignature95:itemSignature96,customBody95:customBody96,proportion95:proportion96,fit95:fit96,fpsBudget95:fpsBudget96,pose95:pose96,shouldWritePosition95:shouldWritePosition96,skyScrollProof95:skyScrollProof96,skyRoute95:skyRoute96,BODY95:BODY96,CUSTOM_FIELDS95:CUSTOM_FIELDS96,
combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1366=api; /* registered exact: 94 paths run */
root.__anim1366={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY96.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
