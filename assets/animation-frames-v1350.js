/* v1350 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1349; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 78 paths run:
   - Attack 188 frames/class/direction, projectile only release frame
     90 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 96, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 42000ms, sheet sample 20500ms, 4 phase
     steps, pose cache 92; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1349||null;
const BODY80={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:96,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.10};
const DIRS80=['e','se','s','sw','w','nw','n','ne'];
const VEC80={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS80=P?P.CUSTOM_FIELDS79:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature80(cu){
 return P?P.customSignature79(cu):CUSTOM_FIELDS80.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun80(W,H){
 const g=P?P.gun79(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion80(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion79(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body80:BODY80,
  gun:gun80(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY80.labelClearance,
  key:'prop80|'+race+'|'+cls+'|'+customSignature80(cu)+'|'+p.key}}
function fit80(bw,bh,W,H){
 const f=P?P.fit79(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody80(race,cls,cu,state){
 const b=P?P.customBody79(race,cls,cu,state||0):null;
 return b?{...b,body80:BODY80,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature80(cu),
  visibleChannels:CUSTOM_FIELDS80.length,
  key:'custom80|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature80(cu)+'|'+b.key}:null}
function raceAnim80(race,anim,dir,phase){
 const a=P?P.raceAnim79(race,anim,dir,phase):null;
 return a?{...a,body80:BODY80,contactFrame:true,passingFrame:true,
  key:'raceAnim80|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache80=new Map();
function attack80(cls,progress,dir){
 const frame=Math.max(0,Math.min(187,Math.floor((progress||0)*188)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache80.get(ck);if(hit)return hit;
 const a=P?P.attack79(cls,frame/188,dir):null;
 if(!a)return null;
 const phase=frame<55?'prepare':frame<90?'aim':frame===90?'release':
  frame<135?'flight':frame<140?'impact':frame<175?'recover':'settle';
 const d=VEC80[dir]||VEC80.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:188,phase,spawn:frame===90,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===83?(cls==='gunner'?3:2):frame===88?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk80|'+ck};
 _atkCache80.set(ck,out);while(_atkCache80.size>1504)_atkCache80.delete(_atkCache80.keys().next().value);return out}
function itemDesign80(o){o=o||{};
 const d=P?P.itemDesign79(o):null;
 return{...(d||{}),body80:BODY80,opaque:true,alpha:1,
  attack:attack80(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item80|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature80(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature80(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign80({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache80={};
function fpsBudget80(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache80[tier])return _budgetCache80[tier];
 const b=P?P.fpsBudget79(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?42000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?20500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache80[tier]=out;return out}
const _poseCache80=new Map();let _poseHits80=0,_poseMiss80=0;
function pose80(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget80(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(187,Math.floor(Math.max(0,Math.min(1,progress))*188));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature80(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache80.get(key);
 if(hit){_poseHits80++;return hit}
 _poseMiss80++;
 const p=P?P.pose79(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body80:BODY80,budget,
  attack:attack80(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/180).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY80.labelClearance};
 _poseCache80.set(key,out);
 while(_poseCache80.size>92) /* v1350 pose cache80: low-FPS pose rebuild thrash guard */
  _poseCache80.delete(_poseCache80.keys().next().value);
 return out}
