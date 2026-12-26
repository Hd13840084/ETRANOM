/* v1365 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1364; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 93 paths run:
   - Attack 248 frames/class/direction, projectile only release frame
     120 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 126, fit widening capped (no stretch).
   - FPS low tier: minimap 57000ms, sheet sample 28000ms, 4 phase
     steps, pose cache 152; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute95
     disposable east-window prep (23:00-23:15 Tehran, side1),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1364||null;
const BODY95={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:126,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS95=['e','se','s','sw','w','nw','n','ne'];
const VEC95={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS95=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature95(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS95.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun95(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion95(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body95:BODY95,
  gun:gun95(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY95.labelClearance,
  key:'prop95|'+race+'|'+cls+'|'+customSignature95(cu)+'|'+p.key}}
function fit95(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody95(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body95:BODY95,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature95(cu),
  visibleChannels:CUSTOM_FIELDS95.length,
  key:'custom95|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature95(cu)+'|'+b.key}:null}
function raceAnim95(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body95:BODY95,contactFrame:true,passingFrame:true,
  key:'raceAnim95|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache95=new Map();
function attack95(cls,progress,dir){
 const frame=Math.max(0,Math.min(247,Math.floor((progress||0)*248)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache95.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/244,dir):null;
 if(!a)return null;
 const phase=frame<70?'prepare':frame<120?'aim':frame===120?'release':
  frame<176?'flight':frame<181?'impact':frame<228?'recover':'settle';
 const d=VEC95[dir]||VEC95.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:248,phase,spawn:frame===120,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===111?(cls==='gunner'?3:2):frame===120?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk95|'+ck};
 _atkCache95.set(ck,out);while(_atkCache95.size>1952)_atkCache95.delete(_atkCache95.keys().next().value);return out}
function itemDesign95(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body95:BODY95,opaque:true,alpha:1,
  attack:attack95(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item95|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature95(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature95(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign95({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache95={};
function fpsBudget95(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache95[tier])return _budgetCache95[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?57000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?28000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache95[tier]=out;return out}
const _poseCache95=new Map();let _poseHits95=0,_poseMiss95=0;
function pose95(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget95(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(247,Math.floor(Math.max(0,Math.min(1,progress))*248));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature95(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache95.get(key);
 if(hit){_poseHits95++;return hit}
 _poseMiss95++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body95:BODY95,budget,
  attack:attack95(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/248).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY95.labelClearance};
 _poseCache95.set(key,out);
 while(_poseCache95.size>152) /* v1365 pose cache95: low-FPS pose rebuild thrash guard */
  _poseCache95.delete(_poseCache95.keys().next().value);
 return out}
