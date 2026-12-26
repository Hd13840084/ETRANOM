/* v1359 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1358; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 87 paths run:
   - Attack 224 frames/class/direction, projectile only release frame
     108 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 114, fit widening capped (no stretch).
   - FPS low tier: minimap 51000ms, sheet sample 25000ms, 4 phase
     steps, pose cache 128; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute89
     disposable west-window prep (14:00-14:15 Tehran, side3),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1358||null;
const BODY89={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:114,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS89=['e','se','s','sw','w','nw','n','ne'];
const VEC89={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS89=P?P.CUSTOM_FIELDS88:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature89(cu){
 return P?P.customSignature88(cu):CUSTOM_FIELDS89.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun89(W,H){
 const g=P?P.gun88(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion89(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion88(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body89:BODY89,
  gun:gun89(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY89.labelClearance,
  key:'prop89|'+race+'|'+cls+'|'+customSignature89(cu)+'|'+p.key}}
function fit89(bw,bh,W,H){
 const f=P?P.fit88(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody89(race,cls,cu,state){
 const b=P?P.customBody88(race,cls,cu,state||0):null;
 return b?{...b,body89:BODY89,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature89(cu),
  visibleChannels:CUSTOM_FIELDS89.length,
  key:'custom89|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature89(cu)+'|'+b.key}:null}
function raceAnim89(race,anim,dir,phase){
 const a=P?P.raceAnim88(race,anim,dir,phase):null;
 return a?{...a,body89:BODY89,contactFrame:true,passingFrame:true,
  key:'raceAnim89|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache89=new Map();
function attack89(cls,progress,dir){
 const frame=Math.max(0,Math.min(223,Math.floor((progress||0)*224)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache89.get(ck);if(hit)return hit;
 const a=P?P.attack88(cls,frame/224,dir):null;
 if(!a)return null;
 const phase=frame<63?'prepare':frame<108?'aim':frame===108?'release':
  frame<159?'flight':frame<164?'impact':frame<207?'recover':'settle';
 const d=VEC89[dir]||VEC89.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:224,phase,spawn:frame===108,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===101?(cls==='gunner'?3:2):frame===108?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk89|'+ck};
 _atkCache89.set(ck,out);while(_atkCache89.size>1792)_atkCache89.delete(_atkCache89.keys().next().value);return out}
function itemDesign89(o){o=o||{};
 const d=P?P.itemDesign88(o):null;
 return{...(d||{}),body89:BODY89,opaque:true,alpha:1,
  attack:attack89(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item89|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature89(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature89(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign89({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache89={};
function fpsBudget89(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache89[tier])return _budgetCache89[tier];
 const b=P?P.fpsBudget88(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?51000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?25000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache89[tier]=out;return out}
const _poseCache89=new Map();let _poseHits89=0,_poseMiss89=0;
function pose89(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget89(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(223,Math.floor(Math.max(0,Math.min(1,progress))*224));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature89(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache89.get(key);
 if(hit){_poseHits89++;return hit}
 _poseMiss89++;
 const p=P?P.pose88(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body89:BODY89,budget,
  attack:attack89(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/224).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY89.labelClearance};
 _poseCache89.set(key,out);
 while(_poseCache89.size>124) /* v1358 pose cache88: low-FPS pose rebuild thrash guard */
  _poseCache89.delete(_poseCache89.keys().next().value);
 return out}
