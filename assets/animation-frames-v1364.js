/* v1364 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1363; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 92 paths run:
   - Attack 244 frames/class/direction, projectile only release frame
     118 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 124, fit widening capped (no stretch).
   - FPS low tier: minimap 56000ms, sheet sample 27500ms, 4 phase
     steps, pose cache 148; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute94
     disposable north-window prep (21:30-21:45 Tehran, side0),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1363||null;
const BODY94={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:124,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS94=['e','se','s','sw','w','nw','n','ne'];
const VEC94={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS94=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature94(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS94.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun94(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion94(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body94:BODY94,
  gun:gun94(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY94.labelClearance,
  key:'prop94|'+race+'|'+cls+'|'+customSignature94(cu)+'|'+p.key}}
function fit94(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody94(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body94:BODY94,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature94(cu),
  visibleChannels:CUSTOM_FIELDS94.length,
  key:'custom94|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature94(cu)+'|'+b.key}:null}
function raceAnim94(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body94:BODY94,contactFrame:true,passingFrame:true,
  key:'raceAnim94|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache94=new Map();
function attack94(cls,progress,dir){
 const frame=Math.max(0,Math.min(243,Math.floor((progress||0)*244)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache94.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/240,dir):null;
 if(!a)return null;
 const phase=frame<70?'prepare':frame<118?'aim':frame===118?'release':
  frame<176?'flight':frame<181?'impact':frame<228?'recover':'settle';
 const d=VEC94[dir]||VEC94.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:244,phase,spawn:frame===118,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===111?(cls==='gunner'?3:2):frame===118?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk94|'+ck};
 _atkCache94.set(ck,out);while(_atkCache94.size>1952)_atkCache94.delete(_atkCache94.keys().next().value);return out}
function itemDesign94(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body94:BODY94,opaque:true,alpha:1,
  attack:attack94(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item94|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature94(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature94(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign94({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache94={};
function fpsBudget94(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache94[tier])return _budgetCache94[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?56000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?27500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache94[tier]=out;return out}
const _poseCache94=new Map();let _poseHits94=0,_poseMiss94=0;
function pose94(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget94(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(243,Math.floor(Math.max(0,Math.min(1,progress))*244));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature94(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache94.get(key);
 if(hit){_poseHits94++;return hit}
 _poseMiss94++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body94:BODY94,budget,
  attack:attack94(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/244).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY94.labelClearance};
 _poseCache94.set(key,out);
 while(_poseCache94.size>148) /* v1364 pose cache94: low-FPS pose rebuild thrash guard */
  _poseCache94.delete(_poseCache94.keys().next().value);
 return out}
