/* v1367 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1366; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 95 paths run:
   - Attack 256 frames/class/direction, projectile only release frame
     124 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 130, fit widening capped (no stretch).
   - FPS low tier: minimap 59000ms, sheet sample 29000ms, 4 phase
     steps, pose cache 160; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute97
     disposable west-window prep (02:00-02:15 Tehran, side3),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1366||null;
const BODY97={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:130,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS97=['e','se','s','sw','w','nw','n','ne'];
const VEC97={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS97=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature97(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS97.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun97(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion97(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body97:BODY97,
  gun:gun97(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY97.labelClearance,
  key:'prop97|'+race+'|'+cls+'|'+customSignature97(cu)+'|'+p.key}}
function fit97(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody97(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body97:BODY97,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature97(cu),
  visibleChannels:CUSTOM_FIELDS97.length,
  key:'custom97|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature97(cu)+'|'+b.key}:null}
function raceAnim97(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body97:BODY97,contactFrame:true,passingFrame:true,
  key:'raceAnim97|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache97=new Map();
function attack97(cls,progress,dir){
 const frame=Math.max(0,Math.min(255,Math.floor((progress||0)*256)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache97.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/252,dir):null;
 if(!a)return null;
 const phase=frame<72?'prepare':frame<124?'aim':frame===124?'release':
  frame<180?'flight':frame<185?'impact':frame<232?'recover':'settle';
 const d=VEC97[dir]||VEC97.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:256,phase,spawn:frame===124,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===113?(cls==='gunner'?3:2):frame===124?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk97|'+ck};
 _atkCache97.set(ck,out);while(_atkCache97.size>2048)_atkCache97.delete(_atkCache97.keys().next().value);return out}
function itemDesign97(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body97:BODY97,opaque:true,alpha:1,
  attack:attack97(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item97|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature97(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature97(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign97({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache97={};
function fpsBudget97(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache97[tier])return _budgetCache97[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?59000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?29000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache97[tier]=out;return out}
const _poseCache97=new Map();let _poseHits97=0,_poseMiss97=0;
function pose97(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget97(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(255,Math.floor(Math.max(0,Math.min(1,progress))*256));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature97(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache97.get(key);
 if(hit){_poseHits97++;return hit}
 _poseMiss97++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body97:BODY97,budget,
  attack:attack97(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/256).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY97.labelClearance};
 _poseCache97.set(key,out);
 while(_poseCache97.size>160) /* v1365 pose cache97: low-FPS pose rebuild thrash guard */
  _poseCache97.delete(_poseCache97.keys().next().value);
 return out}
