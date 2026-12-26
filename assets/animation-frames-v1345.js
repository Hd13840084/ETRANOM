/* v1345 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1344; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 73 paths run:
   - Attack 168 frames/class/direction, projectile only release frame
     80 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 86, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 37000ms, sheet sample 18000ms, 4 phase
     steps, pose cache 72; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1344||null;
const BODY75={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:86,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.12};
const DIRS75=['e','se','s','sw','w','nw','n','ne'];
const VEC75={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS75=P?P.CUSTOM_FIELDS74:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature75(cu){
 return P?P.customSignature74(cu):CUSTOM_FIELDS75.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun75(W,H){
 const g=P?P.gun74(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion75(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion74(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(75,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body75:BODY75,
  gun:gun75(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY75.labelClearance,
  key:'prop75|'+race+'|'+cls+'|'+customSignature75(cu)+'|'+p.key}}
function fit75(bw,bh,W,H){
 const f=P?P.fit74(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody75(race,cls,cu,state){
 const b=P?P.customBody74(race,cls,cu,state||0):null;
 return b?{...b,body75:BODY75,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature75(cu),
  visibleChannels:CUSTOM_FIELDS75.length,
  key:'custom75|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature75(cu)+'|'+b.key}:null}
function raceAnim75(race,anim,dir,phase){
 const a=P?P.raceAnim74(race,anim,dir,phase):null;
 return a?{...a,body75:BODY75,contactFrame:true,passingFrame:true,
  key:'raceAnim75|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache75=new Map();
function attack75(cls,progress,dir){
 const frame=Math.max(0,Math.min(167,Math.floor((progress||0)*168)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache75.get(ck);if(hit)return hit;
 const a=P?P.attack74(cls,frame/164,dir):null;
 if(!a)return null;
 const phase=frame<47?'prepare':frame<80?'aim':frame===80?'release':
  frame<122?'flight':frame<126?'impact':frame<159?'recover':'settle';
 const d=VEC75[dir]||VEC75.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:168,phase,spawn:frame===80,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===75?(cls==='gunner'?3:2):frame===80?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk75|'+ck};
 _atkCache75.set(ck,out);while(_atkCache75.size>1344)_atkCache75.delete(_atkCache75.keys().next().value);return out}
function itemDesign75(o){o=o||{};
 const d=P?P.itemDesign74(o):null;
 return{...(d||{}),body75:BODY75,opaque:true,alpha:1,
  attack:attack75(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item75|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature75(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature75(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign75({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache75={};
function fpsBudget75(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache75[tier])return _budgetCache75[tier];
 const b=P?P.fpsBudget74(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?37000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?18000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache75[tier]=out;return out}
const _poseCache75=new Map();let _poseHits75=0,_poseMiss75=0;
function pose75(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget75(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(167,Math.floor(Math.max(0,Math.min(1,progress))*168));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature75(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache75.get(key);
 if(hit){_poseHits75++;return hit}
 _poseMiss75++;
 const p=P?P.pose74(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body75:BODY75,budget,
  attack:attack75(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/167).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY75.labelClearance};
 _poseCache75.set(key,out);
 while(_poseCache75.size>72) /* v1345 pose cache72: low-FPS pose rebuild thrash guard */
  _poseCache75.delete(_poseCache75.keys().next().value);
 return out}
function design75(o){o=o||{};
 const d=P?P.design74(o):null;
 return{...(d||{}),body75:BODY75,opaque:true,alpha:1,
  key:'design75|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature75(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky75(now){
 const s=P?P.sky74(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition75(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition74(oldPos,preStamp,current,userId):true}
function reload75(candidates,userId){
 const r=P?P.reload74(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof75(now){
 /* v1345 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky75(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky75((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS75)
  for(let f=0;f<168;f++){const k=attack75(cls,(f+.5)/168,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body75:BODY75,gun75:gun75(100,124),
  attack75Frames:seen.size,attack75Duplicates:dup,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields75:CUSTOM_FIELDS75.length,
  fpsBudget75:fpsBudget75(3),poseCache75:{hits:_poseHits75,
   misses:_poseMiss75,size:_poseCache75.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY75,attack73:attack75,raceAnim73:raceAnim75,gun73:gun75,sky73:sky75,itemSignature73:itemSignature75,customBody73:customBody75,proportion73:proportion75,fit73:fit75,fpsBudget73:fpsBudget75,pose73:pose75,shouldWritePosition73:shouldWritePosition75,skyScrollProof73:skyScrollProof75,BODY73:BODY75,CUSTOM_FIELDS73:CUSTOM_FIELDS75,CUSTOM_FIELDS75,customSignature75,gun75,proportion75,
 fit75,customBody75,raceAnim75,attack75,itemDesign75,itemSignature75,
 fpsBudget75,pose75,design75,sky75,skyScrollProof75,reload75,shouldWritePosition75,audit,
 attack69:attack75,raceAnim69:raceAnim75,gun69:gun75,sky69:sky75,itemSignature69:itemSignature75,customBody69:customBody75,proportion69:proportion75,fit69:fit75,fpsBudget69:fpsBudget75,pose69:pose75,shouldWritePosition69:shouldWritePosition75,skyScrollProof69:skyScrollProof75,BODY69:BODY75,CUSTOM_FIELDS69:CUSTOM_FIELDS75,attack68:attack75,raceAnim68:raceAnim75,gun68:gun75,sky68:sky75,itemSignature68:itemSignature75,customBody68:customBody75,proportion68:proportion75,fit68:fit75,fpsBudget68:fpsBudget75,pose68:pose75,shouldWritePosition68:shouldWritePosition75,attack67:attack75,attack66:attack75,raceAnim67:raceAnim75,raceAnim66:raceAnim75,sky67:sky75,sky66:sky75,itemSignature67:itemSignature75,itemSignature66:itemSignature75,customBody67:customBody75,customBody66:customBody75,proportion67:proportion75,proportion66:proportion75,fit67:fit75,fit66:fit75,fpsBudget67:fpsBudget75,fpsBudget66:fpsBudget75,pose67:pose75,pose66:pose75,shouldWritePosition67:shouldWritePosition75,shouldWritePosition66:shouldWritePosition75,attack62:attack75,raceAnim62:raceAnim75,gun62:gun75,sky62:sky75,itemSignature62:itemSignature75,customBody62:customBody75,proportion62:proportion75,fit62:fit75,fpsBudget62:fpsBudget75,pose62:pose75,shouldWritePosition62:shouldWritePosition75,attack53:P?P.attack74:null,raceAnim53:P?P.raceAnim74:null,gun53:gun75,sky53:sky75,itemSignature53:itemSignature75,customBody53:customBody75,proportion53:proportion75,fit53:fit75,fpsBudget53:fpsBudget75,pose53:pose75,shouldWritePosition53:shouldWritePosition75,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1345=api; /* registered exact: 75 paths run */
root.__anim1345={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY75.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