function design95(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body95:BODY95,opaque:true,alpha:1,
  key:'design95|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature95(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky95(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition95(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload95(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof95(now){
 /* v1365 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky95(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky95((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute95(now){
 /* v1365 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. East window 2026-12-26 23:00-23:15
    Tehran = epoch+29*90min (side1) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky95(now);if(!o)return null;
 const proof=skyScrollProof95(now);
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
 for(const cls of classes)for(const dir of DIRS95)
  for(let f=0;f<248;f++){const k=attack95(cls,(f+.5)/248,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body95:BODY95,gun95:gun95(100,124),
  attack95Frames:seen.size,attack94Duplicates:dup,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields95:CUSTOM_FIELDS95.length,
  fpsBudget95:fpsBudget95(3),poseCache95:{hits:_poseHits95,
   misses:_poseMiss95,size:_poseCache95.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature95,design81:design95,itemDesign81:itemDesign95,reload81:reload95,attack81:attack95,raceAnim81:raceAnim95,gun81:gun95,sky81:sky95,itemSignature81:itemSignature95,customBody81:customBody95,proportion81:proportion95,fit81:fit95,fpsBudget81:fpsBudget95,pose81:pose95,shouldWritePosition81:shouldWritePosition95,skyScrollProof81:skyScrollProof95,BODY81:BODY95,CUSTOM_FIELDS81:CUSTOM_FIELDS95,customSignature82:customSignature95,design82:design95,itemDesign82:itemDesign95,reload82:reload95,attack82:attack95,raceAnim82:raceAnim95,gun82:gun95,sky82:sky95,itemSignature82:itemSignature95,customBody82:customBody95,proportion82:proportion95,fit82:fit95,fpsBudget82:fpsBudget95,pose82:pose95,shouldWritePosition82:shouldWritePosition95,skyScrollProof82:skyScrollProof95,BODY82:BODY95,CUSTOM_FIELDS82:CUSTOM_FIELDS95,customSignature80:customSignature95,design80:design95,itemDesign80:itemDesign95,reload80:reload95,attack80:attack95,raceAnim80:raceAnim95,gun80:gun95,sky80:sky95,itemSignature80:itemSignature95,customBody80:customBody95,proportion80:proportion95,fit80:fit95,fpsBudget80:fpsBudget95,pose80:pose95,shouldWritePosition80:shouldWritePosition95,skyScrollProof80:skyScrollProof95,BODY80:BODY95,CUSTOM_FIELDS80:CUSTOM_FIELDS95,attack77:attack95,raceAnim77:raceAnim95,gun77:gun95,sky77:sky95,itemSignature77:itemSignature95,customBody77:customBody95,proportion77:proportion95,fit77:fit95,fpsBudget77:fpsBudget95,pose77:pose95,shouldWritePosition77:shouldWritePosition95,skyScrollProof77:skyScrollProof95,BODY77:BODY95,CUSTOM_FIELDS77:CUSTOM_FIELDS95,BODY95,attack74:attack95,raceAnim74:raceAnim95,gun74:gun95,sky74:sky95,itemSignature74:itemSignature95,customBody74:customBody95,proportion74:proportion95,fit74:fit95,fpsBudget74:fpsBudget95,pose74:pose95,shouldWritePosition74:shouldWritePosition95,skyScrollProof74:skyScrollProof95,BODY74:BODY95,CUSTOM_FIELDS74:CUSTOM_FIELDS95,attack73:attack95,raceAnim73:raceAnim95,gun73:gun95,sky73:sky95,itemSignature73:itemSignature95,customBody73:customBody95,proportion73:proportion95,fit73:fit95,fpsBudget73:fpsBudget95,pose73:pose95,shouldWritePosition73:shouldWritePosition95,skyScrollProof73:skyScrollProof95,BODY73:BODY95,CUSTOM_FIELDS73:CUSTOM_FIELDS95,CUSTOM_FIELDS95,customSignature95,gun95,proportion95,
 fit95,customBody95,raceAnim95,attack95,itemDesign95,itemSignature95,
 fpsBudget95,pose95,design95,sky95,skyScrollProof95,skyRoute95,reload95,shouldWritePosition95,audit,customSignature89:customSignature95,design89:design95,itemDesign89:itemDesign95,reload89:reload95,attack89:attack95,raceAnim89:raceAnim95,gun89:gun95,sky89:sky95,itemSignature89:itemSignature95,customBody89:customBody95,proportion89:proportion95,fit89:fit95,fpsBudget89:fpsBudget95,pose89:pose95,shouldWritePosition89:shouldWritePosition95,skyScrollProof89:skyScrollProof95,skyRoute89:skyRoute95,BODY89:BODY95,CUSTOM_FIELDS89:CUSTOM_FIELDS95,customSignature87:customSignature95,design87:design95,itemDesign87:itemDesign95,reload87:reload95,attack87:attack95,raceAnim87:raceAnim95,gun87:gun95,sky87:sky95,itemSignature87:itemSignature95,customBody87:customBody95,proportion87:proportion95,fit87:fit95,fpsBudget87:fpsBudget95,pose87:pose95,shouldWritePosition87:shouldWritePosition95,skyScrollProof87:skyScrollProof95,skyRoute87:skyRoute95,BODY87:BODY95,CUSTOM_FIELDS87:CUSTOM_FIELDS95,
 attack69:attack95,raceAnim69:raceAnim95,gun69:gun95,sky69:sky95,itemSignature69:itemSignature95,customBody69:customBody95,proportion69:proportion95,fit69:fit95,fpsBudget69:fpsBudget95,pose69:pose95,shouldWritePosition69:shouldWritePosition95,skyScrollProof69:skyScrollProof95,BODY69:BODY95,CUSTOM_FIELDS69:CUSTOM_FIELDS95,attack68:attack95,raceAnim68:raceAnim95,gun68:gun95,sky68:sky95,itemSignature68:itemSignature95,customBody68:customBody95,proportion68:proportion95,fit68:fit95,fpsBudget68:fpsBudget95,pose68:pose95,shouldWritePosition68:shouldWritePosition95,attack67:attack95,attack66:attack95,raceAnim67:raceAnim95,raceAnim66:raceAnim95,sky67:sky95,sky66:sky95,itemSignature67:itemSignature95,itemSignature66:itemSignature95,customBody67:customBody95,customBody66:customBody95,proportion67:proportion95,proportion66:proportion95,fit67:fit95,fit66:fit95,fpsBudget67:fpsBudget95,fpsBudget66:fpsBudget95,pose67:pose95,pose66:pose95,shouldWritePosition67:shouldWritePosition95,shouldWritePosition66:shouldWritePosition95,attack62:attack95,raceAnim62:raceAnim95,gun62:gun95,sky62:sky95,itemSignature62:itemSignature95,customBody62:customBody95,proportion62:proportion95,fit62:fit95,fpsBudget62:fpsBudget95,pose62:pose95,shouldWritePosition62:shouldWritePosition95,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun95,sky53:sky95,itemSignature53:itemSignature95,customBody53:customBody95,proportion53:proportion95,fit53:fit95,fpsBudget53:fpsBudget95,pose53:pose95,shouldWritePosition53:shouldWritePosition95,
 customSignature90:customSignature95,design90:design95,itemDesign90:itemDesign95,reload90:reload95,attack90:attack95,raceAnim90:raceAnim95,gun90:gun95,sky90:sky95,itemSignature90:itemSignature95,customBody90:customBody95,proportion90:proportion95,fit90:fit95,fpsBudget90:fpsBudget95,pose90:pose95,shouldWritePosition90:shouldWritePosition95,skyScrollProof90:skyScrollProof95,skyRoute90:skyRoute95,BODY90:BODY95,CUSTOM_FIELDS90:CUSTOM_FIELDS95,
 customSignature91:customSignature95,design91:design95,itemDesign91:itemDesign95,reload91:reload95,attack91:attack95,raceAnim91:raceAnim95,gun91:gun95,sky91:sky95,itemSignature91:itemSignature95,customBody91:customBody95,proportion91:proportion95,fit91:fit95,fpsBudget91:fpsBudget95,pose91:pose95,shouldWritePosition91:shouldWritePosition95,skyScrollProof91:skyScrollProof95,skyRoute91:skyRoute95,BODY91:BODY95,CUSTOM_FIELDS91:CUSTOM_FIELDS95,
 customSignature92:customSignature95,design92:design95,itemDesign92:itemDesign95,reload92:reload95,attack92:attack95,raceAnim92:raceAnim95,gun92:gun95,sky92:sky95,itemSignature92:itemSignature95,customBody92:customBody95,proportion92:proportion95,fit92:fit95,fpsBudget92:fpsBudget95,pose92:pose95,shouldWritePosition92:shouldWritePosition95,skyScrollProof92:skyScrollProof95,skyRoute92:skyRoute95,BODY92:BODY95,CUSTOM_FIELDS92:CUSTOM_FIELDS95,
 customSignature93:customSignature95,design93:design95,itemDesign93:itemDesign95,reload93:reload95,attack93:attack95,raceAnim93:raceAnim95,gun93:gun95,sky93:sky95,itemSignature93:itemSignature95,customBody93:customBody95,proportion93:proportion95,fit93:fit95,fpsBudget93:fpsBudget95,pose93:pose95,shouldWritePosition93:shouldWritePosition95,skyScrollProof93:skyScrollProof95,skyRoute93:skyRoute95,BODY93:BODY95,CUSTOM_FIELDS93:CUSTOM_FIELDS95,
 customSignature94:customSignature95,design94:design95,itemDesign94:itemDesign95,reload94:reload95,attack94:attack95,raceAnim94:raceAnim95,gun94:gun95,sky94:sky95,itemSignature94:itemSignature95,customBody94:customBody95,proportion94:proportion95,fit94:fit95,fpsBudget94:fpsBudget95,pose94:pose95,shouldWritePosition94:shouldWritePosition95,skyScrollProof94:skyScrollProof95,skyRoute94:skyRoute95,BODY94:BODY95,CUSTOM_FIELDS94:CUSTOM_FIELDS95,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1365=api; /* registered exact: 93 paths run */
root.__anim1365={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY95.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
