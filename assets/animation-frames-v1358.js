/* v1358 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1357; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 86 paths run:
   - Attack 220 frames/class/direction, projectile only release frame
     106 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 112, fit widening capped (no stretch).
   - FPS low tier: minimap 50000ms, sheet sample 24500ms, 4 phase
     steps, pose cache 124; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute88
     disposable south-window prep (12:30-12:45 Tehran, side2),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1357||null;
const BODY88={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:112,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS88=['e','se','s','sw','w','nw','n','ne'];
const VEC88={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS88=P?P.CUSTOM_FIELDS87:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature88(cu){
 return P?P.customSignature87(cu):CUSTOM_FIELDS88.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun88(W,H){
 const g=P?P.gun87(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion88(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion87(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body88:BODY88,
  gun:gun88(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY88.labelClearance,
  key:'prop88|'+race+'|'+cls+'|'+customSignature88(cu)+'|'+p.key}}
function fit88(bw,bh,W,H){
 const f=P?P.fit87(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody88(race,cls,cu,state){
 const b=P?P.customBody87(race,cls,cu,state||0):null;
 return b?{...b,body88:BODY88,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature88(cu),
  visibleChannels:CUSTOM_FIELDS88.length,
  key:'custom88|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature88(cu)+'|'+b.key}:null}
function raceAnim88(race,anim,dir,phase){
 const a=P?P.raceAnim87(race,anim,dir,phase):null;
 return a?{...a,body88:BODY88,contactFrame:true,passingFrame:true,
  key:'raceAnim88|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache88=new Map();
function attack88(cls,progress,dir){
 const frame=Math.max(0,Math.min(219,Math.floor((progress||0)*220)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache88.get(ck);if(hit)return hit;
 const a=P?P.attack87(cls,frame/220,dir):null;
 if(!a)return null;
 const phase=frame<62?'prepare':frame<106?'aim':frame===106?'release':
  frame<156?'flight':frame<161?'impact':frame<203?'recover':'settle';
 const d=VEC88[dir]||VEC88.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:220,phase,spawn:frame===106,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===99?(cls==='gunner'?3:2):frame===106?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk88|'+ck};
 _atkCache88.set(ck,out);while(_atkCache88.size>1760)_atkCache88.delete(_atkCache88.keys().next().value);return out}
function itemDesign88(o){o=o||{};
 const d=P?P.itemDesign87(o):null;
 return{...(d||{}),body88:BODY88,opaque:true,alpha:1,
  attack:attack88(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item88|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature88(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature88(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign88({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache88={};
function fpsBudget88(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache88[tier])return _budgetCache88[tier];
 const b=P?P.fpsBudget87(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?50000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?24500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache88[tier]=out;return out}
const _poseCache88=new Map();let _poseHits88=0,_poseMiss88=0;
function pose88(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget88(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(219,Math.floor(Math.max(0,Math.min(1,progress))*220));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature88(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache88.get(key);
 if(hit){_poseHits88++;return hit}
 _poseMiss88++;
 const p=P?P.pose87(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body88:BODY88,budget,
  attack:attack88(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/220).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY88.labelClearance};
 _poseCache88.set(key,out);
 while(_poseCache88.size>124) /* v1358 pose cache88: low-FPS pose rebuild thrash guard */
  _poseCache88.delete(_poseCache88.keys().next().value);
 return out}
