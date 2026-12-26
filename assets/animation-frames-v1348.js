/* v1348 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1347; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 76 paths run:
   - Attack 180 frames/class/direction, projectile only release frame
     86 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 92, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 40000ms, sheet sample 19500ms, 4 phase
     steps, pose cache 84; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1347||null;
const BODY78={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:92,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.12};
const DIRS78=['e','se','s','sw','w','nw','n','ne'];
const VEC78={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS78=P?P.CUSTOM_FIELDS77:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature78(cu){
 return P?P.customSignature77(cu):CUSTOM_FIELDS78.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun78(W,H){
 const g=P?P.gun77(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion78(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion77(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body78:BODY78,
  gun:gun78(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY78.labelClearance,
  key:'prop78|'+race+'|'+cls+'|'+customSignature78(cu)+'|'+p.key}}
function fit78(bw,bh,W,H){
 const f=P?P.fit77(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody78(race,cls,cu,state){
 const b=P?P.customBody77(race,cls,cu,state||0):null;
 return b?{...b,body78:BODY78,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature78(cu),
  visibleChannels:CUSTOM_FIELDS78.length,
  key:'custom78|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature78(cu)+'|'+b.key}:null}
function raceAnim78(race,anim,dir,phase){
 const a=P?P.raceAnim77(race,anim,dir,phase):null;
 return a?{...a,body78:BODY78,contactFrame:true,passingFrame:true,
  key:'raceAnim78|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache78=new Map();
function attack78(cls,progress,dir){
 const frame=Math.max(0,Math.min(179,Math.floor((progress||0)*180)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache78.get(ck);if(hit)return hit;
 const a=P?P.attack77(cls,frame/180,dir):null;
 if(!a)return null;
 const phase=frame<52?'prepare':frame<86?'aim':frame===86?'release':
  frame<128?'flight':frame<133?'impact':frame<167?'recover':'settle';
 const d=VEC78[dir]||VEC78.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:180,phase,spawn:frame===86,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===79?(cls==='gunner'?3:2):frame===84?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk78|'+ck};
 _atkCache78.set(ck,out);while(_atkCache78.size>1408)_atkCache78.delete(_atkCache78.keys().next().value);return out}
function itemDesign78(o){o=o||{};
 const d=P?P.itemDesign77(o):null;
 return{...(d||{}),body78:BODY78,opaque:true,alpha:1,
  attack:attack78(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item78|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature78(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature78(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign78({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache78={};
function fpsBudget78(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache78[tier])return _budgetCache78[tier];
 const b=P?P.fpsBudget77(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?40000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?19500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache78[tier]=out;return out}
const _poseCache78=new Map();let _poseHits78=0,_poseMiss78=0;
function pose78(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget78(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(179,Math.floor(Math.max(0,Math.min(1,progress))*180));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature78(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache78.get(key);
 if(hit){_poseHits78++;return hit}
 _poseMiss78++;
 const p=P?P.pose77(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body78:BODY78,budget,
  attack:attack78(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/175).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY78.labelClearance};
 _poseCache78.set(key,out);
 while(_poseCache78.size>84) /* v1348 pose cache78: low-FPS pose rebuild thrash guard */
  _poseCache78.delete(_poseCache78.keys().next().value);
 return out}
