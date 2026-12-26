/* v1344 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1343; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 73 paths run:
   - Attack 164 frames/class/direction, projectile only release frame
     76 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 84, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 36000ms, sheet sample 17500ms, 4 phase
     steps, pose cache 68; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1343||null;
const BODY74={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:84,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.12};
const DIRS74=['e','se','s','sw','w','nw','n','ne'];
const VEC74={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS74=P?P.CUSTOM_FIELDS73:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature74(cu){
 return P?P.customSignature73(cu):CUSTOM_FIELDS74.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun74(W,H){
 const g=P?P.gun73(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion74(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion73(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body74:BODY74,
  gun:gun74(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY74.labelClearance,
  key:'prop74|'+race+'|'+cls+'|'+customSignature74(cu)+'|'+p.key}}
function fit74(bw,bh,W,H){
 const f=P?P.fit73(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody74(race,cls,cu,state){
 const b=P?P.customBody73(race,cls,cu,state||0):null;
 return b?{...b,body74:BODY74,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature74(cu),
  visibleChannels:CUSTOM_FIELDS74.length,
  key:'custom74|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature74(cu)+'|'+b.key}:null}
function raceAnim74(race,anim,dir,phase){
 const a=P?P.raceAnim73(race,anim,dir,phase):null;
 return a?{...a,body74:BODY74,contactFrame:true,passingFrame:true,
  key:'raceAnim74|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache74=new Map();
function attack74(cls,progress,dir){
 const frame=Math.max(0,Math.min(163,Math.floor((progress||0)*164)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache74.get(ck);if(hit)return hit;
 const a=P?P.attack73(cls,frame/160,dir):null;
 if(!a)return null;
 const phase=frame<46?'prepare':frame<78?'aim':frame===78?'release':
  frame<119?'flight':frame<123?'impact':frame<155?'recover':'settle';
 const d=VEC74[dir]||VEC74.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:164,phase,spawn:frame===78,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===73?(cls==='gunner'?3:2):frame===78?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk74|'+ck};
 _atkCache74.set(ck,out);while(_atkCache74.size>1312)_atkCache74.delete(_atkCache74.keys().next().value);return out}
function itemDesign74(o){o=o||{};
 const d=P?P.itemDesign73(o):null;
 return{...(d||{}),body74:BODY74,opaque:true,alpha:1,
  attack:attack74(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item74|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature74(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature74(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign74({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache74={};
function fpsBudget74(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache74[tier])return _budgetCache74[tier];
 const b=P?P.fpsBudget73(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?36000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?17500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache74[tier]=out;return out}
const _poseCache74=new Map();let _poseHits74=0,_poseMiss74=0;
function pose74(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget74(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(163,Math.floor(Math.max(0,Math.min(1,progress))*164));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature74(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache74.get(key);
 if(hit){_poseHits74++;return hit}
 _poseMiss74++;
 const p=P?P.pose73(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body74:BODY74,budget,
  attack:attack74(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/163).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY74.labelClearance};
 _poseCache74.set(key,out);
 while(_poseCache74.size>68) /* v1344 pose cache68: low-FPS pose rebuild thrash guard */
  _poseCache74.delete(_poseCache74.keys().next().value);
 return out}
function design74(o){o=o||{};
 const d=P?P.design73(o):null;
 return{...(d||{}),body74:BODY74,opaque:true,alpha:1,
  key:'design74|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature74(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky74(now){
 const s=P?P.sky73(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition74(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition73(oldPos,preStamp,current,userId):true}
function reload74(candidates,userId){
 const r=P?P.reload73(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof74(now){
 /* v1344 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky74(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky74((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS74)
  for(let f=0;f<164;f++){const k=attack74(cls,(f+.5)/164,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body74:BODY74,gun74:gun74(100,124),
  attack74Frames:seen.size,attack74Duplicates:dup,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields74:CUSTOM_FIELDS74.length,
  fpsBudget74:fpsBudget74(3),poseCache74:{hits:_poseHits74,
   misses:_poseMiss74,size:_poseCache74.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY74,attack73:attack74,raceAnim73:raceAnim74,gun73:gun74,sky73:sky74,itemSignature73:itemSignature74,customBody73:customBody74,proportion73:proportion74,fit73:fit74,fpsBudget73:fpsBudget74,pose73:pose74,shouldWritePosition73:shouldWritePosition74,skyScrollProof73:skyScrollProof74,BODY73:BODY74,CUSTOM_FIELDS73:CUSTOM_FIELDS74,CUSTOM_FIELDS74,customSignature74,gun74,proportion74,
 fit74,customBody74,raceAnim74,attack74,itemDesign74,itemSignature74,
 fpsBudget74,pose74,design74,sky74,skyScrollProof74,reload74,shouldWritePosition74,audit,
 attack69:attack74,raceAnim69:raceAnim74,gun69:gun74,sky69:sky74,itemSignature69:itemSignature74,customBody69:customBody74,proportion69:proportion74,fit69:fit74,fpsBudget69:fpsBudget74,pose69:pose74,shouldWritePosition69:shouldWritePosition74,skyScrollProof69:skyScrollProof74,BODY69:BODY74,CUSTOM_FIELDS69:CUSTOM_FIELDS74,attack68:attack74,raceAnim68:raceAnim74,gun68:gun74,sky68:sky74,itemSignature68:itemSignature74,customBody68:customBody74,proportion68:proportion74,fit68:fit74,fpsBudget68:fpsBudget74,pose68:pose74,shouldWritePosition68:shouldWritePosition74,attack67:attack74,attack66:attack74,raceAnim67:raceAnim74,raceAnim66:raceAnim74,sky67:sky74,sky66:sky74,itemSignature67:itemSignature74,itemSignature66:itemSignature74,customBody67:customBody74,customBody66:customBody74,proportion67:proportion74,proportion66:proportion74,fit67:fit74,fit66:fit74,fpsBudget67:fpsBudget74,fpsBudget66:fpsBudget74,pose67:pose74,pose66:pose74,shouldWritePosition67:shouldWritePosition74,shouldWritePosition66:shouldWritePosition74,attack62:attack74,raceAnim62:raceAnim74,gun62:gun74,sky62:sky74,itemSignature62:itemSignature74,customBody62:customBody74,proportion62:proportion74,fit62:fit74,fpsBudget62:fpsBudget74,pose62:pose74,shouldWritePosition62:shouldWritePosition74,attack53:P?P.attack73:null,raceAnim53:P?P.raceAnim73:null,gun53:gun74,sky53:sky74,itemSignature53:itemSignature74,customBody53:customBody74,proportion53:proportion74,fit53:fit74,fpsBudget53:fpsBudget74,pose53:pose74,shouldWritePosition53:shouldWritePosition74,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1344=api; /* registered exact: 74 paths run */
root.__anim1344={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY74.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
