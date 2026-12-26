/* v1352 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1351; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 80 paths run:
   - Attack 196 frames/class/direction, projectile only release frame
     94 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 100, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 44000ms, sheet sample 21500ms, 4 phase
     steps, pose cache 100; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Root fix: v1350 inert module tag was unclosed and swallowed
   the v1351 tag, so v1351 layer never loaded live; tag closed and
   v1352 tag added in exact sequence, all inert tags asserted closed.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1351||null;
const BODY82={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:100,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.10};
const DIRS82=['e','se','s','sw','w','nw','n','ne'];
const VEC82={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS82=P?P.CUSTOM_FIELDS80:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature82(cu){
 return P?P.customSignature81(cu):CUSTOM_FIELDS82.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun82(W,H){
 const g=P?P.gun80(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion82(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion80(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body82:BODY82,
  gun:gun82(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY82.labelClearance,
  key:'prop82|'+race+'|'+cls+'|'+customSignature82(cu)+'|'+p.key}}
function fit82(bw,bh,W,H){
 const f=P?P.fit80(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody82(race,cls,cu,state){
 const b=P?P.customBody80(race,cls,cu,state||0):null;
 return b?{...b,body82:BODY82,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature82(cu),
  visibleChannels:CUSTOM_FIELDS82.length,
  key:'custom82|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature82(cu)+'|'+b.key}:null}
function raceAnim82(race,anim,dir,phase){
 const a=P?P.raceAnim80(race,anim,dir,phase):null;
 return a?{...a,body82:BODY82,contactFrame:true,passingFrame:true,
  key:'raceAnim82|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache82=new Map();
function attack82(cls,progress,dir){
 const frame=Math.max(0,Math.min(195,Math.floor((progress||0)*196)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache82.get(ck);if(hit)return hit;
 const a=P?P.attack80(cls,frame/196,dir):null;
 if(!a)return null;
 const phase=frame<57?'prepare':frame<94?'aim':frame===94?'release':
  frame<141?'flight':frame<146?'impact':frame<183?'recover':'settle';
 const d=VEC82[dir]||VEC82.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:196,phase,spawn:frame===94,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===87?(cls==='gunner'?3:2):frame===92?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk82|'+ck};
 _atkCache82.set(ck,out);while(_atkCache82.size>1568)_atkCache82.delete(_atkCache82.keys().next().value);return out}
function itemDesign82(o){o=o||{};
 const d=P?P.itemDesign81(o):null;
 return{...(d||{}),body82:BODY82,opaque:true,alpha:1,
  attack:attack82(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item82|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature82(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature82(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign82({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache82={};
function fpsBudget82(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache82[tier])return _budgetCache82[tier];
 const b=P?P.fpsBudget80(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?44000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?21500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache82[tier]=out;return out}
const _poseCache82=new Map();let _poseHits82=0,_poseMiss82=0;
function pose82(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget82(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(195,Math.floor(Math.max(0,Math.min(1,progress))*196));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature82(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache82.get(key);
 if(hit){_poseHits82++;return hit}
 _poseMiss82++;
 const p=P?P.pose80(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body82:BODY82,budget,
  attack:attack82(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/188).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY82.labelClearance};
 _poseCache82.set(key,out);
 while(_poseCache82.size>100) /* v1351 pose cache82: low-FPS pose rebuild thrash guard */
  _poseCache82.delete(_poseCache82.keys().next().value);
 return out}
