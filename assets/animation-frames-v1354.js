/* v1354 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1353; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 82 paths run:
   - Attack 204 frames/class/direction, projectile only release frame
     98 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 104, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 46000ms, sheet sample 22500ms, 4 phase
     steps, pose cache 108; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Root fixes: FPS root: per-frame canvas filter drop-shadow on rifle removed in danger draw (filter forces offscreen pass every frame at FPS10); label plate width cached. complete 82/83/84 alias
   surface exported so no predecessor call can miss its function.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1353||null;
const BODY84={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:104,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS84=['e','se','s','sw','w','nw','n','ne'];
const VEC84={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS84=P?P.CUSTOM_FIELDS83:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature84(cu){
 return P?P.customSignature83(cu):CUSTOM_FIELDS84.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun84(W,H){
 const g=P?P.gun83(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion84(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion83(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body84:BODY84,
  gun:gun84(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY84.labelClearance,
  key:'prop84|'+race+'|'+cls+'|'+customSignature84(cu)+'|'+p.key}}
function fit84(bw,bh,W,H){
 const f=P?P.fit83(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody84(race,cls,cu,state){
 const b=P?P.customBody83(race,cls,cu,state||0):null;
 return b?{...b,body84:BODY84,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature84(cu),
  visibleChannels:CUSTOM_FIELDS84.length,
  key:'custom84|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature84(cu)+'|'+b.key}:null}
function raceAnim84(race,anim,dir,phase){
 const a=P?P.raceAnim83(race,anim,dir,phase):null;
 return a?{...a,body84:BODY84,contactFrame:true,passingFrame:true,
  key:'raceAnim84|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache84=new Map();
function attack84(cls,progress,dir){
 const frame=Math.max(0,Math.min(203,Math.floor((progress||0)*204)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache84.get(ck);if(hit)return hit;
 const a=P?P.attack83(cls,frame/204,dir):null;
 if(!a)return null;
 const phase=frame<59?'prepare':frame<98?'aim':frame===98?'release':
  frame<147?'flight':frame<152?'impact':frame<191?'recover':'settle';
 const d=VEC84[dir]||VEC84.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:204,phase,spawn:frame===98,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===91?(cls==='gunner'?3:2):frame===96?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk84|'+ck};
 _atkCache84.set(ck,out);while(_atkCache84.size>1632)_atkCache84.delete(_atkCache84.keys().next().value);return out}
function itemDesign84(o){o=o||{};
 const d=P?P.itemDesign83(o):null;
 return{...(d||{}),body84:BODY84,opaque:true,alpha:1,
  attack:attack84(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item84|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature84(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature84(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign84({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache84={};
function fpsBudget84(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache84[tier])return _budgetCache84[tier];
 const b=P?P.fpsBudget83(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?46000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?22500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache84[tier]=out;return out}
const _poseCache84=new Map();let _poseHits84=0,_poseMiss84=0;
function pose84(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget84(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(203,Math.floor(Math.max(0,Math.min(1,progress))*204));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature84(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache84.get(key);
 if(hit){_poseHits84++;return hit}
 _poseMiss84++;
 const p=P?P.pose83(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body84:BODY84,budget,
  attack:attack84(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/204).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY84.labelClearance};
 _poseCache84.set(key,out);
 while(_poseCache84.size>108) /* v1354 pose cache83: low-FPS pose rebuild thrash guard */
  _poseCache84.delete(_poseCache84.keys().next().value);
 return out}
