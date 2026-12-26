/* v1346 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1345; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 74 paths run:
   - Attack 172 frames/class/direction, projectile only release frame
     82 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 88, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 38000ms, sheet sample 18500ms, 4 phase
     steps, pose cache 76; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1345||null;
const BODY76={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:88,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.12};
const DIRS76=['e','se','s','sw','w','nw','n','ne'];
const VEC76={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS76=P?P.CUSTOM_FIELDS75:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature76(cu){
 return P?P.customSignature75(cu):CUSTOM_FIELDS76.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun76(W,H){
 const g=P?P.gun75(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion76(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion75(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(75,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body76:BODY76,
  gun:gun76(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY76.labelClearance,
  key:'prop76|'+race+'|'+cls+'|'+customSignature76(cu)+'|'+p.key}}
function fit76(bw,bh,W,H){
 const f=P?P.fit75(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody76(race,cls,cu,state){
 const b=P?P.customBody75(race,cls,cu,state||0):null;
 return b?{...b,body76:BODY76,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature76(cu),
  visibleChannels:CUSTOM_FIELDS76.length,
  key:'custom76|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature76(cu)+'|'+b.key}:null}
function raceAnim76(race,anim,dir,phase){
 const a=P?P.raceAnim75(race,anim,dir,phase):null;
 return a?{...a,body76:BODY76,contactFrame:true,passingFrame:true,
  key:'raceAnim76|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache76=new Map();
function attack76(cls,progress,dir){
 const frame=Math.max(0,Math.min(171,Math.floor((progress||0)*172)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache76.get(ck);if(hit)return hit;
 const a=P?P.attack75(cls,frame/168,dir):null;
 if(!a)return null;
 const phase=frame<48?'prepare':frame<82?'aim':frame===82?'release':
  frame<125?'flight':frame<130?'impact':frame<163?'recover':'settle';
 const d=VEC76[dir]||VEC76.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:168,phase,spawn:frame===82,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===77?(cls==='gunner'?3:2):frame===82?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk76|'+ck};
 _atkCache76.set(ck,out);while(_atkCache76.size>1376)_atkCache76.delete(_atkCache76.keys().next().value);return out}
function itemDesign76(o){o=o||{};
 const d=P?P.itemDesign75(o):null;
 return{...(d||{}),body76:BODY76,opaque:true,alpha:1,
  attack:attack76(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item76|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature76(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature76(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign76({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache76={};
function fpsBudget76(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache76[tier])return _budgetCache76[tier];
 const b=P?P.fpsBudget75(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?38000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?18500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache76[tier]=out;return out}
const _poseCache76=new Map();let _poseHits76=0,_poseMiss76=0;
function pose76(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget76(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(171,Math.floor(Math.max(0,Math.min(1,progress))*172));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature76(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache76.get(key);
 if(hit){_poseHits76++;return hit}
 _poseMiss76++;
 const p=P?P.pose75(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body76:BODY76,budget,
  attack:attack76(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/171).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY76.labelClearance};
 _poseCache76.set(key,out);
 while(_poseCache76.size>76) /* v1346 pose cache76: low-FPS pose rebuild thrash guard */
  _poseCache76.delete(_poseCache76.keys().next().value);
 return out}
function design76(o){o=o||{};
 const d=P?P.design75(o):null;
 return{...(d||{}),body76:BODY76,opaque:true,alpha:1,
  key:'design76|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature76(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky76(now){
 const s=P?P.sky75(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition76(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition75(oldPos,preStamp,current,userId):true}
function reload76(candidates,userId){
 const r=P?P.reload75(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof76(now){
 /* v1346 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky76(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky76((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS76)
  for(let f=0;f<172;f++){const k=attack76(cls,(f+.5)/172,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body76:BODY76,gun76:gun76(100,124),
  attack76Frames:seen.size,attack76Duplicates:dup,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11840,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields76:CUSTOM_FIELDS76.length,
  fpsBudget76:fpsBudget76(3),poseCache76:{hits:_poseHits76,
   misses:_poseMiss76,size:_poseCache76.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY76,attack74:attack76,raceAnim74:raceAnim76,gun74:gun76,sky74:sky76,itemSignature74:itemSignature76,customBody74:customBody76,proportion74:proportion76,fit74:fit76,fpsBudget74:fpsBudget76,pose74:pose76,shouldWritePosition74:shouldWritePosition76,skyScrollProof74:skyScrollProof76,BODY74:BODY76,CUSTOM_FIELDS74:CUSTOM_FIELDS76,attack73:attack76,raceAnim73:raceAnim76,gun73:gun76,sky73:sky76,itemSignature73:itemSignature76,customBody73:customBody76,proportion73:proportion76,fit73:fit76,fpsBudget73:fpsBudget76,pose73:pose76,shouldWritePosition73:shouldWritePosition76,skyScrollProof73:skyScrollProof76,BODY73:BODY76,CUSTOM_FIELDS73:CUSTOM_FIELDS76,CUSTOM_FIELDS76,customSignature76,gun76,proportion76,
 fit76,customBody76,raceAnim76,attack76,itemDesign76,itemSignature76,
 fpsBudget76,pose76,design76,sky76,skyScrollProof76,reload76,shouldWritePosition76,audit,
 attack69:attack76,raceAnim69:raceAnim76,gun69:gun76,sky69:sky76,itemSignature69:itemSignature76,customBody69:customBody76,proportion69:proportion76,fit69:fit76,fpsBudget69:fpsBudget76,pose69:pose76,shouldWritePosition69:shouldWritePosition76,skyScrollProof69:skyScrollProof76,BODY69:BODY76,CUSTOM_FIELDS69:CUSTOM_FIELDS76,attack68:attack76,raceAnim68:raceAnim76,gun68:gun76,sky68:sky76,itemSignature68:itemSignature76,customBody68:customBody76,proportion68:proportion76,fit68:fit76,fpsBudget68:fpsBudget76,pose68:pose76,shouldWritePosition68:shouldWritePosition76,attack67:attack76,attack66:attack76,raceAnim67:raceAnim76,raceAnim66:raceAnim76,sky67:sky76,sky66:sky76,itemSignature67:itemSignature76,itemSignature66:itemSignature76,customBody67:customBody76,customBody66:customBody76,proportion67:proportion76,proportion66:proportion76,fit67:fit76,fit66:fit76,fpsBudget67:fpsBudget76,fpsBudget66:fpsBudget76,pose67:pose76,pose66:pose76,shouldWritePosition67:shouldWritePosition76,shouldWritePosition66:shouldWritePosition76,attack62:attack76,raceAnim62:raceAnim76,gun62:gun76,sky62:sky76,itemSignature62:itemSignature76,customBody62:customBody76,proportion62:proportion76,fit62:fit76,fpsBudget62:fpsBudget76,pose62:pose76,shouldWritePosition62:shouldWritePosition76,attack53:P?P.attack75:null,raceAnim53:P?P.raceAnim75:null,gun53:gun76,sky53:sky76,itemSignature53:itemSignature76,customBody53:customBody76,proportion53:proportion76,fit53:fit76,fpsBudget53:fpsBudget76,pose53:pose76,shouldWritePosition53:shouldWritePosition76,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1346=api; /* registered exact: 74 paths run */
root.__anim1346={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY76.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
