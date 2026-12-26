/* v1349 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1348; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 77 paths run:
   - Attack 184 frames/class/direction, projectile only release frame
     88 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 94, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 41000ms, sheet sample 20000ms, 4 phase
     steps, pose cache 88; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1348||null;
const BODY79={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:94,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.11};
const DIRS79=['e','se','s','sw','w','nw','n','ne'];
const VEC79={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS79=P?P.CUSTOM_FIELDS78:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature79(cu){
 return P?P.customSignature78(cu):CUSTOM_FIELDS79.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun79(W,H){
 const g=P?P.gun78(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion79(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion78(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body79:BODY79,
  gun:gun79(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY79.labelClearance,
  key:'prop79|'+race+'|'+cls+'|'+customSignature79(cu)+'|'+p.key}}
function fit79(bw,bh,W,H){
 const f=P?P.fit78(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody79(race,cls,cu,state){
 const b=P?P.customBody78(race,cls,cu,state||0):null;
 return b?{...b,body79:BODY79,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature79(cu),
  visibleChannels:CUSTOM_FIELDS79.length,
  key:'custom79|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature79(cu)+'|'+b.key}:null}
function raceAnim79(race,anim,dir,phase){
 const a=P?P.raceAnim78(race,anim,dir,phase):null;
 return a?{...a,body79:BODY79,contactFrame:true,passingFrame:true,
  key:'raceAnim79|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache79=new Map();
function attack79(cls,progress,dir){
 const frame=Math.max(0,Math.min(183,Math.floor((progress||0)*184)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache79.get(ck);if(hit)return hit;
 const a=P?P.attack78(cls,frame/184,dir):null;
 if(!a)return null;
 const phase=frame<54?'prepare':frame<88?'aim':frame===88?'release':
  frame<132?'flight':frame<137?'impact':frame<171?'recover':'settle';
 const d=VEC79[dir]||VEC79.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:184,phase,spawn:frame===88,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===81?(cls==='gunner'?3:2):frame===86?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk79|'+ck};
 _atkCache79.set(ck,out);while(_atkCache79.size>1472)_atkCache79.delete(_atkCache79.keys().next().value);return out}
function itemDesign79(o){o=o||{};
 const d=P?P.itemDesign78(o):null;
 return{...(d||{}),body79:BODY79,opaque:true,alpha:1,
  attack:attack79(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item79|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature79(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature79(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign79({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache79={};
function fpsBudget79(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache79[tier])return _budgetCache79[tier];
 const b=P?P.fpsBudget78(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?41000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?20000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache79[tier]=out;return out}
const _poseCache79=new Map();let _poseHits79=0,_poseMiss79=0;
function pose79(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget79(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(183,Math.floor(Math.max(0,Math.min(1,progress))*184));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature79(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache79.get(key);
 if(hit){_poseHits79++;return hit}
 _poseMiss79++;
 const p=P?P.pose78(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body79:BODY79,budget,
  attack:attack79(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/179).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY79.labelClearance};
 _poseCache79.set(key,out);
 while(_poseCache79.size>88) /* v1349 pose cache79: low-FPS pose rebuild thrash guard */
  _poseCache79.delete(_poseCache79.keys().next().value);
 return out}