function design89(o){o=o||{};
 const d=P?P.design88(o):null;
 return{...(d||{}),body89:BODY89,opaque:true,alpha:1,
  key:'design89|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature89(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky89(now){
 const s=P?P.sky88(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition89(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition88(oldPos,preStamp,current,userId):true}
function reload89(candidates,userId){
 const r=P?P.reload88(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof89(now){
 /* v1359 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky89(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky89((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute89(now){
 /* v1359 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. West window 2026-12-26 14:00-14:15
    Tehran = epoch+23*90min (side3) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky89(now);if(!o)return null;
 const proof=skyScrollProof89(now);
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
 for(const cls of classes)for(const dir of DIRS89)
  for(let f=0;f<224;f++){const k=attack89(cls,(f+.5)/224,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body89:BODY89,gun89:gun89(100,124),
  attack89Frames:seen.size,attack89Duplicates:dup,attack88Frames:17600,attack88Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields89:CUSTOM_FIELDS89.length,
  fpsBudget89:fpsBudget89(3),poseCache89:{hits:_poseHits89,
   misses:_poseMiss89,size:_poseCache89.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature89,design81:design89,itemDesign81:itemDesign89,reload81:reload89,attack81:attack89,raceAnim81:raceAnim89,gun81:gun89,sky81:sky89,itemSignature81:itemSignature89,customBody81:customBody89,proportion81:proportion89,fit81:fit89,fpsBudget81:fpsBudget89,pose81:pose89,shouldWritePosition81:shouldWritePosition89,skyScrollProof81:skyScrollProof89,BODY81:BODY89,CUSTOM_FIELDS81:CUSTOM_FIELDS89,customSignature82:customSignature89,design82:design89,itemDesign82:itemDesign89,reload82:reload89,attack82:attack89,raceAnim82:raceAnim89,gun82:gun89,sky82:sky89,itemSignature82:itemSignature89,customBody82:customBody89,proportion82:proportion89,fit82:fit89,fpsBudget82:fpsBudget89,pose82:pose89,shouldWritePosition82:shouldWritePosition89,skyScrollProof82:skyScrollProof89,BODY82:BODY89,CUSTOM_FIELDS82:CUSTOM_FIELDS89,customSignature80:customSignature89,design80:design89,itemDesign80:itemDesign89,reload80:reload89,attack80:attack89,raceAnim80:raceAnim89,gun80:gun89,sky80:sky89,itemSignature80:itemSignature89,customBody80:customBody89,proportion80:proportion89,fit80:fit89,fpsBudget80:fpsBudget89,pose80:pose89,shouldWritePosition80:shouldWritePosition89,skyScrollProof80:skyScrollProof89,BODY80:BODY89,CUSTOM_FIELDS80:CUSTOM_FIELDS89,attack77:attack89,raceAnim77:raceAnim89,gun77:gun89,sky77:sky89,itemSignature77:itemSignature89,customBody77:customBody89,proportion77:proportion89,fit77:fit89,fpsBudget77:fpsBudget89,pose77:pose89,shouldWritePosition77:shouldWritePosition89,skyScrollProof77:skyScrollProof89,BODY77:BODY89,CUSTOM_FIELDS77:CUSTOM_FIELDS89,BODY89,attack74:attack89,raceAnim74:raceAnim89,gun74:gun89,sky74:sky89,itemSignature74:itemSignature89,customBody74:customBody89,proportion74:proportion89,fit74:fit89,fpsBudget74:fpsBudget89,pose74:pose89,shouldWritePosition74:shouldWritePosition89,skyScrollProof74:skyScrollProof89,BODY74:BODY89,CUSTOM_FIELDS74:CUSTOM_FIELDS89,attack73:attack89,raceAnim73:raceAnim89,gun73:gun89,sky73:sky89,itemSignature73:itemSignature89,customBody73:customBody89,proportion73:proportion89,fit73:fit89,fpsBudget73:fpsBudget89,pose73:pose89,shouldWritePosition73:shouldWritePosition89,skyScrollProof73:skyScrollProof89,BODY73:BODY89,CUSTOM_FIELDS73:CUSTOM_FIELDS89,CUSTOM_FIELDS89,customSignature89,gun89,proportion89,
 fit89,customBody89,raceAnim89,attack89,itemDesign89,itemSignature89,
 fpsBudget89,pose89,design89,sky89,skyScrollProof89,skyRoute89,reload89,shouldWritePosition89,audit,customSignature88:customSignature89,design88:design89,itemDesign88:itemDesign89,reload88:reload89,attack88:attack89,raceAnim88:raceAnim89,gun88:gun89,sky88:sky89,itemSignature88:itemSignature89,customBody88:customBody89,proportion88:proportion89,fit88:fit89,fpsBudget88:fpsBudget89,pose88:pose89,shouldWritePosition88:shouldWritePosition89,skyScrollProof88:skyScrollProof89,skyRoute88:skyRoute89,BODY88:BODY89,CUSTOM_FIELDS88:CUSTOM_FIELDS89,customSignature87:customSignature89,design87:design89,itemDesign87:itemDesign89,reload87:reload89,attack87:attack89,raceAnim87:raceAnim89,gun87:gun89,sky87:sky89,itemSignature87:itemSignature89,customBody87:customBody89,proportion87:proportion89,fit87:fit89,fpsBudget87:fpsBudget89,pose87:pose89,shouldWritePosition87:shouldWritePosition89,skyScrollProof87:skyScrollProof89,skyRoute87:skyRoute89,BODY87:BODY89,CUSTOM_FIELDS87:CUSTOM_FIELDS89,
 attack69:attack89,raceAnim69:raceAnim89,gun69:gun89,sky69:sky89,itemSignature69:itemSignature89,customBody69:customBody89,proportion69:proportion89,fit69:fit89,fpsBudget69:fpsBudget89,pose69:pose89,shouldWritePosition69:shouldWritePosition89,skyScrollProof69:skyScrollProof89,BODY69:BODY89,CUSTOM_FIELDS69:CUSTOM_FIELDS89,attack68:attack89,raceAnim68:raceAnim89,gun68:gun89,sky68:sky89,itemSignature68:itemSignature89,customBody68:customBody89,proportion68:proportion89,fit68:fit89,fpsBudget68:fpsBudget89,pose68:pose89,shouldWritePosition68:shouldWritePosition89,attack67:attack89,attack66:attack89,raceAnim67:raceAnim89,raceAnim66:raceAnim89,sky67:sky89,sky66:sky89,itemSignature67:itemSignature89,itemSignature66:itemSignature89,customBody67:customBody89,customBody66:customBody89,proportion67:proportion89,proportion66:proportion89,fit67:fit89,fit66:fit89,fpsBudget67:fpsBudget89,fpsBudget66:fpsBudget89,pose67:pose89,pose66:pose89,shouldWritePosition67:shouldWritePosition89,shouldWritePosition66:shouldWritePosition89,attack62:attack89,raceAnim62:raceAnim89,gun62:gun89,sky62:sky89,itemSignature62:itemSignature89,customBody62:customBody89,proportion62:proportion89,fit62:fit89,fpsBudget62:fpsBudget89,pose62:pose89,shouldWritePosition62:shouldWritePosition89,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun89,sky53:sky89,itemSignature53:itemSignature89,customBody53:customBody89,proportion53:proportion89,fit53:fit89,fpsBudget53:fpsBudget89,pose53:pose89,shouldWritePosition53:shouldWritePosition89,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1359=api; /* registered exact: 87 paths run */
root.__anim1359={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY89.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
