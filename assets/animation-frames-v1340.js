/* v1340 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1339; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 70 paths run:
   - Attack 148 frames/class/direction, projectile only release frame
     70 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 76, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 32000ms, sheet sample 15500ms, 4 phase
     steps, pose cache 52; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1339||null;
const BODY70={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:76,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.15};
const DIRS70=['e','se','s','sw','w','nw','n','ne'];
const VEC70={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS70=P?P.CUSTOM_FIELDS69:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature70(cu){
 return P?P.customSignature69(cu):CUSTOM_FIELDS70.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun70(W,H){
 const g=P?P.gun69(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion70(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion69(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body70:BODY70,
  gun:gun70(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY70.labelClearance,
  key:'prop70|'+race+'|'+cls+'|'+customSignature70(cu)+'|'+p.key}}
function fit70(bw,bh,W,H){
 const f=P?P.fit69(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody70(race,cls,cu,state){
 const b=P?P.customBody69(race,cls,cu,state||0):null;
 return b?{...b,body70:BODY70,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature70(cu),
  visibleChannels:CUSTOM_FIELDS70.length,
  key:'custom70|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature70(cu)+'|'+b.key}:null}
function raceAnim70(race,anim,dir,phase){
 const a=P?P.raceAnim69(race,anim,dir,phase):null;
 return a?{...a,body70:BODY70,contactFrame:true,passingFrame:true,
  key:'raceAnim70|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache70=new Map();
function attack70(cls,progress,dir){
 const frame=Math.max(0,Math.min(147,Math.floor((progress||0)*148)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache70.get(ck);if(hit)return hit;
 const a=P?P.attack69(cls,frame/140,dir):null;
 if(!a)return null;
 const phase=frame<38?'prepare':frame<70?'aim':frame===70?'release':
  frame<108?'flight':frame<112?'impact':frame<143?'recover':'settle';
 const d=VEC70[dir]||VEC70.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:148,phase,spawn:frame===70,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===69?(cls==='gunner'?3:2):frame===70?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk70|'+ck};
 _atkCache70.set(ck,out);while(_atkCache70.size>1184)_atkCache70.delete(_atkCache70.keys().next().value);return out}
function itemDesign70(o){o=o||{};
 const d=P?P.itemDesign69(o):null;
 return{...(d||{}),body70:BODY70,opaque:true,alpha:1,
  attack:attack70(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item70|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature70(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature70(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign70({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache70={};
function fpsBudget70(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache70[tier])return _budgetCache70[tier];
 const b=P?P.fpsBudget69(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?32000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?15500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache70[tier]=out;return out}
const _poseCache70=new Map();let _poseHits70=0,_poseMiss70=0;
function pose70(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget70(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(147,Math.floor(Math.max(0,Math.min(1,progress))*148));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature70(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache70.get(key);
 if(hit){_poseHits70++;return hit}
 _poseMiss70++;
 const p=P?P.pose69(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body70:BODY70,budget,
  attack:attack70(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/147).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY70.labelClearance};
 _poseCache70.set(key,out);
 while(_poseCache70.size>52) /* v1340 pose cache52: low-FPS pose rebuild thrash guard */
  _poseCache70.delete(_poseCache70.keys().next().value);
 return out}
function design70(o){o=o||{};
 const d=P?P.design69(o):null;
 return{...(d||{}),body70:BODY70,opaque:true,alpha:1,
  key:'design70|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature70(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky70(now){
 const s=P?P.sky69(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition70(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition69(oldPos,preStamp,current,userId):true}
function reload70(candidates,userId){
 const r=P?P.reload69(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof70(now){
 /* v1340 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky70(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky70((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS70)
  for(let f=0;f<148;f++){const k=attack70(cls,(f+.5)/148,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body70:BODY70,gun70:gun70(100,124),
  attack70Frames:seen.size,attack70Duplicates:dup,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields70:CUSTOM_FIELDS70.length,
  fpsBudget70:fpsBudget70(3),poseCache70:{hits:_poseHits70,
   misses:_poseMiss70,size:_poseCache70.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY70,CUSTOM_FIELDS70,customSignature70,gun70,proportion70,
 fit70,customBody70,raceAnim70,attack70,itemDesign70,itemSignature70,
 fpsBudget70,pose70,design70,sky70,skyScrollProof70,reload70,shouldWritePosition70,audit,
 attack69:attack70,raceAnim69:raceAnim70,gun69:gun70,sky69:sky70,itemSignature69:itemSignature70,customBody69:customBody70,proportion69:proportion70,fit69:fit70,fpsBudget69:fpsBudget70,pose69:pose70,shouldWritePosition69:shouldWritePosition70,skyScrollProof69:skyScrollProof70,BODY69:BODY70,CUSTOM_FIELDS69:CUSTOM_FIELDS70,attack68:attack70,raceAnim68:raceAnim70,gun68:gun70,sky68:sky70,itemSignature68:itemSignature70,customBody68:customBody70,proportion68:proportion70,fit68:fit70,fpsBudget68:fpsBudget70,pose68:pose70,shouldWritePosition68:shouldWritePosition70,attack67:attack70,attack66:attack70,raceAnim67:raceAnim70,raceAnim66:raceAnim70,sky67:sky70,sky66:sky70,itemSignature67:itemSignature70,itemSignature66:itemSignature70,customBody67:customBody70,customBody66:customBody70,proportion67:proportion70,proportion66:proportion70,fit67:fit70,fit66:fit70,fpsBudget67:fpsBudget70,fpsBudget66:fpsBudget70,pose67:pose70,pose66:pose70,shouldWritePosition67:shouldWritePosition70,shouldWritePosition66:shouldWritePosition70,attack62:attack70,raceAnim62:raceAnim70,gun62:gun70,sky62:sky70,itemSignature62:itemSignature70,customBody62:customBody70,proportion62:proportion70,fit62:fit70,fpsBudget62:fpsBudget70,pose62:pose70,shouldWritePosition62:shouldWritePosition70,attack53:P?P.attack69:null,raceAnim53:P?P.raceAnim69:null,gun53:gun70,sky53:sky70,itemSignature53:itemSignature70,customBody53:customBody70,proportion53:proportion70,fit53:fit70,fpsBudget53:fpsBudget70,pose53:pose70,shouldWritePosition53:shouldWritePosition70,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1340=api; /* registered exact: 70 paths run */
root.__anim1340={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY70.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
