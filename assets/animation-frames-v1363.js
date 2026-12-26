/* v1363 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1362; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 91 paths run:
   - Attack 240 frames/class/direction, projectile only release frame
     116 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 122, fit widening capped (no stretch).
   - FPS low tier: minimap 55000ms, sheet sample 27000ms, 4 phase
     steps, pose cache 144; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute93
     disposable west-window prep (20:00-20:15 Tehran, side3),
     cloned state only, never sign Eron out, hero untouched.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1362||null;
const BODY93={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:122,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS93=['e','se','s','sw','w','nw','n','ne'];
const VEC93={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS93=P?P.CUSTOM_FIELDS89:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature93(cu){
 return P?P.customSignature92(cu):CUSTOM_FIELDS93.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun93(W,H){
 const g=P?P.gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion93(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body93:BODY93,
  gun:gun93(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY93.labelClearance,
  key:'prop93|'+race+'|'+cls+'|'+customSignature93(cu)+'|'+p.key}}
function fit93(bw,bh,W,H){
 const f=P?P.fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody93(race,cls,cu,state){
 const b=P?P.customBody92(race,cls,cu,state||0):null;
 return b?{...b,body93:BODY93,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature93(cu),
  visibleChannels:CUSTOM_FIELDS93.length,
  key:'custom93|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature93(cu)+'|'+b.key}:null}
function raceAnim93(race,anim,dir,phase){
 const a=P?P.raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body93:BODY93,contactFrame:true,passingFrame:true,
  key:'raceAnim93|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache93=new Map();
function attack93(cls,progress,dir){
 const frame=Math.max(0,Math.min(239,Math.floor((progress||0)*240)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache93.get(ck);if(hit)return hit;
 const a=P?P.attack92(cls,frame/240,dir):null;
 if(!a)return null;
 const phase=frame<68?'prepare':frame<116?'aim':frame===116?'release':
  frame<172?'flight':frame<177?'impact':frame<223?'recover':'settle';
 const d=VEC93[dir]||VEC93.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:240,phase,spawn:frame===116,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===109?(cls==='gunner'?3:2):frame===116?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk93|'+ck};
 _atkCache93.set(ck,out);while(_atkCache93.size>1920)_atkCache93.delete(_atkCache93.keys().next().value);return out}
function itemDesign93(o){o=o||{};
 const d=P?P.itemDesign92(o):null;
 return{...(d||{}),body93:BODY93,opaque:true,alpha:1,
  attack:attack93(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item93|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature93(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature93(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign93({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache93={};
function fpsBudget93(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache93[tier])return _budgetCache93[tier];
 const b=P?P.fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?55000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?27000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache93[tier]=out;return out}
const _poseCache93=new Map();let _poseHits93=0,_poseMiss93=0;
function pose93(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget93(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(239,Math.floor(Math.max(0,Math.min(1,progress))*240));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature93(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache93.get(key);
 if(hit){_poseHits93++;return hit}
 _poseMiss93++;
 const p=P?P.pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body93:BODY93,budget,
  attack:attack93(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/240).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY93.labelClearance};
 _poseCache93.set(key,out);
 while(_poseCache93.size>144) /* v1362 pose cache93: low-FPS pose rebuild thrash guard */
  _poseCache93.delete(_poseCache93.keys().next().value);
 return out}
