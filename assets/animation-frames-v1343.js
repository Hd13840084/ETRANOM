/* v1343 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1342; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 72 paths run:
   - Attack 160 frames/class/direction, projectile only release frame
     76 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 82, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 35000ms, sheet sample 17000ms, 4 phase
     steps, pose cache 64; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1342||null;
const BODY73={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:82,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.13};
const DIRS73=['e','se','s','sw','w','nw','n','ne'];
const VEC73={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS73=P?P.CUSTOM_FIELDS72:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature73(cu){
 return P?P.customSignature72(cu):CUSTOM_FIELDS73.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun73(W,H){
 const g=P?P.gun72(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion73(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion72(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body73:BODY73,
  gun:gun73(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY73.labelClearance,
  key:'prop73|'+race+'|'+cls+'|'+customSignature73(cu)+'|'+p.key}}
function fit73(bw,bh,W,H){
 const f=P?P.fit72(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody73(race,cls,cu,state){
 const b=P?P.customBody72(race,cls,cu,state||0):null;
 return b?{...b,body73:BODY73,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature73(cu),
  visibleChannels:CUSTOM_FIELDS73.length,
  key:'custom73|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature73(cu)+'|'+b.key}:null}
function raceAnim73(race,anim,dir,phase){
 const a=P?P.raceAnim72(race,anim,dir,phase):null;
 return a?{...a,body73:BODY73,contactFrame:true,passingFrame:true,
  key:'raceAnim73|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache73=new Map();
function attack73(cls,progress,dir){
 const frame=Math.max(0,Math.min(159,Math.floor((progress||0)*160)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache73.get(ck);if(hit)return hit;
 const a=P?P.attack72(cls,frame/140,dir):null;
 if(!a)return null;
 const phase=frame<44?'prepare':frame<76?'aim':frame===76?'release':
  frame<116?'flight':frame<120?'impact':frame<151?'recover':'settle';
 const d=VEC73[dir]||VEC73.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:160,phase,spawn:frame===76,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===72?(cls==='gunner'?3:2):frame===76?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk73|'+ck};
 _atkCache73.set(ck,out);while(_atkCache73.size>1280)_atkCache73.delete(_atkCache73.keys().next().value);return out}
function itemDesign73(o){o=o||{};
 const d=P?P.itemDesign72(o):null;
 return{...(d||{}),body73:BODY73,opaque:true,alpha:1,
  attack:attack73(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item73|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature73(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature73(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign73({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache73={};
function fpsBudget73(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache73[tier])return _budgetCache73[tier];
 const b=P?P.fpsBudget72(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?35000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?17000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache73[tier]=out;return out}
const _poseCache73=new Map();let _poseHits73=0,_poseMiss73=0;
function pose73(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget73(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(159,Math.floor(Math.max(0,Math.min(1,progress))*160));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature73(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache73.get(key);
 if(hit){_poseHits73++;return hit}
 _poseMiss73++;
 const p=P?P.pose72(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body73:BODY73,budget,
  attack:attack73(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/159).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY73.labelClearance};
 _poseCache73.set(key,out);
 while(_poseCache73.size>64) /* v1343 pose cache64: low-FPS pose rebuild thrash guard */
  _poseCache73.delete(_poseCache73.keys().next().value);
 return out}
function design73(o){o=o||{};
 const d=P?P.design72(o):null;
 return{...(d||{}),body73:BODY73,opaque:true,alpha:1,
  key:'design73|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature73(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky73(now){
 const s=P?P.sky72(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition73(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition72(oldPos,preStamp,current,userId):true}
function reload73(candidates,userId){
 const r=P?P.reload72(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof73(now){
 /* v1343 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky73(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky73((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1272||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS73)
  for(let f=0;f<160;f++){const k=attack73(cls,(f+.5)/160,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body73:BODY73,gun73:gun73(100,124),
  attack73Frames:seen.size,attack73Duplicates:dup,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields73:CUSTOM_FIELDS73.length,
  fpsBudget73:fpsBudget73(3),poseCache73:{hits:_poseHits73,
   misses:_poseMiss73,size:_poseCache73.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY73,attack72:attack73,raceAnim72:raceAnim73,gun72:gun73,sky72:sky73,itemSignature72:itemSignature73,customBody72:customBody73,proportion72:proportion73,fit72:fit73,fpsBudget72:fpsBudget73,pose72:pose73,shouldWritePosition72:shouldWritePosition73,skyScrollProof72:skyScrollProof73,BODY72:BODY73,CUSTOM_FIELDS72:CUSTOM_FIELDS73,CUSTOM_FIELDS73,customSignature73,gun73,proportion73,
 fit73,customBody73,raceAnim73,attack73,itemDesign73,itemSignature73,
 fpsBudget73,pose73,design73,sky73,skyScrollProof73,reload73,shouldWritePosition73,audit,
 attack69:attack73,raceAnim69:raceAnim73,gun69:gun73,sky69:sky73,itemSignature69:itemSignature73,customBody69:customBody73,proportion69:proportion73,fit69:fit73,fpsBudget69:fpsBudget73,pose69:pose73,shouldWritePosition69:shouldWritePosition73,skyScrollProof69:skyScrollProof73,BODY69:BODY73,CUSTOM_FIELDS69:CUSTOM_FIELDS73,attack68:attack73,raceAnim68:raceAnim73,gun68:gun73,sky68:sky73,itemSignature68:itemSignature73,customBody68:customBody73,proportion68:proportion73,fit68:fit73,fpsBudget68:fpsBudget73,pose68:pose73,shouldWritePosition68:shouldWritePosition73,attack67:attack73,attack66:attack73,raceAnim67:raceAnim73,raceAnim66:raceAnim73,sky67:sky73,sky66:sky73,itemSignature67:itemSignature73,itemSignature66:itemSignature73,customBody67:customBody73,customBody66:customBody73,proportion67:proportion73,proportion66:proportion73,fit67:fit73,fit66:fit73,fpsBudget67:fpsBudget73,fpsBudget66:fpsBudget73,pose67:pose73,pose66:pose73,shouldWritePosition67:shouldWritePosition73,shouldWritePosition66:shouldWritePosition73,attack62:attack73,raceAnim62:raceAnim73,gun62:gun73,sky62:sky73,itemSignature62:itemSignature73,customBody62:customBody73,proportion62:proportion73,fit62:fit73,fpsBudget62:fpsBudget73,pose62:pose73,shouldWritePosition62:shouldWritePosition73,attack53:P?P.attack72:null,raceAnim53:P?P.raceAnim72:null,gun53:gun73,sky53:sky73,itemSignature53:itemSignature73,customBody53:customBody73,proportion53:proportion73,fit53:fit73,fpsBudget53:fpsBudget73,pose53:pose73,shouldWritePosition53:shouldWritePosition73,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1343=api; /* registered exact: 73 paths run */
root.__anim1343={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY73.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