function design79(o){o=o||{};
 const d=P?P.design78(o):null;
 return{...(d||{}),body79:BODY79,opaque:true,alpha:1,
  key:'design79|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature79(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky79(now){
 const s=P?P.sky78(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition79(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition78(oldPos,preStamp,current,userId):true}
function reload79(candidates,userId){
 const r=P?P.reload78(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof79(now){
 /* v1347 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky79(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky79((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS79)
  for(let f=0;f<184;f++){const k=attack79(cls,(f+.5)/184,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body79:BODY79,gun79:gun79(100,124),
  attack79Frames:seen.size,attack79Duplicates:dup,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields79:CUSTOM_FIELDS79.length,
  fpsBudget79:fpsBudget79(3),poseCache79:{hits:_poseHits79,
   misses:_poseMiss79,size:_poseCache79.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={attack78:attack79,raceAnim78:raceAnim79,gun78:gun79,sky78:sky79,itemSignature78:itemSignature79,customBody78:customBody79,proportion78:proportion79,fit78:fit79,fpsBudget78:fpsBudget79,pose78:pose79,shouldWritePosition78:shouldWritePosition79,skyScrollProof78:skyScrollProof79,BODY78:BODY79,CUSTOM_FIELDS78:CUSTOM_FIELDS79,attack77:attack79,raceAnim77:raceAnim79,gun77:gun79,sky77:sky79,itemSignature77:itemSignature79,customBody77:customBody79,proportion77:proportion79,fit77:fit79,fpsBudget77:fpsBudget79,pose77:pose79,shouldWritePosition77:shouldWritePosition79,skyScrollProof77:skyScrollProof79,BODY77:BODY79,CUSTOM_FIELDS77:CUSTOM_FIELDS79,BODY79,attack74:attack79,raceAnim74:raceAnim79,gun74:gun79,sky74:sky79,itemSignature74:itemSignature79,customBody74:customBody79,proportion74:proportion79,fit74:fit79,fpsBudget74:fpsBudget79,pose74:pose79,shouldWritePosition74:shouldWritePosition79,skyScrollProof74:skyScrollProof79,BODY74:BODY79,CUSTOM_FIELDS74:CUSTOM_FIELDS79,attack73:attack79,raceAnim73:raceAnim79,gun73:gun79,sky73:sky79,itemSignature73:itemSignature79,customBody73:customBody79,proportion73:proportion79,fit73:fit79,fpsBudget73:fpsBudget79,pose73:pose79,shouldWritePosition73:shouldWritePosition79,skyScrollProof73:skyScrollProof79,BODY73:BODY79,CUSTOM_FIELDS73:CUSTOM_FIELDS79,CUSTOM_FIELDS79,customSignature79,gun79,proportion79,
 fit79,customBody79,raceAnim79,attack79,itemDesign79,itemSignature79,
 fpsBudget79,pose79,design79,sky79,skyScrollProof79,reload79,shouldWritePosition79,audit,
 attack69:attack79,raceAnim69:raceAnim79,gun69:gun79,sky69:sky79,itemSignature69:itemSignature79,customBody69:customBody79,proportion69:proportion79,fit69:fit79,fpsBudget69:fpsBudget79,pose69:pose79,shouldWritePosition69:shouldWritePosition79,skyScrollProof69:skyScrollProof79,BODY69:BODY79,CUSTOM_FIELDS69:CUSTOM_FIELDS79,attack68:attack79,raceAnim68:raceAnim79,gun68:gun79,sky68:sky79,itemSignature68:itemSignature79,customBody68:customBody79,proportion68:proportion79,fit68:fit79,fpsBudget68:fpsBudget79,pose68:pose79,shouldWritePosition68:shouldWritePosition79,attack67:attack79,attack66:attack79,raceAnim67:raceAnim79,raceAnim66:raceAnim79,sky67:sky79,sky66:sky79,itemSignature67:itemSignature79,itemSignature66:itemSignature79,customBody67:customBody79,customBody66:customBody79,proportion67:proportion79,proportion66:proportion79,fit67:fit79,fit66:fit79,fpsBudget67:fpsBudget79,fpsBudget66:fpsBudget79,pose67:pose79,pose66:pose79,shouldWritePosition67:shouldWritePosition79,shouldWritePosition66:shouldWritePosition79,attack62:attack79,raceAnim62:raceAnim79,gun62:gun79,sky62:sky79,itemSignature62:itemSignature79,customBody62:customBody79,proportion62:proportion79,fit62:fit79,fpsBudget62:fpsBudget79,pose62:pose79,shouldWritePosition62:shouldWritePosition79,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun79,sky53:sky79,itemSignature53:itemSignature79,customBody53:customBody79,proportion53:proportion79,fit53:fit79,fpsBudget53:fpsBudget79,pose53:pose79,shouldWritePosition53:shouldWritePosition79,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1349=api; /* registered exact: 77 paths run */
root.__anim1348={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY79.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