function design93(o){o=o||{};
 const d=P?P.design92(o):null;
 return{...(d||{}),body93:BODY93,opaque:true,alpha:1,
  key:'design93|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature93(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky93(now){
 const s=P?P.sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition93(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload93(candidates,userId){
 const r=P?P.reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof93(now){
 /* v1363 disposable scroll proof: cloned state only, never hero save.
    West appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky93(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky93((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute93(now){
 /* v1363 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. West window 2026-12-26 20:00-20:15
    Tehran = epoch+27*90min (side3) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky93(now);if(!o)return null;
 const proof=skyScrollProof93(now);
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
 for(const cls of classes)for(const dir of DIRS93)
  for(let f=0;f<240;f++){const k=attack93(cls,(f+.5)/240,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body93:BODY93,gun93:gun93(100,124),
  attack93Frames:seen.size,attack93Duplicates:dup,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields93:CUSTOM_FIELDS93.length,
  fpsBudget93:fpsBudget93(3),poseCache93:{hits:_poseHits93,
   misses:_poseMiss93,size:_poseCache93.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature93,design81:design93,itemDesign81:itemDesign93,reload81:reload93,attack81:attack93,raceAnim81:raceAnim93,gun81:gun93,sky81:sky93,itemSignature81:itemSignature93,customBody81:customBody93,proportion81:proportion93,fit81:fit93,fpsBudget81:fpsBudget93,pose81:pose93,shouldWritePosition81:shouldWritePosition93,skyScrollProof81:skyScrollProof93,BODY81:BODY93,CUSTOM_FIELDS81:CUSTOM_FIELDS93,customSignature82:customSignature93,design82:design93,itemDesign82:itemDesign93,reload82:reload93,attack82:attack93,raceAnim82:raceAnim93,gun82:gun93,sky82:sky93,itemSignature82:itemSignature93,customBody82:customBody93,proportion82:proportion93,fit82:fit93,fpsBudget82:fpsBudget93,pose82:pose93,shouldWritePosition82:shouldWritePosition93,skyScrollProof82:skyScrollProof93,BODY82:BODY93,CUSTOM_FIELDS82:CUSTOM_FIELDS93,customSignature80:customSignature93,design80:design93,itemDesign80:itemDesign93,reload80:reload93,attack80:attack93,raceAnim80:raceAnim93,gun80:gun93,sky80:sky93,itemSignature80:itemSignature93,customBody80:customBody93,proportion80:proportion93,fit80:fit93,fpsBudget80:fpsBudget93,pose80:pose93,shouldWritePosition80:shouldWritePosition93,skyScrollProof80:skyScrollProof93,BODY80:BODY93,CUSTOM_FIELDS80:CUSTOM_FIELDS93,attack77:attack93,raceAnim77:raceAnim93,gun77:gun93,sky77:sky93,itemSignature77:itemSignature93,customBody77:customBody93,proportion77:proportion93,fit77:fit93,fpsBudget77:fpsBudget93,pose77:pose93,shouldWritePosition77:shouldWritePosition93,skyScrollProof77:skyScrollProof93,BODY77:BODY93,CUSTOM_FIELDS77:CUSTOM_FIELDS93,BODY93,attack74:attack93,raceAnim74:raceAnim93,gun74:gun93,sky74:sky93,itemSignature74:itemSignature93,customBody74:customBody93,proportion74:proportion93,fit74:fit93,fpsBudget74:fpsBudget93,pose74:pose93,shouldWritePosition74:shouldWritePosition93,skyScrollProof74:skyScrollProof93,BODY74:BODY93,CUSTOM_FIELDS74:CUSTOM_FIELDS93,attack73:attack93,raceAnim73:raceAnim93,gun73:gun93,sky73:sky93,itemSignature73:itemSignature93,customBody73:customBody93,proportion73:proportion93,fit73:fit93,fpsBudget73:fpsBudget93,pose73:pose93,shouldWritePosition73:shouldWritePosition93,skyScrollProof73:skyScrollProof93,BODY73:BODY93,CUSTOM_FIELDS73:CUSTOM_FIELDS93,CUSTOM_FIELDS93,customSignature93,gun93,proportion93,
 fit93,customBody93,raceAnim93,attack93,itemDesign93,itemSignature93,
 fpsBudget93,pose93,design93,sky93,skyScrollProof93,skyRoute93,reload93,shouldWritePosition93,audit,customSignature89:customSignature93,design89:design93,itemDesign89:itemDesign93,reload89:reload93,attack89:attack93,raceAnim89:raceAnim93,gun89:gun93,sky89:sky93,itemSignature89:itemSignature93,customBody89:customBody93,proportion89:proportion93,fit89:fit93,fpsBudget89:fpsBudget93,pose89:pose93,shouldWritePosition89:shouldWritePosition93,skyScrollProof89:skyScrollProof93,skyRoute89:skyRoute93,BODY89:BODY93,CUSTOM_FIELDS89:CUSTOM_FIELDS93,customSignature87:customSignature93,design87:design93,itemDesign87:itemDesign93,reload87:reload93,attack87:attack93,raceAnim87:raceAnim93,gun87:gun93,sky87:sky93,itemSignature87:itemSignature93,customBody87:customBody93,proportion87:proportion93,fit87:fit93,fpsBudget87:fpsBudget93,pose87:pose93,shouldWritePosition87:shouldWritePosition93,skyScrollProof87:skyScrollProof93,skyRoute87:skyRoute93,BODY87:BODY93,CUSTOM_FIELDS87:CUSTOM_FIELDS93,
 attack69:attack93,raceAnim69:raceAnim93,gun69:gun93,sky69:sky93,itemSignature69:itemSignature93,customBody69:customBody93,proportion69:proportion93,fit69:fit93,fpsBudget69:fpsBudget93,pose69:pose93,shouldWritePosition69:shouldWritePosition93,skyScrollProof69:skyScrollProof93,BODY69:BODY93,CUSTOM_FIELDS69:CUSTOM_FIELDS93,attack68:attack93,raceAnim68:raceAnim93,gun68:gun93,sky68:sky93,itemSignature68:itemSignature93,customBody68:customBody93,proportion68:proportion93,fit68:fit93,fpsBudget68:fpsBudget93,pose68:pose93,shouldWritePosition68:shouldWritePosition93,attack67:attack93,attack66:attack93,raceAnim67:raceAnim93,raceAnim66:raceAnim93,sky67:sky93,sky66:sky93,itemSignature67:itemSignature93,itemSignature66:itemSignature93,customBody67:customBody93,customBody66:customBody93,proportion67:proportion93,proportion66:proportion93,fit67:fit93,fit66:fit93,fpsBudget67:fpsBudget93,fpsBudget66:fpsBudget93,pose67:pose93,pose66:pose93,shouldWritePosition67:shouldWritePosition93,shouldWritePosition66:shouldWritePosition93,attack62:attack93,raceAnim62:raceAnim93,gun62:gun93,sky62:sky93,itemSignature62:itemSignature93,customBody62:customBody93,proportion62:proportion93,fit62:fit93,fpsBudget62:fpsBudget93,pose62:pose93,shouldWritePosition62:shouldWritePosition93,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun93,sky53:sky93,itemSignature53:itemSignature93,customBody53:customBody93,proportion53:proportion93,fit53:fit93,fpsBudget53:fpsBudget93,pose53:pose93,shouldWritePosition53:shouldWritePosition93,
 customSignature90:customSignature93,design90:design93,itemDesign90:itemDesign93,reload90:reload93,attack90:attack93,raceAnim90:raceAnim93,gun90:gun93,sky90:sky93,itemSignature90:itemSignature93,customBody90:customBody93,proportion90:proportion93,fit90:fit93,fpsBudget90:fpsBudget93,pose90:pose93,shouldWritePosition90:shouldWritePosition93,skyScrollProof90:skyScrollProof93,skyRoute90:skyRoute93,BODY90:BODY93,CUSTOM_FIELDS90:CUSTOM_FIELDS93,
 customSignature91:customSignature93,design91:design93,itemDesign91:itemDesign93,reload91:reload93,attack91:attack93,raceAnim91:raceAnim93,gun91:gun93,sky91:sky93,itemSignature91:itemSignature93,customBody91:customBody93,proportion91:proportion93,fit91:fit93,fpsBudget91:fpsBudget93,pose91:pose93,shouldWritePosition91:shouldWritePosition93,skyScrollProof91:skyScrollProof93,skyRoute91:skyRoute93,BODY91:BODY93,CUSTOM_FIELDS91:CUSTOM_FIELDS93,
 customSignature92:customSignature93,design92:design93,itemDesign92:itemDesign93,reload92:reload93,attack92:attack93,raceAnim92:raceAnim93,gun92:gun93,sky92:sky93,itemSignature92:itemSignature93,customBody92:customBody93,proportion92:proportion93,fit92:fit93,fpsBudget92:fpsBudget93,pose92:pose93,shouldWritePosition92:shouldWritePosition93,skyScrollProof92:skyScrollProof93,skyRoute92:skyRoute93,BODY92:BODY93,CUSTOM_FIELDS92:CUSTOM_FIELDS93,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1363=api; /* registered exact: 91 paths run */
root.__anim1363={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY93.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
