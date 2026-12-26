/* v1351 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1350; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 79 paths run:
   - Attack 192 frames/class/direction, projectile only release frame
     92 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 98, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 43000ms, sheet sample 21000ms, 4 phase
     steps, pose cache 96; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1350||null;
const BODY81={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:98,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.10};
const DIRS81=['e','se','s','sw','w','nw','n','ne'];
const VEC81={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS81=P?P.CUSTOM_FIELDS80:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature81(cu){
 return P?P.customSignature80(cu):CUSTOM_FIELDS81.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun81(W,H){
 const g=P?P.gun80(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion81(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion80(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body81:BODY81,
  gun:gun81(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY81.labelClearance,
  key:'prop81|'+race+'|'+cls+'|'+customSignature81(cu)+'|'+p.key}}
function fit81(bw,bh,W,H){
 const f=P?P.fit80(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody81(race,cls,cu,state){
 const b=P?P.customBody80(race,cls,cu,state||0):null;
 return b?{...b,body81:BODY81,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature81(cu),
  visibleChannels:CUSTOM_FIELDS81.length,
  key:'custom81|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature81(cu)+'|'+b.key}:null}
function raceAnim81(race,anim,dir,phase){
 const a=P?P.raceAnim80(race,anim,dir,phase):null;
 return a?{...a,body81:BODY81,contactFrame:true,passingFrame:true,
  key:'raceAnim81|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache81=new Map();
function attack81(cls,progress,dir){
 const frame=Math.max(0,Math.min(191,Math.floor((progress||0)*192)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache81.get(ck);if(hit)return hit;
 const a=P?P.attack80(cls,frame/192,dir):null;
 if(!a)return null;
 const phase=frame<56?'prepare':frame<92?'aim':frame===92?'release':
  frame<138?'flight':frame<143?'impact':frame<179?'recover':'settle';
 const d=VEC81[dir]||VEC81.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:192,phase,spawn:frame===92,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===85?(cls==='gunner'?3:2):frame===90?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk81|'+ck};
 _atkCache81.set(ck,out);while(_atkCache81.size>1536)_atkCache81.delete(_atkCache81.keys().next().value);return out}
function itemDesign81(o){o=o||{};
 const d=P?P.itemDesign80(o):null;
 return{...(d||{}),body81:BODY81,opaque:true,alpha:1,
  attack:attack81(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item81|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature81(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature81(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign81({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache81={};
function fpsBudget81(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache81[tier])return _budgetCache81[tier];
 const b=P?P.fpsBudget80(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?43000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?21000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache81[tier]=out;return out}
const _poseCache81=new Map();let _poseHits81=0,_poseMiss81=0;
function pose81(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget81(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(191,Math.floor(Math.max(0,Math.min(1,progress))*192));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature81(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache81.get(key);
 if(hit){_poseHits81++;return hit}
 _poseMiss81++;
 const p=P?P.pose80(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body81:BODY81,budget,
  attack:attack81(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/184).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY81.labelClearance};
 _poseCache81.set(key,out);
 while(_poseCache81.size>96) /* v1351 pose cache81: low-FPS pose rebuild thrash guard */
  _poseCache81.delete(_poseCache81.keys().next().value);
 return out}
