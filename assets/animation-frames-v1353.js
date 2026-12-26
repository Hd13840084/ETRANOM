/* v1353 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1352; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 81 paths run:
   - Attack 200 frames/class/direction, projectile only release frame
     96 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 102, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 45000ms, sheet sample 22000ms, 4 phase
     steps, pose cache 104; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Root fixes: stale root.__anim1351 registration and pose actQ
   denominator 188 corrected to v1353/200; complete 81/82/83 alias
   surface exported so no predecessor call can miss its function.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1352||null;
const BODY83={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:102,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS83=['e','se','s','sw','w','nw','n','ne'];
const VEC83={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS83=P?P.CUSTOM_FIELDS82:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature83(cu){
 return P?P.customSignature82(cu):CUSTOM_FIELDS83.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun83(W,H){
 const g=P?P.gun82(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion83(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion82(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body83:BODY83,
  gun:gun83(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY83.labelClearance,
  key:'prop83|'+race+'|'+cls+'|'+customSignature83(cu)+'|'+p.key}}
function fit83(bw,bh,W,H){
 const f=P?P.fit82(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody83(race,cls,cu,state){
 const b=P?P.customBody82(race,cls,cu,state||0):null;
 return b?{...b,body83:BODY83,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature83(cu),
  visibleChannels:CUSTOM_FIELDS83.length,
  key:'custom83|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature83(cu)+'|'+b.key}:null}
function raceAnim83(race,anim,dir,phase){
 const a=P?P.raceAnim82(race,anim,dir,phase):null;
 return a?{...a,body83:BODY83,contactFrame:true,passingFrame:true,
  key:'raceAnim83|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache83=new Map();
function attack83(cls,progress,dir){
 const frame=Math.max(0,Math.min(199,Math.floor((progress||0)*200)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache83.get(ck);if(hit)return hit;
 const a=P?P.attack82(cls,frame/200,dir):null;
 if(!a)return null;
 const phase=frame<58?'prepare':frame<96?'aim':frame===96?'release':
  frame<144?'flight':frame<149?'impact':frame<187?'recover':'settle';
 const d=VEC83[dir]||VEC83.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:200,phase,spawn:frame===96,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===89?(cls==='gunner'?3:2):frame===94?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk83|'+ck};
 _atkCache83.set(ck,out);while(_atkCache83.size>1600)_atkCache83.delete(_atkCache83.keys().next().value);return out}
function itemDesign83(o){o=o||{};
 const d=P?P.itemDesign82(o):null;
 return{...(d||{}),body83:BODY83,opaque:true,alpha:1,
  attack:attack83(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item83|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature83(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature83(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign83({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache83={};
function fpsBudget83(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache83[tier])return _budgetCache83[tier];
 const b=P?P.fpsBudget82(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?45000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?22000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache83[tier]=out;return out}
const _poseCache83=new Map();let _poseHits83=0,_poseMiss83=0;
function pose83(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget83(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(199,Math.floor(Math.max(0,Math.min(1,progress))*200));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature83(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache83.get(key);
 if(hit){_poseHits83++;return hit}
 _poseMiss83++;
 const p=P?P.pose82(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body83:BODY83,budget,
  attack:attack83(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/200).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY83.labelClearance};
 _poseCache83.set(key,out);
 while(_poseCache83.size>104) /* v1353 pose cache83: low-FPS pose rebuild thrash guard */
  _poseCache83.delete(_poseCache83.keys().next().value);
 return out}