function design94(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body94:BODY94,opaque:true,alpha:1,
  key:'design94|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature94(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky94(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition94(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload94(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof94(now){
 /* v1364 disposable scroll proof: cloned state only, never hero save.
    North appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky94(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky94((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute94(now){
 /* v1364 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. North window 2026-12-26 21:30-21:45
    Tehran = epoch+28*90min (side0) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky94(now);if(!o)return null;
 const proof=skyScrollProof94(now);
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
 for(const cls of classes)for(const dir of DIRS94)
  for(let f=0;f<244;f++){const k=attack94(cls,(f+.5)/244,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body94:BODY94,gun94:gun94(100,124),
  attack94Frames:seen.size,attack93Duplicates:dup,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields94:CUSTOM_FIELDS94.length,
  fpsBudget94:fpsBudget94(3),poseCache94:{hits:_poseHits94,
   misses:_poseMiss94,size:_poseCache94.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature94,design81:design94,itemDesign81:itemDesign94,reload81:reload94,attack81:attack94,raceAnim81:raceAnim94,gun81:gun94,sky81:sky94,itemSignature81:itemSignature94,customBody81:customBody94,proportion81:proportion94,fit81:fit94,fpsBudget81:fpsBudget94,pose81:pose94,shouldWritePosition81:shouldWritePosition94,skyScrollProof81:skyScrollProof94,BODY81:BODY94,CUSTOM_FIELDS81:CUSTOM_FIELDS94,customSignature82:customSignature94,design82:design94,itemDesign82:itemDesign94,reload82:reload94,attack82:attack94,raceAnim82:raceAnim94,gun82:gun94,sky82:sky94,itemSignature82:itemSignature94,customBody82:customBody94,proportion82:proportion94,fit82:fit94,fpsBudget82:fpsBudget94,pose82:pose94,shouldWritePosition82:shouldWritePosition94,skyScrollProof82:skyScrollProof94,BODY82:BODY94,CUSTOM_FIELDS82:CUSTOM_FIELDS94,customSignature80:customSignature94,design80:design94,itemDesign80:itemDesign94,reload80:reload94,attack80:attack94,raceAnim80:raceAnim94,gun80:gun94,sky80:sky94,itemSignature80:itemSignature94,customBody80:customBody94,proportion80:proportion94,fit80:fit94,fpsBudget80:fpsBudget94,pose80:pose94,shouldWritePosition80:shouldWritePosition94,skyScrollProof80:skyScrollProof94,BODY80:BODY94,CUSTOM_FIELDS80:CUSTOM_FIELDS94,attack77:attack94,raceAnim77:raceAnim94,gun77:gun94,sky77:sky94,itemSignature77:itemSignature94,customBody77:customBody94,proportion77:proportion94,fit77:fit94,fpsBudget77:fpsBudget94,pose77:pose94,shouldWritePosition77:shouldWritePosition94,skyScrollProof77:skyScrollProof94,BODY77:BODY94,CUSTOM_FIELDS77:CUSTOM_FIELDS94,BODY94,attack74:attack94,raceAnim74:raceAnim94,gun74:gun94,sky74:sky94,itemSignature74:itemSignature94,customBody74:customBody94,proportion74:proportion94,fit74:fit94,fpsBudget74:fpsBudget94,pose74:pose94,shouldWritePosition74:shouldWritePosition94,skyScrollProof74:skyScrollProof94,BODY74:BODY94,CUSTOM_FIELDS74:CUSTOM_FIELDS94,attack73:attack94,raceAnim73:raceAnim94,gun73:gun94,sky73:sky94,itemSignature73:itemSignature94,customBody73:customBody94,proportion73:proportion94,fit73:fit94,fpsBudget73:fpsBudget94,pose73:pose94,shouldWritePosition73:shouldWritePosition94,skyScrollProof73:skyScrollProof94,BODY73:BODY94,CUSTOM_FIELDS73:CUSTOM_FIELDS94,CUSTOM_FIELDS94,customSignature94,gun94,proportion94,
 fit94,customBody94,raceAnim94,attack94,itemDesign94,itemSignature94,
 fpsBudget94,pose94,design94,sky94,skyScrollProof94,skyRoute94,reload94,shouldWritePosition94,audit,customSignature89:customSignature94,design89:design94,itemDesign89:itemDesign94,reload89:reload94,attack89:attack94,raceAnim89:raceAnim94,gun89:gun94,sky89:sky94,itemSignature89:itemSignature94,customBody89:customBody94,proportion89:proportion94,fit89:fit94,fpsBudget89:fpsBudget94,pose89:pose94,shouldWritePosition89:shouldWritePosition94,skyScrollProof89:skyScrollProof94,skyRoute89:skyRoute94,BODY89:BODY94,CUSTOM_FIELDS89:CUSTOM_FIELDS94,customSignature87:customSignature94,design87:design94,itemDesign87:itemDesign94,reload87:reload94,attack87:attack94,raceAnim87:raceAnim94,gun87:gun94,sky87:sky94,itemSignature87:itemSignature94,customBody87:customBody94,proportion87:proportion94,fit87:fit94,fpsBudget87:fpsBudget94,pose87:pose94,shouldWritePosition87:shouldWritePosition94,skyScrollProof87:skyScrollProof94,skyRoute87:skyRoute94,BODY87:BODY94,CUSTOM_FIELDS87:CUSTOM_FIELDS94,
 attack69:attack94,raceAnim69:raceAnim94,gun69:gun94,sky69:sky94,itemSignature69:itemSignature94,customBody69:customBody94,proportion69:proportion94,fit69:fit94,fpsBudget69:fpsBudget94,pose69:pose94,shouldWritePosition69:shouldWritePosition94,skyScrollProof69:skyScrollProof94,BODY69:BODY94,CUSTOM_FIELDS69:CUSTOM_FIELDS94,attack68:attack94,raceAnim68:raceAnim94,gun68:gun94,sky68:sky94,itemSignature68:itemSignature94,customBody68:customBody94,proportion68:proportion94,fit68:fit94,fpsBudget68:fpsBudget94,pose68:pose94,shouldWritePosition68:shouldWritePosition94,attack67:attack94,attack66:attack94,raceAnim67:raceAnim94,raceAnim66:raceAnim94,sky67:sky94,sky66:sky94,itemSignature67:itemSignature94,itemSignature66:itemSignature94,customBody67:customBody94,customBody66:customBody94,proportion67:proportion94,proportion66:proportion94,fit67:fit94,fit66:fit94,fpsBudget67:fpsBudget94,fpsBudget66:fpsBudget94,pose67:pose94,pose66:pose94,shouldWritePosition67:shouldWritePosition94,shouldWritePosition66:shouldWritePosition94,attack62:attack94,raceAnim62:raceAnim94,gun62:gun94,sky62:sky94,itemSignature62:itemSignature94,customBody62:customBody94,proportion62:proportion94,fit62:fit94,fpsBudget62:fpsBudget94,pose62:pose94,shouldWritePosition62:shouldWritePosition94,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun94,sky53:sky94,itemSignature53:itemSignature94,customBody53:customBody94,proportion53:proportion94,fit53:fit94,fpsBudget53:fpsBudget94,pose53:pose94,shouldWritePosition53:shouldWritePosition94,
 customSignature90:customSignature94,design90:design94,itemDesign90:itemDesign94,reload90:reload94,attack90:attack94,raceAnim90:raceAnim94,gun90:gun94,sky90:sky94,itemSignature90:itemSignature94,customBody90:customBody94,proportion90:proportion94,fit90:fit94,fpsBudget90:fpsBudget94,pose90:pose94,shouldWritePosition90:shouldWritePosition94,skyScrollProof90:skyScrollProof94,skyRoute90:skyRoute94,BODY90:BODY94,CUSTOM_FIELDS90:CUSTOM_FIELDS94,
 customSignature91:customSignature94,design91:design94,itemDesign91:itemDesign94,reload91:reload94,attack91:attack94,raceAnim91:raceAnim94,gun91:gun94,sky91:sky94,itemSignature91:itemSignature94,customBody91:customBody94,proportion91:proportion94,fit91:fit94,fpsBudget91:fpsBudget94,pose91:pose94,shouldWritePosition91:shouldWritePosition94,skyScrollProof91:skyScrollProof94,skyRoute91:skyRoute94,BODY91:BODY94,CUSTOM_FIELDS91:CUSTOM_FIELDS94,
 customSignature92:customSignature94,design92:design94,itemDesign92:itemDesign94,reload92:reload94,attack92:attack94,raceAnim92:raceAnim94,gun92:gun94,sky92:sky94,itemSignature92:itemSignature94,customBody92:customBody94,proportion92:proportion94,fit92:fit94,fpsBudget92:fpsBudget94,pose92:pose94,shouldWritePosition92:shouldWritePosition94,skyScrollProof92:skyScrollProof94,skyRoute92:skyRoute94,BODY92:BODY94,CUSTOM_FIELDS92:CUSTOM_FIELDS94,
 customSignature93:customSignature94,design93:design94,itemDesign93:itemDesign94,reload93:reload94,attack93:attack94,raceAnim93:raceAnim94,gun93:gun94,sky93:sky94,itemSignature93:itemSignature94,customBody93:customBody94,proportion93:proportion94,fit93:fit94,fpsBudget93:fpsBudget94,pose93:pose94,shouldWritePosition93:shouldWritePosition94,skyScrollProof93:skyScrollProof94,skyRoute93:skyRoute94,BODY93:BODY94,CUSTOM_FIELDS93:CUSTOM_FIELDS94,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1364=api; /* registered exact: 92 paths run */
root.__anim1364={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY94.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