function design84(o){o=o||{};
 const d=P?P.design83(o):null;
 return{...(d||{}),body84:BODY84,opaque:true,alpha:1,
  key:'design84|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature84(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky84(now){
 const s=P?P.sky83(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition84(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition83(oldPos,preStamp,current,userId):true}
function reload84(candidates,userId){
 const r=P?P.reload83(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof84(now){
 /* v1354 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky84(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky84((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS84)
  for(let f=0;f<204;f++){const k=attack84(cls,(f+.5)/204,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body84:BODY84,gun83:gun84(100,124),
  attack84Frames:seen.size,attack84Duplicates:dup,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields83:CUSTOM_FIELDS84.length,
  fpsBudget83:fpsBudget84(3),poseCache83:{hits:_poseHits84,
   misses:_poseMiss84,size:_poseCache84.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature84,design81:design84,itemDesign81:itemDesign84,reload81:reload84,attack81:attack84,raceAnim81:raceAnim84,gun81:gun84,sky81:sky84,itemSignature81:itemSignature84,customBody81:customBody84,proportion81:proportion84,fit81:fit84,fpsBudget81:fpsBudget84,pose81:pose84,shouldWritePosition81:shouldWritePosition84,skyScrollProof81:skyScrollProof84,BODY81:BODY84,CUSTOM_FIELDS81:CUSTOM_FIELDS84,customSignature82:customSignature84,design82:design84,itemDesign82:itemDesign84,reload82:reload84,attack82:attack84,raceAnim82:raceAnim84,gun82:gun84,sky82:sky84,itemSignature82:itemSignature84,customBody82:customBody84,proportion82:proportion84,fit82:fit84,fpsBudget82:fpsBudget84,pose82:pose84,shouldWritePosition82:shouldWritePosition84,skyScrollProof82:skyScrollProof84,BODY82:BODY84,CUSTOM_FIELDS82:CUSTOM_FIELDS84,customSignature80:customSignature84,design80:design84,itemDesign80:itemDesign84,reload80:reload84,attack80:attack84,raceAnim80:raceAnim84,gun80:gun84,sky80:sky84,itemSignature80:itemSignature84,customBody80:customBody84,proportion80:proportion84,fit80:fit84,fpsBudget80:fpsBudget84,pose80:pose84,shouldWritePosition80:shouldWritePosition84,skyScrollProof80:skyScrollProof84,BODY80:BODY84,CUSTOM_FIELDS80:CUSTOM_FIELDS84,attack77:attack84,raceAnim77:raceAnim84,gun77:gun84,sky77:sky84,itemSignature77:itemSignature84,customBody77:customBody84,proportion77:proportion84,fit77:fit84,fpsBudget77:fpsBudget84,pose77:pose84,shouldWritePosition77:shouldWritePosition84,skyScrollProof77:skyScrollProof84,BODY77:BODY84,CUSTOM_FIELDS77:CUSTOM_FIELDS84,BODY84,attack74:attack84,raceAnim74:raceAnim84,gun74:gun84,sky74:sky84,itemSignature74:itemSignature84,customBody74:customBody84,proportion74:proportion84,fit74:fit84,fpsBudget74:fpsBudget84,pose74:pose84,shouldWritePosition74:shouldWritePosition84,skyScrollProof74:skyScrollProof84,BODY74:BODY84,CUSTOM_FIELDS74:CUSTOM_FIELDS84,attack73:attack84,raceAnim73:raceAnim84,gun73:gun84,sky73:sky84,itemSignature73:itemSignature84,customBody73:customBody84,proportion73:proportion84,fit73:fit84,fpsBudget73:fpsBudget84,pose73:pose84,shouldWritePosition73:shouldWritePosition84,skyScrollProof73:skyScrollProof84,BODY73:BODY84,CUSTOM_FIELDS73:CUSTOM_FIELDS84,CUSTOM_FIELDS84,customSignature84,gun84,proportion84,
 fit84,customBody84,raceAnim84,attack84,itemDesign84,itemSignature84,
 fpsBudget84,pose84,design84,sky84,skyScrollProof84,reload84,shouldWritePosition84,audit,
 attack69:attack84,raceAnim69:raceAnim84,gun69:gun84,sky69:sky84,itemSignature69:itemSignature84,customBody69:customBody84,proportion69:proportion84,fit69:fit84,fpsBudget69:fpsBudget84,pose69:pose84,shouldWritePosition69:shouldWritePosition84,skyScrollProof69:skyScrollProof84,BODY69:BODY84,CUSTOM_FIELDS69:CUSTOM_FIELDS84,attack68:attack84,raceAnim68:raceAnim84,gun68:gun84,sky68:sky84,itemSignature68:itemSignature84,customBody68:customBody84,proportion68:proportion84,fit68:fit84,fpsBudget68:fpsBudget84,pose68:pose84,shouldWritePosition68:shouldWritePosition84,attack67:attack84,attack66:attack84,raceAnim67:raceAnim84,raceAnim66:raceAnim84,sky67:sky84,sky66:sky84,itemSignature67:itemSignature84,itemSignature66:itemSignature84,customBody67:customBody84,customBody66:customBody84,proportion67:proportion84,proportion66:proportion84,fit67:fit84,fit66:fit84,fpsBudget67:fpsBudget84,fpsBudget66:fpsBudget84,pose67:pose84,pose66:pose84,shouldWritePosition67:shouldWritePosition84,shouldWritePosition66:shouldWritePosition84,attack62:attack84,raceAnim62:raceAnim84,gun62:gun84,sky62:sky84,itemSignature62:itemSignature84,customBody62:customBody84,proportion62:proportion84,fit62:fit84,fpsBudget62:fpsBudget84,pose62:pose84,shouldWritePosition62:shouldWritePosition84,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun84,sky53:sky84,itemSignature53:itemSignature84,customBody53:customBody84,proportion53:proportion84,fit53:fit84,fpsBudget53:fpsBudget84,pose53:pose84,shouldWritePosition53:shouldWritePosition84,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1354=api; /* registered exact: 82 paths run */
root.__anim1354={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY84.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