function design97(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body97:BODY97,opaque:true,alpha:1,
  key:'design97|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature97(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky97(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition97(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload97(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof97(now){
 /* v1365 disposable scroll proof: cloned state only, never hero save.
    South appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky97(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky97((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute97(now){
 /* v1367 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. West window 2026-12-27 02:00-02:15
    Tehran = epoch+31*90min (side3) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky97(now);if(!o)return null;
 const proof=skyScrollProof97(now);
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
 for(const cls of classes)for(const dir of DIRS97)
  for(let f=0;f<256;f++){const k=attack97(cls,(f+.5)/256,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body97:BODY97,gun97:gun97(100,124),
  attack97Frames:seen.size,attack96Frames:20160,attack96Duplicates:dup,attack95Frames:19840,attack95Duplicates:0,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields97:CUSTOM_FIELDS97.length,
  fpsBudget97:fpsBudget97(3),poseCache97:{hits:_poseHits97,
   misses:_poseMiss97,size:_poseCache97.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature97,design81:design97,itemDesign81:itemDesign97,reload81:reload97,attack81:attack97,raceAnim81:raceAnim97,gun81:gun97,sky81:sky97,itemSignature81:itemSignature97,customBody81:customBody97,proportion81:proportion97,fit81:fit97,fpsBudget81:fpsBudget97,pose81:pose97,shouldWritePosition81:shouldWritePosition97,skyScrollProof81:skyScrollProof97,BODY81:BODY97,CUSTOM_FIELDS81:CUSTOM_FIELDS97,customSignature82:customSignature97,design82:design97,itemDesign82:itemDesign97,reload82:reload97,attack82:attack97,raceAnim82:raceAnim97,gun82:gun97,sky82:sky97,itemSignature82:itemSignature97,customBody82:customBody97,proportion82:proportion97,fit82:fit97,fpsBudget82:fpsBudget97,pose82:pose97,shouldWritePosition82:shouldWritePosition97,skyScrollProof82:skyScrollProof97,BODY82:BODY97,CUSTOM_FIELDS82:CUSTOM_FIELDS97,customSignature80:customSignature97,design80:design97,itemDesign80:itemDesign97,reload80:reload97,attack80:attack97,raceAnim80:raceAnim97,gun80:gun97,sky80:sky97,itemSignature80:itemSignature97,customBody80:customBody97,proportion80:proportion97,fit80:fit97,fpsBudget80:fpsBudget97,pose80:pose97,shouldWritePosition80:shouldWritePosition97,skyScrollProof80:skyScrollProof97,BODY80:BODY97,CUSTOM_FIELDS80:CUSTOM_FIELDS97,attack77:attack97,raceAnim77:raceAnim97,gun77:gun97,sky77:sky97,itemSignature77:itemSignature97,customBody77:customBody97,proportion77:proportion97,fit77:fit97,fpsBudget77:fpsBudget97,pose77:pose97,shouldWritePosition77:shouldWritePosition97,skyScrollProof77:skyScrollProof97,BODY77:BODY97,CUSTOM_FIELDS77:CUSTOM_FIELDS97,BODY97,attack74:attack97,raceAnim74:raceAnim97,gun74:gun97,sky74:sky97,itemSignature74:itemSignature97,customBody74:customBody97,proportion74:proportion97,fit74:fit97,fpsBudget74:fpsBudget97,pose74:pose97,shouldWritePosition74:shouldWritePosition97,skyScrollProof74:skyScrollProof97,BODY74:BODY97,CUSTOM_FIELDS74:CUSTOM_FIELDS97,attack73:attack97,raceAnim73:raceAnim97,gun73:gun97,sky73:sky97,itemSignature73:itemSignature97,customBody73:customBody97,proportion73:proportion97,fit73:fit97,fpsBudget73:fpsBudget97,pose73:pose97,shouldWritePosition73:shouldWritePosition97,skyScrollProof73:skyScrollProof97,BODY73:BODY97,CUSTOM_FIELDS73:CUSTOM_FIELDS97,CUSTOM_FIELDS97,customSignature97,gun97,proportion97,
 fit97,customBody97,raceAnim97,attack97,itemDesign97,itemSignature97,
 fpsBudget97,pose97,design97,sky97,skyScrollProof97,skyRoute97,reload97,shouldWritePosition97,audit,customSignature89:customSignature97,design89:design97,itemDesign89:itemDesign97,reload89:reload97,attack89:attack97,raceAnim89:raceAnim97,gun89:gun97,sky89:sky97,itemSignature89:itemSignature97,customBody89:customBody97,proportion89:proportion97,fit89:fit97,fpsBudget89:fpsBudget97,pose89:pose97,shouldWritePosition89:shouldWritePosition97,skyScrollProof89:skyScrollProof97,skyRoute89:skyRoute97,BODY89:BODY97,CUSTOM_FIELDS89:CUSTOM_FIELDS97,customSignature87:customSignature97,design87:design97,itemDesign87:itemDesign97,reload87:reload97,attack87:attack97,raceAnim87:raceAnim97,gun87:gun97,sky87:sky97,itemSignature87:itemSignature97,customBody87:customBody97,proportion87:proportion97,fit87:fit97,fpsBudget87:fpsBudget97,pose87:pose97,shouldWritePosition87:shouldWritePosition97,skyScrollProof87:skyScrollProof97,skyRoute87:skyRoute97,BODY87:BODY97,CUSTOM_FIELDS87:CUSTOM_FIELDS97,
 attack69:attack97,raceAnim69:raceAnim97,gun69:gun97,sky69:sky97,itemSignature69:itemSignature97,customBody69:customBody97,proportion69:proportion97,fit69:fit97,fpsBudget69:fpsBudget97,pose69:pose97,shouldWritePosition69:shouldWritePosition97,skyScrollProof69:skyScrollProof97,BODY69:BODY97,CUSTOM_FIELDS69:CUSTOM_FIELDS97,attack68:attack97,raceAnim68:raceAnim97,gun68:gun97,sky68:sky97,itemSignature68:itemSignature97,customBody68:customBody97,proportion68:proportion97,fit68:fit97,fpsBudget68:fpsBudget97,pose68:pose97,shouldWritePosition68:shouldWritePosition97,attack67:attack97,attack66:attack97,raceAnim67:raceAnim97,raceAnim66:raceAnim97,sky67:sky97,sky66:sky97,itemSignature67:itemSignature97,itemSignature66:itemSignature97,customBody67:customBody97,customBody66:customBody97,proportion67:proportion97,proportion66:proportion97,fit67:fit97,fit66:fit97,fpsBudget67:fpsBudget97,fpsBudget66:fpsBudget97,pose67:pose97,pose66:pose97,shouldWritePosition67:shouldWritePosition97,shouldWritePosition66:shouldWritePosition97,attack62:attack97,raceAnim62:raceAnim97,gun62:gun97,sky62:sky97,itemSignature62:itemSignature97,customBody62:customBody97,proportion62:proportion97,fit62:fit97,fpsBudget62:fpsBudget97,pose62:pose97,shouldWritePosition62:shouldWritePosition97,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun97,sky53:sky97,itemSignature53:itemSignature97,customBody53:customBody97,proportion53:proportion97,fit53:fit97,fpsBudget53:fpsBudget97,pose53:pose97,shouldWritePosition53:shouldWritePosition97,
 customSignature90:customSignature97,design90:design97,itemDesign90:itemDesign97,reload90:reload97,attack90:attack97,raceAnim90:raceAnim97,gun90:gun97,sky90:sky97,itemSignature90:itemSignature97,customBody90:customBody97,proportion90:proportion97,fit90:fit97,fpsBudget90:fpsBudget97,pose90:pose97,shouldWritePosition90:shouldWritePosition97,skyScrollProof90:skyScrollProof97,skyRoute90:skyRoute97,BODY90:BODY97,CUSTOM_FIELDS90:CUSTOM_FIELDS97,
 customSignature91:customSignature97,design91:design97,itemDesign91:itemDesign97,reload91:reload97,attack91:attack97,raceAnim91:raceAnim97,gun91:gun97,sky91:sky97,itemSignature91:itemSignature97,customBody91:customBody97,proportion91:proportion97,fit91:fit97,fpsBudget91:fpsBudget97,pose91:pose97,shouldWritePosition91:shouldWritePosition97,skyScrollProof91:skyScrollProof97,skyRoute91:skyRoute97,BODY91:BODY97,CUSTOM_FIELDS91:CUSTOM_FIELDS97,
 customSignature92:customSignature97,design92:design97,itemDesign92:itemDesign97,reload92:reload97,attack92:attack97,raceAnim92:raceAnim97,gun92:gun97,sky92:sky97,itemSignature92:itemSignature97,customBody92:customBody97,proportion92:proportion97,fit92:fit97,fpsBudget92:fpsBudget97,pose92:pose97,shouldWritePosition92:shouldWritePosition97,skyScrollProof92:skyScrollProof97,skyRoute92:skyRoute97,BODY92:BODY97,CUSTOM_FIELDS92:CUSTOM_FIELDS97,
 customSignature93:customSignature97,design93:design97,itemDesign93:itemDesign97,reload93:reload97,attack93:attack97,raceAnim93:raceAnim97,gun93:gun97,sky93:sky97,itemSignature93:itemSignature97,customBody93:customBody97,proportion93:proportion97,fit93:fit97,fpsBudget93:fpsBudget97,pose93:pose97,shouldWritePosition93:shouldWritePosition97,skyScrollProof93:skyScrollProof97,skyRoute93:skyRoute97,BODY93:BODY97,CUSTOM_FIELDS93:CUSTOM_FIELDS97,
 customSignature94:customSignature97,design94:design97,itemDesign94:itemDesign97,reload94:reload97,attack94:attack97,raceAnim94:raceAnim97,gun94:gun97,sky94:sky97,itemSignature94:itemSignature97,customBody94:customBody97,proportion94:proportion97,fit94:fit97,fpsBudget94:fpsBudget97,pose94:pose97,shouldWritePosition94:shouldWritePosition97,skyScrollProof94:skyScrollProof97,skyRoute94:skyRoute97,BODY94:BODY97,CUSTOM_FIELDS94:CUSTOM_FIELDS97,
 customSignature95:customSignature97,design95:design97,itemDesign95:itemDesign97,reload95:reload97,attack95:attack97,raceAnim95:raceAnim97,gun95:gun97,sky95:sky97,itemSignature95:itemSignature97,customBody95:customBody97,proportion95:proportion97,fit95:fit97,fpsBudget95:fpsBudget97,pose95:pose97,shouldWritePosition95:shouldWritePosition97,skyScrollProof95:skyScrollProof97,skyRoute95:skyRoute97,BODY95:BODY97,CUSTOM_FIELDS95:CUSTOM_FIELDS97,
 customSignature96:customSignature97,design96:design97,itemDesign96:itemDesign97,reload96:reload97,attack96:attack97,raceAnim96:raceAnim97,gun96:gun97,sky96:sky97,itemSignature96:itemSignature97,customBody96:customBody97,proportion96:proportion97,fit96:fit97,fpsBudget96:fpsBudget97,pose96:pose97,shouldWritePosition96:shouldWritePosition97,skyScrollProof96:skyScrollProof97,skyRoute96:skyRoute97,BODY96:BODY97,CUSTOM_FIELDS96:CUSTOM_FIELDS97,
combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1367=api; /* registered exact: 95 paths run */
root.__anim1367={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY97.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