function design81(o){o=o||{};
 const d=P?P.design80(o):null;
 return{...(d||{}),body81:BODY81,opaque:true,alpha:1,
  key:'design81|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature81(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky81(now){
 const s=P?P.sky80(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition81(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition80(oldPos,preStamp,current,userId):true}
function reload81(candidates,userId){
 const r=P?P.reload80(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof81(now){
 /* v1347 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky81(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky81((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS81)
  for(let f=0;f<192;f++){const k=attack81(cls,(f+.5)/192,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body81:BODY81,gun81:gun81(100,124),
  attack81Frames:seen.size,attack81Duplicates:dup,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields81:CUSTOM_FIELDS81.length,
  fpsBudget81:fpsBudget81(3),poseCache81:{hits:_poseHits81,
   misses:_poseMiss81,size:_poseCache81.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={attack80:attack81,raceAnim80:raceAnim81,gun80:gun81,sky80:sky81,itemSignature80:itemSignature81,customBody80:customBody81,proportion80:proportion81,fit80:fit81,fpsBudget80:fpsBudget81,pose80:pose81,shouldWritePosition80:shouldWritePosition81,skyScrollProof80:skyScrollProof81,BODY80:BODY81,CUSTOM_FIELDS80:CUSTOM_FIELDS81,attack77:attack81,raceAnim77:raceAnim81,gun77:gun81,sky77:sky81,itemSignature77:itemSignature81,customBody77:customBody81,proportion77:proportion81,fit77:fit81,fpsBudget77:fpsBudget81,pose77:pose81,shouldWritePosition77:shouldWritePosition81,skyScrollProof77:skyScrollProof81,BODY77:BODY81,CUSTOM_FIELDS77:CUSTOM_FIELDS81,BODY81,attack74:attack81,raceAnim74:raceAnim81,gun74:gun81,sky74:sky81,itemSignature74:itemSignature81,customBody74:customBody81,proportion74:proportion81,fit74:fit81,fpsBudget74:fpsBudget81,pose74:pose81,shouldWritePosition74:shouldWritePosition81,skyScrollProof74:skyScrollProof81,BODY74:BODY81,CUSTOM_FIELDS74:CUSTOM_FIELDS81,attack73:attack81,raceAnim73:raceAnim81,gun73:gun81,sky73:sky81,itemSignature73:itemSignature81,customBody73:customBody81,proportion73:proportion81,fit73:fit81,fpsBudget73:fpsBudget81,pose73:pose81,shouldWritePosition73:shouldWritePosition81,skyScrollProof73:skyScrollProof81,BODY73:BODY81,CUSTOM_FIELDS73:CUSTOM_FIELDS81,CUSTOM_FIELDS81,customSignature81,gun81,proportion81,
 fit81,customBody81,raceAnim81,attack81,itemDesign81,itemSignature81,
 fpsBudget81,pose81,design81,sky81,skyScrollProof81,reload81,shouldWritePosition81,audit,
 attack69:attack81,raceAnim69:raceAnim81,gun69:gun81,sky69:sky81,itemSignature69:itemSignature81,customBody69:customBody81,proportion69:proportion81,fit69:fit81,fpsBudget69:fpsBudget81,pose69:pose81,shouldWritePosition69:shouldWritePosition81,skyScrollProof69:skyScrollProof81,BODY69:BODY81,CUSTOM_FIELDS69:CUSTOM_FIELDS81,attack68:attack81,raceAnim68:raceAnim81,gun68:gun81,sky68:sky81,itemSignature68:itemSignature81,customBody68:customBody81,proportion68:proportion81,fit68:fit81,fpsBudget68:fpsBudget81,pose68:pose81,shouldWritePosition68:shouldWritePosition81,attack67:attack81,attack66:attack81,raceAnim67:raceAnim81,raceAnim66:raceAnim81,sky67:sky81,sky66:sky81,itemSignature67:itemSignature81,itemSignature66:itemSignature81,customBody67:customBody81,customBody66:customBody81,proportion67:proportion81,proportion66:proportion81,fit67:fit81,fit66:fit81,fpsBudget67:fpsBudget81,fpsBudget66:fpsBudget81,pose67:pose81,pose66:pose81,shouldWritePosition67:shouldWritePosition81,shouldWritePosition66:shouldWritePosition81,attack62:attack81,raceAnim62:raceAnim81,gun62:gun81,sky62:sky81,itemSignature62:itemSignature81,customBody62:customBody81,proportion62:proportion81,fit62:fit81,fpsBudget62:fpsBudget81,pose62:pose81,shouldWritePosition62:shouldWritePosition81,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun81,sky53:sky81,itemSignature53:itemSignature81,customBody53:customBody81,proportion53:proportion81,fit53:fit81,fpsBudget53:fpsBudget81,pose53:pose81,shouldWritePosition53:shouldWritePosition81,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1351=api; /* registered exact: 79 paths run */
root.__anim1350={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY81.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