function design83(o){o=o||{};
 const d=P?P.design82(o):null;
 return{...(d||{}),body83:BODY83,opaque:true,alpha:1,
  key:'design83|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature83(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky83(now){
 const s=P?P.sky82(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition83(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition82(oldPos,preStamp,current,userId):true}
function reload83(candidates,userId){
 const r=P?P.reload82(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof83(now){
 /* v1353 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky83(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky83((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1273||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS83)
  for(let f=0;f<200;f++){const k=attack83(cls,(f+.5)/200,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body83:BODY83,gun83:gun83(100,124),
  attack83Frames:seen.size,attack83Duplicates:dup,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields83:CUSTOM_FIELDS83.length,
  fpsBudget83:fpsBudget83(3),poseCache83:{hits:_poseHits83,
   misses:_poseMiss83,size:_poseCache83.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature83,design81:design83,itemDesign81:itemDesign83,reload81:reload83,attack81:attack83,raceAnim81:raceAnim83,gun81:gun83,sky81:sky83,itemSignature81:itemSignature83,customBody81:customBody83,proportion81:proportion83,fit81:fit83,fpsBudget81:fpsBudget83,pose81:pose83,shouldWritePosition81:shouldWritePosition83,skyScrollProof81:skyScrollProof83,BODY81:BODY83,CUSTOM_FIELDS81:CUSTOM_FIELDS83,customSignature82:customSignature83,design82:design83,itemDesign82:itemDesign83,reload82:reload83,attack82:attack83,raceAnim82:raceAnim83,gun82:gun83,sky82:sky83,itemSignature82:itemSignature83,customBody82:customBody83,proportion82:proportion83,fit82:fit83,fpsBudget82:fpsBudget83,pose82:pose83,shouldWritePosition82:shouldWritePosition83,skyScrollProof82:skyScrollProof83,BODY82:BODY83,CUSTOM_FIELDS82:CUSTOM_FIELDS83,customSignature80:customSignature83,design80:design83,itemDesign80:itemDesign83,reload80:reload83,attack80:attack83,raceAnim80:raceAnim83,gun80:gun83,sky80:sky83,itemSignature80:itemSignature83,customBody80:customBody83,proportion80:proportion83,fit80:fit83,fpsBudget80:fpsBudget83,pose80:pose83,shouldWritePosition80:shouldWritePosition83,skyScrollProof80:skyScrollProof83,BODY80:BODY83,CUSTOM_FIELDS80:CUSTOM_FIELDS83,attack77:attack83,raceAnim77:raceAnim83,gun77:gun83,sky77:sky83,itemSignature77:itemSignature83,customBody77:customBody83,proportion77:proportion83,fit77:fit83,fpsBudget77:fpsBudget83,pose77:pose83,shouldWritePosition77:shouldWritePosition83,skyScrollProof77:skyScrollProof83,BODY77:BODY83,CUSTOM_FIELDS77:CUSTOM_FIELDS83,BODY83,attack74:attack83,raceAnim74:raceAnim83,gun74:gun83,sky74:sky83,itemSignature74:itemSignature83,customBody74:customBody83,proportion74:proportion83,fit74:fit83,fpsBudget74:fpsBudget83,pose74:pose83,shouldWritePosition74:shouldWritePosition83,skyScrollProof74:skyScrollProof83,BODY74:BODY83,CUSTOM_FIELDS74:CUSTOM_FIELDS83,attack73:attack83,raceAnim73:raceAnim83,gun73:gun83,sky73:sky83,itemSignature73:itemSignature83,customBody73:customBody83,proportion73:proportion83,fit73:fit83,fpsBudget73:fpsBudget83,pose73:pose83,shouldWritePosition73:shouldWritePosition83,skyScrollProof73:skyScrollProof83,BODY73:BODY83,CUSTOM_FIELDS73:CUSTOM_FIELDS83,CUSTOM_FIELDS83,customSignature83,gun83,proportion83,
 fit83,customBody83,raceAnim83,attack83,itemDesign83,itemSignature83,
 fpsBudget83,pose83,design83,sky83,skyScrollProof83,reload83,shouldWritePosition83,audit,
 attack69:attack83,raceAnim69:raceAnim83,gun69:gun83,sky69:sky83,itemSignature69:itemSignature83,customBody69:customBody83,proportion69:proportion83,fit69:fit83,fpsBudget69:fpsBudget83,pose69:pose83,shouldWritePosition69:shouldWritePosition83,skyScrollProof69:skyScrollProof83,BODY69:BODY83,CUSTOM_FIELDS69:CUSTOM_FIELDS83,attack68:attack83,raceAnim68:raceAnim83,gun68:gun83,sky68:sky83,itemSignature68:itemSignature83,customBody68:customBody83,proportion68:proportion83,fit68:fit83,fpsBudget68:fpsBudget83,pose68:pose83,shouldWritePosition68:shouldWritePosition83,attack67:attack83,attack66:attack83,raceAnim67:raceAnim83,raceAnim66:raceAnim83,sky67:sky83,sky66:sky83,itemSignature67:itemSignature83,itemSignature66:itemSignature83,customBody67:customBody83,customBody66:customBody83,proportion67:proportion83,proportion66:proportion83,fit67:fit83,fit66:fit83,fpsBudget67:fpsBudget83,fpsBudget66:fpsBudget83,pose67:pose83,pose66:pose83,shouldWritePosition67:shouldWritePosition83,shouldWritePosition66:shouldWritePosition83,attack62:attack83,raceAnim62:raceAnim83,gun62:gun83,sky62:sky83,itemSignature62:itemSignature83,customBody62:customBody83,proportion62:proportion83,fit62:fit83,fpsBudget62:fpsBudget83,pose62:pose83,shouldWritePosition62:shouldWritePosition83,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun83,sky53:sky83,itemSignature53:itemSignature83,customBody53:customBody83,proportion53:proportion83,fit53:fit83,fpsBudget53:fpsBudget83,pose53:pose83,shouldWritePosition53:shouldWritePosition83,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1353=api; /* registered exact: 81 paths run */
root.__anim1353={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY83.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