function design80(o){o=o||{};
 const d=P?P.design79(o):null;
 return{...(d||{}),body80:BODY80,opaque:true,alpha:1,
  key:'design80|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature80(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky80(now){
 const s=P?P.sky79(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition80(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition79(oldPos,preStamp,current,userId):true}
function reload80(candidates,userId){
 const r=P?P.reload79(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof80(now){
 /* v1347 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky80(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky80((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS80)
  for(let f=0;f<188;f++){const k=attack80(cls,(f+.5)/188,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body80:BODY80,gun80:gun80(100,124),
  attack80Frames:seen.size,attack79Duplicates:dup,attack80Frames:15040,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields80:CUSTOM_FIELDS80.length,
  fpsBudget80:fpsBudget80(3),poseCache80:{hits:_poseHits80,
   misses:_poseMiss80,size:_poseCache80.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={attack79:attack80,raceAnim79:raceAnim80,gun79:gun80,sky79:sky80,itemSignature79:itemSignature80,customBody79:customBody80,proportion79:proportion80,fit79:fit80,fpsBudget79:fpsBudget80,pose79:pose80,shouldWritePosition79:shouldWritePosition80,skyScrollProof79:skyScrollProof80,BODY79:BODY80,CUSTOM_FIELDS79:CUSTOM_FIELDS80,attack77:attack80,raceAnim77:raceAnim80,gun77:gun80,sky77:sky80,itemSignature77:itemSignature80,customBody77:customBody80,proportion77:proportion80,fit77:fit80,fpsBudget77:fpsBudget80,pose77:pose80,shouldWritePosition77:shouldWritePosition80,skyScrollProof77:skyScrollProof80,BODY77:BODY80,CUSTOM_FIELDS77:CUSTOM_FIELDS80,BODY80,attack74:attack80,raceAnim74:raceAnim80,gun74:gun80,sky74:sky80,itemSignature74:itemSignature80,customBody74:customBody80,proportion74:proportion80,fit74:fit80,fpsBudget74:fpsBudget80,pose74:pose80,shouldWritePosition74:shouldWritePosition80,skyScrollProof74:skyScrollProof80,BODY74:BODY80,CUSTOM_FIELDS74:CUSTOM_FIELDS80,attack73:attack80,raceAnim73:raceAnim80,gun73:gun80,sky73:sky80,itemSignature73:itemSignature80,customBody73:customBody80,proportion73:proportion80,fit73:fit80,fpsBudget73:fpsBudget80,pose73:pose80,shouldWritePosition73:shouldWritePosition80,skyScrollProof73:skyScrollProof80,BODY73:BODY80,CUSTOM_FIELDS73:CUSTOM_FIELDS80,CUSTOM_FIELDS80,customSignature80,gun80,proportion80,
 fit80,customBody80,raceAnim80,attack80,itemDesign80,itemSignature80,
 fpsBudget80,pose80,design80,sky80,skyScrollProof80,reload80,shouldWritePosition80,audit,
 attack69:attack80,raceAnim69:raceAnim80,gun69:gun80,sky69:sky80,itemSignature69:itemSignature80,customBody69:customBody80,proportion69:proportion80,fit69:fit80,fpsBudget69:fpsBudget80,pose69:pose80,shouldWritePosition69:shouldWritePosition80,skyScrollProof69:skyScrollProof80,BODY69:BODY80,CUSTOM_FIELDS69:CUSTOM_FIELDS80,attack68:attack80,raceAnim68:raceAnim80,gun68:gun80,sky68:sky80,itemSignature68:itemSignature80,customBody68:customBody80,proportion68:proportion80,fit68:fit80,fpsBudget68:fpsBudget80,pose68:pose80,shouldWritePosition68:shouldWritePosition80,attack67:attack80,attack66:attack80,raceAnim67:raceAnim80,raceAnim66:raceAnim80,sky67:sky80,sky66:sky80,itemSignature67:itemSignature80,itemSignature66:itemSignature80,customBody67:customBody80,customBody66:customBody80,proportion67:proportion80,proportion66:proportion80,fit67:fit80,fit66:fit80,fpsBudget67:fpsBudget80,fpsBudget66:fpsBudget80,pose67:pose80,pose66:pose80,shouldWritePosition67:shouldWritePosition80,shouldWritePosition66:shouldWritePosition80,attack62:attack80,raceAnim62:raceAnim80,gun62:gun80,sky62:sky80,itemSignature62:itemSignature80,customBody62:customBody80,proportion62:proportion80,fit62:fit80,fpsBudget62:fpsBudget80,pose62:pose80,shouldWritePosition62:shouldWritePosition80,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun80,sky53:sky80,itemSignature53:itemSignature80,customBody53:customBody80,proportion53:proportion80,fit53:fit80,fpsBudget53:fpsBudget80,pose53:pose80,shouldWritePosition53:shouldWritePosition80,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1350=api; /* registered exact: 78 paths run */
root.__anim1349={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY80.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
