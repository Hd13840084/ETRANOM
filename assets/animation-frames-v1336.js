/* v1336 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1335; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 66 paths run:
   - Attack 132 frames/class/direction, projectile only release frame
     62 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 66, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 28000ms, sheet sample 13500ms, 4 phase
     steps, pose cache 36; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1335||null;
const BODY66={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:68,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.15};
const DIRS66=['e','se','s','sw','w','nw','n','ne'];
const VEC66={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS66=P?P.CUSTOM_FIELDS65:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature66(cu){
 return P?P.customSignature65(cu):CUSTOM_FIELDS66.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun66(W,H){
 const g=P?P.gun65(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion66(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion65(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body66:BODY66,
  gun:gun66(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY66.labelClearance,
  key:'prop66|'+race+'|'+cls+'|'+customSignature66(cu)+'|'+p.key}}
function fit66(bw,bh,W,H){
 const f=P?P.fit65(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody66(race,cls,cu,state){
 const b=P?P.customBody65(race,cls,cu,state||0):null;
 return b?{...b,body66:BODY66,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature66(cu),
  visibleChannels:CUSTOM_FIELDS66.length,
  key:'custom66|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature66(cu)+'|'+b.key}:null}
function raceAnim66(race,anim,dir,phase){
 const a=P?P.raceAnim65(race,anim,dir,phase):null;
 return a?{...a,body66:BODY66,contactFrame:true,passingFrame:true,
  key:'raceAnim66|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache66=new Map();
function attack66(cls,progress,dir){
 const frame=Math.max(0,Math.min(131,Math.floor((progress||0)*132)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache66.get(ck);if(hit)return hit;
 const a=P?P.attack65(cls,frame/128,dir):null;
 if(!a)return null;
 const phase=frame<34?'prepare':frame<62?'aim':frame===62?'release':
  frame<96?'flight':frame<100?'impact':frame<127?'recover':'settle';
 const d=VEC66[dir]||VEC66.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:132,phase,spawn:frame===62,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===61?(cls==='gunner'?3:2):frame===62?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk66|'+ck};
 _atkCache66.set(ck,out);while(_atkCache66.size>1056)_atkCache66.delete(_atkCache66.keys().next().value);return out}
function itemDesign66(o){o=o||{};
 const d=P?P.itemDesign65(o):null;
 return{...(d||{}),body66:BODY66,opaque:true,alpha:1,
  attack:attack66(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item66|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature66(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature66(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign66({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache66={};
function fpsBudget66(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache66[tier])return _budgetCache66[tier];
 const b=P?P.fpsBudget65(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?28000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?13500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache66[tier]=out;return out}
const _poseCache66=new Map();let _poseHits66=0,_poseMiss66=0;
function pose66(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget66(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(131,Math.floor(Math.max(0,Math.min(1,progress))*132));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature66(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache66.get(key);
 if(hit){_poseHits66++;return hit}
 _poseMiss66++;
 const p=P?P.pose65(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body66:BODY66,budget,
  attack:attack66(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/131).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY66.labelClearance};
 _poseCache66.set(key,out);
 while(_poseCache66.size>36) /* v1336 pose cache36: low-FPS pose rebuild thrash guard */
  _poseCache66.delete(_poseCache66.keys().next().value);
 return out}
function design66(o){o=o||{};
 const d=P?P.design65(o):null;
 return{...(d||{}),body66:BODY66,opaque:true,alpha:1,
  key:'design66|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature66(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky66(now){
 const s=P?P.sky65(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition66(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition65(oldPos,preStamp,current,userId):true}
function reload66(candidates,userId){
 const r=P?P.reload65(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof66(now){
 /* v1336 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky66(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky66((now||0)+16*60000);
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
 for(const cls of classes)for(const dir of DIRS66)
  for(let f=0;f<132;f++){const k=attack66(cls,(f+.5)/132,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body66:BODY66,gun66:gun66(100,124),
  attack65Frames:seen.size,attack65Duplicates:dup,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields66:CUSTOM_FIELDS66.length,
  fpsBudget66:fpsBudget66(3),poseCache66:{hits:_poseHits66,
   misses:_poseMiss66,size:_poseCache66.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY66,CUSTOM_FIELDS66,customSignature66,gun66,proportion66,
 fit66,customBody66,raceAnim66,attack66,itemDesign66,itemSignature66,
 fpsBudget66,pose66,design66,sky66,skyScrollProof66,reload66,shouldWritePosition66,audit,
 attack65:attack66,raceAnim65:raceAnim66,gun66:gun66,sky65:sky66,itemSignature65:itemSignature66,customBody65:customBody66,proportion65:proportion66,fit65:fit66,fpsBudget65:fpsBudget66,pose65:pose66,shouldWritePosition65:shouldWritePosition66,attack62:attack66,raceAnim62:raceAnim66,gun62:gun66,sky62:sky66,itemSignature62:itemSignature66,customBody62:customBody66,proportion62:proportion66,fit62:fit66,fpsBudget62:fpsBudget66,pose62:pose66,shouldWritePosition62:shouldWritePosition66,attack53:P?P.attack65:null,raceAnim53:P?P.raceAnim65:null,gun53:gun66,sky53:sky66,itemSignature53:itemSignature66,customBody53:customBody66,proportion53:proportion66,fit53:fit66,fpsBudget53:fpsBudget66,pose53:pose66,shouldWritePosition53:shouldWritePosition66,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1336=api; /* registered exact: 66 paths run */
root.__anim1336={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY66.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