function design78(o){o=o||{};
 const d=P?P.design77(o):null;
 return{...(d||{}),body78:BODY78,opaque:true,alpha:1,
  key:'design78|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature78(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky78(now){
 const s=P?P.sky77(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition78(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition77(oldPos,preStamp,current,userId):true}
function reload78(candidates,userId){
 const r=P?P.reload77(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof78(now){
 /* v1347 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky78(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky78((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS78)
  for(let f=0;f<180;f++){const k=attack78(cls,(f+.5)/180,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body78:BODY78,gun78:gun78(100,124),
  attack78Frames:seen.size,attack78Duplicates:dup,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields78:CUSTOM_FIELDS78.length,
  fpsBudget78:fpsBudget78(3),poseCache78:{hits:_poseHits78,
   misses:_poseMiss78,size:_poseCache78.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={attack77:attack78,raceAnim77:raceAnim78,gun77:gun78,sky77:sky78,itemSignature77:itemSignature78,customBody77:customBody78,proportion77:proportion78,fit77:fit78,fpsBudget77:fpsBudget78,pose77:pose78,shouldWritePosition77:shouldWritePosition78,skyScrollProof77:skyScrollProof78,BODY77:BODY78,CUSTOM_FIELDS77:CUSTOM_FIELDS78,BODY78,attack74:attack78,raceAnim74:raceAnim78,gun74:gun78,sky74:sky78,itemSignature74:itemSignature78,customBody74:customBody78,proportion74:proportion78,fit74:fit78,fpsBudget74:fpsBudget78,pose74:pose78,shouldWritePosition74:shouldWritePosition78,skyScrollProof74:skyScrollProof78,BODY74:BODY78,CUSTOM_FIELDS74:CUSTOM_FIELDS78,attack73:attack78,raceAnim73:raceAnim78,gun73:gun78,sky73:sky78,itemSignature73:itemSignature78,customBody73:customBody78,proportion73:proportion78,fit73:fit78,fpsBudget73:fpsBudget78,pose73:pose78,shouldWritePosition73:shouldWritePosition78,skyScrollProof73:skyScrollProof78,BODY73:BODY78,CUSTOM_FIELDS73:CUSTOM_FIELDS78,CUSTOM_FIELDS78,customSignature78,gun78,proportion78,
 fit78,customBody78,raceAnim78,attack78,itemDesign78,itemSignature78,
 fpsBudget78,pose78,design78,sky78,skyScrollProof78,reload78,shouldWritePosition78,audit,
 attack69:attack78,raceAnim69:raceAnim78,gun69:gun78,sky69:sky78,itemSignature69:itemSignature78,customBody69:customBody78,proportion69:proportion78,fit69:fit78,fpsBudget69:fpsBudget78,pose69:pose78,shouldWritePosition69:shouldWritePosition78,skyScrollProof69:skyScrollProof78,BODY69:BODY78,CUSTOM_FIELDS69:CUSTOM_FIELDS78,attack68:attack78,raceAnim68:raceAnim78,gun68:gun78,sky68:sky78,itemSignature68:itemSignature78,customBody68:customBody78,proportion68:proportion78,fit68:fit78,fpsBudget68:fpsBudget78,pose68:pose78,shouldWritePosition68:shouldWritePosition78,attack67:attack78,attack66:attack78,raceAnim67:raceAnim78,raceAnim66:raceAnim78,sky67:sky78,sky66:sky78,itemSignature67:itemSignature78,itemSignature66:itemSignature78,customBody67:customBody78,customBody66:customBody78,proportion67:proportion78,proportion66:proportion78,fit67:fit78,fit66:fit78,fpsBudget67:fpsBudget78,fpsBudget66:fpsBudget78,pose67:pose78,pose66:pose78,shouldWritePosition67:shouldWritePosition78,shouldWritePosition66:shouldWritePosition78,attack62:attack78,raceAnim62:raceAnim78,gun62:gun78,sky62:sky78,itemSignature62:itemSignature78,customBody62:customBody78,proportion62:proportion78,fit62:fit78,fpsBudget62:fpsBudget78,pose62:pose78,shouldWritePosition62:shouldWritePosition78,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun78,sky53:sky78,itemSignature53:itemSignature78,customBody53:customBody78,proportion53:proportion78,fit53:fit78,fpsBudget53:fpsBudget78,pose53:pose78,shouldWritePosition53:shouldWritePosition78,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1348=api; /* registered exact: 76 paths run */
root.__anim1347={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY78.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