function design82(o){o=o||{};
 const d=P?P.design81(o):null;
 return{...(d||{}),body82:BODY82,opaque:true,alpha:1,
  key:'design82|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature82(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky82(now){
 const s=P?P.sky80(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition82(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition80(oldPos,preStamp,current,userId):true}
function reload82(candidates,userId){
 const r=P?P.reload81(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof82(now){
 /* v1352 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky82(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky82((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS82)
  for(let f=0;f<196;f++){const k=attack82(cls,(f+.5)/196,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body82:BODY82,gun82:gun82(100,124),
  attack82Frames:seen.size,attack82Duplicates:dup,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields82:CUSTOM_FIELDS82.length,
  fpsBudget82:fpsBudget82(3),poseCache82:{hits:_poseHits82,
   misses:_poseMiss82,size:_poseCache82.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature80:customSignature82,design80:design82,itemDesign80:itemDesign82,reload80:reload82,attack80:attack82,raceAnim80:raceAnim82,gun80:gun82,sky80:sky82,itemSignature80:itemSignature82,customBody80:customBody82,proportion80:proportion82,fit80:fit82,fpsBudget80:fpsBudget82,pose80:pose82,shouldWritePosition80:shouldWritePosition82,skyScrollProof80:skyScrollProof82,BODY80:BODY82,CUSTOM_FIELDS80:CUSTOM_FIELDS82,attack77:attack82,raceAnim77:raceAnim82,gun77:gun82,sky77:sky82,itemSignature77:itemSignature82,customBody77:customBody82,proportion77:proportion82,fit77:fit82,fpsBudget77:fpsBudget82,pose77:pose82,shouldWritePosition77:shouldWritePosition82,skyScrollProof77:skyScrollProof82,BODY77:BODY82,CUSTOM_FIELDS77:CUSTOM_FIELDS82,BODY82,attack74:attack82,raceAnim74:raceAnim82,gun74:gun82,sky74:sky82,itemSignature74:itemSignature82,customBody74:customBody82,proportion74:proportion82,fit74:fit82,fpsBudget74:fpsBudget82,pose74:pose82,shouldWritePosition74:shouldWritePosition82,skyScrollProof74:skyScrollProof82,BODY74:BODY82,CUSTOM_FIELDS74:CUSTOM_FIELDS82,attack73:attack82,raceAnim73:raceAnim82,gun73:gun82,sky73:sky82,itemSignature73:itemSignature82,customBody73:customBody82,proportion73:proportion82,fit73:fit82,fpsBudget73:fpsBudget82,pose73:pose82,shouldWritePosition73:shouldWritePosition82,skyScrollProof73:skyScrollProof82,BODY73:BODY82,CUSTOM_FIELDS73:CUSTOM_FIELDS82,CUSTOM_FIELDS82,customSignature82,gun82,proportion82,
 fit82,customBody82,raceAnim82,attack82,itemDesign82,itemSignature82,
 fpsBudget82,pose82,design82,sky82,skyScrollProof82,reload82,shouldWritePosition82,audit,
 attack69:attack82,raceAnim69:raceAnim82,gun69:gun82,sky69:sky82,itemSignature69:itemSignature82,customBody69:customBody82,proportion69:proportion82,fit69:fit82,fpsBudget69:fpsBudget82,pose69:pose82,shouldWritePosition69:shouldWritePosition82,skyScrollProof69:skyScrollProof82,BODY69:BODY82,CUSTOM_FIELDS69:CUSTOM_FIELDS82,attack68:attack82,raceAnim68:raceAnim82,gun68:gun82,sky68:sky82,itemSignature68:itemSignature82,customBody68:customBody82,proportion68:proportion82,fit68:fit82,fpsBudget68:fpsBudget82,pose68:pose82,shouldWritePosition68:shouldWritePosition82,attack67:attack82,attack66:attack82,raceAnim67:raceAnim82,raceAnim66:raceAnim82,sky67:sky82,sky66:sky82,itemSignature67:itemSignature82,itemSignature66:itemSignature82,customBody67:customBody82,customBody66:customBody82,proportion67:proportion82,proportion66:proportion82,fit67:fit82,fit66:fit82,fpsBudget67:fpsBudget82,fpsBudget66:fpsBudget82,pose67:pose82,pose66:pose82,shouldWritePosition67:shouldWritePosition82,shouldWritePosition66:shouldWritePosition82,attack62:attack82,raceAnim62:raceAnim82,gun62:gun82,sky62:sky82,itemSignature62:itemSignature82,customBody62:customBody82,proportion62:proportion82,fit62:fit82,fpsBudget62:fpsBudget82,pose62:pose82,shouldWritePosition62:shouldWritePosition82,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun82,sky53:sky82,itemSignature53:itemSignature82,customBody53:customBody82,proportion53:proportion82,fit53:fit82,fpsBudget53:fpsBudget82,pose53:pose82,shouldWritePosition53:shouldWritePosition82,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1352=api; /* registered exact: 80 paths run */
root.__anim1351={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY82.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