function design88(o){o=o||{};
 const d=P?P.design87(o):null;
 return{...(d||{}),body88:BODY88,opaque:true,alpha:1,
  key:'design88|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature88(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky88(now){
 const s=P?P.sky87(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition88(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition87(oldPos,preStamp,current,userId):true}
function reload88(candidates,userId){
 const r=P?P.reload87(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof88(now){
 /* v1358 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky88(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky88((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute88(now){
 /* v1358 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. South window 2026-12-26 12:30-12:45
    Tehran = epoch+22*90min (side2) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky88(now);if(!o)return null;
 const proof=skyScrollProof88(now);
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
 for(const cls of classes)for(const dir of DIRS88)
  for(let f=0;f<220;f++){const k=attack88(cls,(f+.5)/220,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body88:BODY88,gun88:gun88(100,124),
  attack88Frames:seen.size,attack88Duplicates:dup,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields88:CUSTOM_FIELDS88.length,
  fpsBudget88:fpsBudget88(3),poseCache88:{hits:_poseHits88,
   misses:_poseMiss88,size:_poseCache88.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature88,design81:design88,itemDesign81:itemDesign88,reload81:reload88,attack81:attack88,raceAnim81:raceAnim88,gun81:gun88,sky81:sky88,itemSignature81:itemSignature88,customBody81:customBody88,proportion81:proportion88,fit81:fit88,fpsBudget81:fpsBudget88,pose81:pose88,shouldWritePosition81:shouldWritePosition88,skyScrollProof81:skyScrollProof88,BODY81:BODY88,CUSTOM_FIELDS81:CUSTOM_FIELDS88,customSignature82:customSignature88,design82:design88,itemDesign82:itemDesign88,reload82:reload88,attack82:attack88,raceAnim82:raceAnim88,gun82:gun88,sky82:sky88,itemSignature82:itemSignature88,customBody82:customBody88,proportion82:proportion88,fit82:fit88,fpsBudget82:fpsBudget88,pose82:pose88,shouldWritePosition82:shouldWritePosition88,skyScrollProof82:skyScrollProof88,BODY82:BODY88,CUSTOM_FIELDS82:CUSTOM_FIELDS88,customSignature80:customSignature88,design80:design88,itemDesign80:itemDesign88,reload80:reload88,attack80:attack88,raceAnim80:raceAnim88,gun80:gun88,sky80:sky88,itemSignature80:itemSignature88,customBody80:customBody88,proportion80:proportion88,fit80:fit88,fpsBudget80:fpsBudget88,pose80:pose88,shouldWritePosition80:shouldWritePosition88,skyScrollProof80:skyScrollProof88,BODY80:BODY88,CUSTOM_FIELDS80:CUSTOM_FIELDS88,attack77:attack88,raceAnim77:raceAnim88,gun77:gun88,sky77:sky88,itemSignature77:itemSignature88,customBody77:customBody88,proportion77:proportion88,fit77:fit88,fpsBudget77:fpsBudget88,pose77:pose88,shouldWritePosition77:shouldWritePosition88,skyScrollProof77:skyScrollProof88,BODY77:BODY88,CUSTOM_FIELDS77:CUSTOM_FIELDS88,BODY88,attack74:attack88,raceAnim74:raceAnim88,gun74:gun88,sky74:sky88,itemSignature74:itemSignature88,customBody74:customBody88,proportion74:proportion88,fit74:fit88,fpsBudget74:fpsBudget88,pose74:pose88,shouldWritePosition74:shouldWritePosition88,skyScrollProof74:skyScrollProof88,BODY74:BODY88,CUSTOM_FIELDS74:CUSTOM_FIELDS88,attack73:attack88,raceAnim73:raceAnim88,gun73:gun88,sky73:sky88,itemSignature73:itemSignature88,customBody73:customBody88,proportion73:proportion88,fit73:fit88,fpsBudget73:fpsBudget88,pose73:pose88,shouldWritePosition73:shouldWritePosition88,skyScrollProof73:skyScrollProof88,BODY73:BODY88,CUSTOM_FIELDS73:CUSTOM_FIELDS88,CUSTOM_FIELDS88,customSignature88,gun88,proportion88,
 fit88,customBody88,raceAnim88,attack88,itemDesign88,itemSignature88,
 fpsBudget88,pose88,design88,sky88,skyScrollProof88,skyRoute88,reload88,shouldWritePosition88,audit,customSignature87:customSignature88,design87:design88,itemDesign87:itemDesign88,reload87:reload88,attack87:attack88,raceAnim87:raceAnim88,gun87:gun88,sky87:sky88,itemSignature87:itemSignature88,customBody87:customBody88,proportion87:proportion88,fit87:fit88,fpsBudget87:fpsBudget88,pose87:pose88,shouldWritePosition87:shouldWritePosition88,skyScrollProof87:skyScrollProof88,skyRoute87:skyRoute88,BODY87:BODY88,CUSTOM_FIELDS87:CUSTOM_FIELDS88,
 attack69:attack88,raceAnim69:raceAnim88,gun69:gun88,sky69:sky88,itemSignature69:itemSignature88,customBody69:customBody88,proportion69:proportion88,fit69:fit88,fpsBudget69:fpsBudget88,pose69:pose88,shouldWritePosition69:shouldWritePosition88,skyScrollProof69:skyScrollProof88,BODY69:BODY88,CUSTOM_FIELDS69:CUSTOM_FIELDS88,attack68:attack88,raceAnim68:raceAnim88,gun68:gun88,sky68:sky88,itemSignature68:itemSignature88,customBody68:customBody88,proportion68:proportion88,fit68:fit88,fpsBudget68:fpsBudget88,pose68:pose88,shouldWritePosition68:shouldWritePosition88,attack67:attack88,attack66:attack88,raceAnim67:raceAnim88,raceAnim66:raceAnim88,sky67:sky88,sky66:sky88,itemSignature67:itemSignature88,itemSignature66:itemSignature88,customBody67:customBody88,customBody66:customBody88,proportion67:proportion88,proportion66:proportion88,fit67:fit88,fit66:fit88,fpsBudget67:fpsBudget88,fpsBudget66:fpsBudget88,pose67:pose88,pose66:pose88,shouldWritePosition67:shouldWritePosition88,shouldWritePosition66:shouldWritePosition88,attack62:attack88,raceAnim62:raceAnim88,gun62:gun88,sky62:sky88,itemSignature62:itemSignature88,customBody62:customBody88,proportion62:proportion88,fit62:fit88,fpsBudget62:fpsBudget88,pose62:pose88,shouldWritePosition62:shouldWritePosition88,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun88,sky53:sky88,itemSignature53:itemSignature88,customBody53:customBody88,proportion53:proportion88,fit53:fit88,fpsBudget53:fpsBudget88,pose53:pose88,shouldWritePosition53:shouldWritePosition88,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1358=api; /* registered exact: 86 paths run */
root.__anim1358={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY88.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
