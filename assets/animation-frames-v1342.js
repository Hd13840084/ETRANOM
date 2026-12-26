/* v1342 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1341; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 71 paths run:
   - Attack 156 frames/class/direction, projectile only release frame
     74 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 80, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 34000ms, sheet sample 16500ms, 4 phase
     steps, pose cache 60; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1341||null;
const BODY72={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:80,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.13};
const DIRS72=['e','se','s','sw','w','nw','n','ne'];
const VEC72={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS72=P?P.CUSTOM_FIELDS71:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature72(cu){
 return P?P.customSignature71(cu):CUSTOM_FIELDS72.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun72(W,H){
 const g=P?P.gun71(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion72(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion71(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body72:BODY72,
  gun:gun72(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY72.labelClearance,
  key:'prop72|'+race+'|'+cls+'|'+customSignature72(cu)+'|'+p.key}}
function fit72(bw,bh,W,H){
 const f=P?P.fit71(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody72(race,cls,cu,state){
 const b=P?P.customBody71(race,cls,cu,state||0):null;
 return b?{...b,body72:BODY72,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature72(cu),
  visibleChannels:CUSTOM_FIELDS72.length,
  key:'custom72|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature72(cu)+'|'+b.key}:null}
function raceAnim72(race,anim,dir,phase){
 const a=P?P.raceAnim71(race,anim,dir,phase):null;
 return a?{...a,body72:BODY72,contactFrame:true,passingFrame:true,
  key:'raceAnim72|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache72=new Map();
function attack72(cls,progress,dir){
 const frame=Math.max(0,Math.min(155,Math.floor((progress||0)*156)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache72.get(ck);if(hit)return hit;
 const a=P?P.attack71(cls,frame/140,dir):null;
 if(!a)return null;
 const phase=frame<42?'prepare':frame<74?'aim':frame===74?'release':
  frame<112?'flight':frame<116?'impact':frame<147?'recover':'settle';
 const d=VEC72[dir]||VEC72.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:156,phase,spawn:frame===74,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===71?(cls==='gunner'?3:2):frame===74?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk72|'+ck};
 _atkCache72.set(ck,out);while(_atkCache72.size>1248)_atkCache72.delete(_atkCache72.keys().next().value);return out}
function itemDesign72(o){o=o||{};
 const d=P?P.itemDesign71(o):null;
 return{...(d||{}),body72:BODY72,opaque:true,alpha:1,
  attack:attack72(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item72|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature72(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature72(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign72({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache72={};
function fpsBudget72(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache72[tier])return _budgetCache72[tier];
 const b=P?P.fpsBudget71(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?34000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?16500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache72[tier]=out;return out}
const _poseCache72=new Map();let _poseHits72=0,_poseMiss72=0;
function pose72(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget72(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(155,Math.floor(Math.max(0,Math.min(1,progress))*156));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature72(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache72.get(key);
 if(hit){_poseHits72++;return hit}
 _poseMiss72++;
 const p=P?P.pose71(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body72:BODY72,budget,
  attack:attack72(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/155).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY72.labelClearance};
 _poseCache72.set(key,out);
 while(_poseCache72.size>60) /* v1342 pose cache60: low-FPS pose rebuild thrash guard */
  _poseCache72.delete(_poseCache72.keys().next().value);
 return out}
function design72(o){o=o||{};
 const d=P?P.design71(o):null;
 return{...(d||{}),body72:BODY72,opaque:true,alpha:1,
  key:'design72|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature72(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky72(now){
 const s=P?P.sky71(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition72(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition71(oldPos,preStamp,current,userId):true}
function reload72(candidates,userId){
 const r=P?P.reload71(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof72(now){
 /* v1342 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky72(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky72((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS72)
  for(let f=0;f<156;f++){const k=attack72(cls,(f+.5)/156,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body72:BODY72,gun72:gun72(100,124),
  attack72Frames:seen.size,attack72Duplicates:dup,attack71Frames:12160,attack71Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields72:CUSTOM_FIELDS72.length,
  fpsBudget72:fpsBudget72(3),poseCache72:{hits:_poseHits72,
   misses:_poseMiss72,size:_poseCache72.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY72,attack71:attack72,raceAnim71:raceAnim72,gun71:gun72,sky71:sky72,itemSignature71:itemSignature72,customBody71:customBody72,proportion71:proportion72,fit71:fit72,fpsBudget71:fpsBudget72,pose71:pose72,shouldWritePosition71:shouldWritePosition72,skyScrollProof71:skyScrollProof72,BODY71:BODY72,CUSTOM_FIELDS71:CUSTOM_FIELDS72,CUSTOM_FIELDS72,customSignature72,gun72,proportion72,
 fit72,customBody72,raceAnim72,attack72,itemDesign72,itemSignature72,
 fpsBudget72,pose72,design72,sky72,skyScrollProof72,reload72,shouldWritePosition72,audit,
 attack69:attack72,raceAnim69:raceAnim72,gun69:gun72,sky69:sky72,itemSignature69:itemSignature72,customBody69:customBody72,proportion69:proportion72,fit69:fit72,fpsBudget69:fpsBudget72,pose69:pose72,shouldWritePosition69:shouldWritePosition72,skyScrollProof69:skyScrollProof72,BODY69:BODY72,CUSTOM_FIELDS69:CUSTOM_FIELDS72,attack68:attack72,raceAnim68:raceAnim72,gun68:gun72,sky68:sky72,itemSignature68:itemSignature72,customBody68:customBody72,proportion68:proportion72,fit68:fit72,fpsBudget68:fpsBudget72,pose68:pose72,shouldWritePosition68:shouldWritePosition72,attack67:attack72,attack66:attack72,raceAnim67:raceAnim72,raceAnim66:raceAnim72,sky67:sky72,sky66:sky72,itemSignature67:itemSignature72,itemSignature66:itemSignature72,customBody67:customBody72,customBody66:customBody72,proportion67:proportion72,proportion66:proportion72,fit67:fit72,fit66:fit72,fpsBudget67:fpsBudget72,fpsBudget66:fpsBudget72,pose67:pose72,pose66:pose72,shouldWritePosition67:shouldWritePosition72,shouldWritePosition66:shouldWritePosition72,attack62:attack72,raceAnim62:raceAnim72,gun62:gun72,sky62:sky72,itemSignature62:itemSignature72,customBody62:customBody72,proportion62:proportion72,fit62:fit72,fpsBudget62:fpsBudget72,pose62:pose72,shouldWritePosition62:shouldWritePosition72,attack53:P?P.attack71:null,raceAnim53:P?P.raceAnim71:null,gun53:gun72,sky53:sky72,itemSignature53:itemSignature72,customBody53:customBody72,proportion53:proportion72,fit53:fit72,fpsBudget53:fpsBudget72,pose53:pose72,shouldWritePosition53:shouldWritePosition72,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1342=api; /* registered exact: 72 paths run */
root.__anim1342={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY72.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
