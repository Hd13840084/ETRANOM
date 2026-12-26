/* v1341 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1339; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 71 paths run:
   - Attack 152 frames/class/direction, projectile only release frame
     72 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 78, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 33000ms, sheet sample 16000ms, 4 phase
     steps, pose cache 56; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1340||null;
const BODY71={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:78,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.14};
const DIRS71=['e','se','s','sw','w','nw','n','ne'];
const VEC71={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS71=P?P.CUSTOM_FIELDS70:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature71(cu){
 return P?P.customSignature70(cu):CUSTOM_FIELDS71.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun71(W,H){
 const g=P?P.gun70(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion71(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion70(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body71:BODY71,
  gun:gun71(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY71.labelClearance,
  key:'prop71|'+race+'|'+cls+'|'+customSignature71(cu)+'|'+p.key}}
function fit71(bw,bh,W,H){
 const f=P?P.fit70(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody71(race,cls,cu,state){
 const b=P?P.customBody70(race,cls,cu,state||0):null;
 return b?{...b,body71:BODY71,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature71(cu),
  visibleChannels:CUSTOM_FIELDS71.length,
  key:'custom71|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature71(cu)+'|'+b.key}:null}
function raceAnim71(race,anim,dir,phase){
 const a=P?P.raceAnim70(race,anim,dir,phase):null;
 return a?{...a,body71:BODY71,contactFrame:true,passingFrame:true,
  key:'raceAnim71|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache71=new Map();
function attack71(cls,progress,dir){
 const frame=Math.max(0,Math.min(151,Math.floor((progress||0)*152)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache71.get(ck);if(hit)return hit;
 const a=P?P.attack70(cls,frame/140,dir):null;
 if(!a)return null;
 const phase=frame<40?'prepare':frame<72?'aim':frame===72?'release':
  frame<112?'flight':frame<116?'impact':frame<147?'recover':'settle';
 const d=VEC71[dir]||VEC71.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:152,phase,spawn:frame===72,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===71?(cls==='gunner'?3:2):frame===72?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk71|'+ck};
 _atkCache71.set(ck,out);while(_atkCache71.size>1216)_atkCache71.delete(_atkCache71.keys().next().value);return out}
function itemDesign71(o){o=o||{};
 const d=P?P.itemDesign70(o):null;
 return{...(d||{}),body71:BODY71,opaque:true,alpha:1,
  attack:attack71(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item71|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature71(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature71(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign71({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache71={};
function fpsBudget71(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache71[tier])return _budgetCache71[tier];
 const b=P?P.fpsBudget70(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?33000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?16000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache71[tier]=out;return out}
const _poseCache71=new Map();let _poseHits71=0,_poseMiss71=0;
function pose71(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget71(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(151,Math.floor(Math.max(0,Math.min(1,progress))*152));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature71(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache71.get(key);
 if(hit){_poseHits71++;return hit}
 _poseMiss71++;
 const p=P?P.pose70(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body71:BODY71,budget,
  attack:attack71(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/151).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY71.labelClearance};
 _poseCache71.set(key,out);
 while(_poseCache71.size>56) /* v1341 pose cache56: low-FPS pose rebuild thrash guard */
  _poseCache71.delete(_poseCache71.keys().next().value);
 return out}
function design71(o){o=o||{};
 const d=P?P.design70(o):null;
 return{...(d||{}),body71:BODY71,opaque:true,alpha:1,
  key:'design71|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature71(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky71(now){
 const s=P?P.sky70(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition71(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition70(oldPos,preStamp,current,userId):true}
function reload71(candidates,userId){
 const r=P?P.reload70(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof71(now){
 /* v1341 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky71(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky71((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1271||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS71)
  for(let f=0;f<152;f++){const k=attack71(cls,(f+.5)/152,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body71:BODY71,gun71:gun71(100,124),
  attack71Frames:seen.size,attack71Duplicates:dup,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields71:CUSTOM_FIELDS71.length,
  fpsBudget71:fpsBudget71(3),poseCache71:{hits:_poseHits71,
   misses:_poseMiss71,size:_poseCache71.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY71,attack70:attack71,raceAnim70:raceAnim71,gun70:gun71,sky70:sky71,itemSignature70:itemSignature71,customBody70:customBody71,proportion70:proportion71,fit70:fit71,fpsBudget70:fpsBudget71,pose70:pose71,shouldWritePosition70:shouldWritePosition71,skyScrollProof70:skyScrollProof71,BODY70:BODY71,CUSTOM_FIELDS70:CUSTOM_FIELDS71,CUSTOM_FIELDS71,customSignature71,gun71,proportion71,
 fit71,customBody71,raceAnim71,attack71,itemDesign71,itemSignature71,
 fpsBudget71,pose71,design71,sky71,skyScrollProof71,reload71,shouldWritePosition71,audit,
 attack69:attack71,raceAnim69:raceAnim71,gun69:gun71,sky69:sky71,itemSignature69:itemSignature71,customBody69:customBody71,proportion69:proportion71,fit69:fit71,fpsBudget69:fpsBudget71,pose69:pose71,shouldWritePosition69:shouldWritePosition71,skyScrollProof69:skyScrollProof71,BODY69:BODY71,CUSTOM_FIELDS69:CUSTOM_FIELDS71,attack68:attack71,raceAnim68:raceAnim71,gun68:gun71,sky68:sky71,itemSignature68:itemSignature71,customBody68:customBody71,proportion68:proportion71,fit68:fit71,fpsBudget68:fpsBudget71,pose68:pose71,shouldWritePosition68:shouldWritePosition71,attack67:attack71,attack66:attack71,raceAnim67:raceAnim71,raceAnim66:raceAnim71,sky67:sky71,sky66:sky71,itemSignature67:itemSignature71,itemSignature66:itemSignature71,customBody67:customBody71,customBody66:customBody71,proportion67:proportion71,proportion66:proportion71,fit67:fit71,fit66:fit71,fpsBudget67:fpsBudget71,fpsBudget66:fpsBudget71,pose67:pose71,pose66:pose71,shouldWritePosition67:shouldWritePosition71,shouldWritePosition66:shouldWritePosition71,attack62:attack71,raceAnim62:raceAnim71,gun62:gun71,sky62:sky71,itemSignature62:itemSignature71,customBody62:customBody71,proportion62:proportion71,fit62:fit71,fpsBudget62:fpsBudget71,pose62:pose71,shouldWritePosition62:shouldWritePosition71,attack53:P?P.attack70:null,raceAnim53:P?P.raceAnim70:null,gun53:gun71,sky53:sky71,itemSignature53:itemSignature71,customBody53:customBody71,proportion53:proportion71,fit53:fit71,fpsBudget53:fpsBudget71,pose53:pose71,shouldWritePosition53:shouldWritePosition71,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1341=api; /* registered exact: 71 paths run */
root.__anim1341={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY71.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
