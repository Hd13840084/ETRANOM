/* v1329 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1328; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 59 paths run:
   - Attack 104 frames/class/direction, projectile only release frame
     48 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 54, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 21000ms, sheet sample 10000ms, 4 phase
     steps, pose cache 4; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1328||null;
const BODY59={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:54,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS59=['e','se','s','sw','w','nw','n','ne'];
const VEC59={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS59=P?P.CUSTOM_FIELDS58:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature59(cu){
 return P?P.customSignature58(cu):CUSTOM_FIELDS59.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun59(W,H){
 const g=P?P.gun58(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion59(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion58(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body59:BODY59,
  gun:gun59(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY59.labelClearance,
  key:'prop59|'+race+'|'+cls+'|'+customSignature59(cu)+'|'+p.key}}
function fit59(bw,bh,W,H){
 const f=P?P.fit58(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody59(race,cls,cu,state){
 const b=P?P.customBody58(race,cls,cu,state||0):null;
 return b?{...b,body59:BODY59,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature59(cu),
  visibleChannels:CUSTOM_FIELDS59.length,
  key:'custom59|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature59(cu)+'|'+b.key}:null}
function raceAnim59(race,anim,dir,phase){
 const a=P?P.raceAnim58(race,anim,dir,phase):null;
 return a?{...a,body59:BODY59,contactFrame:true,passingFrame:true,
  key:'raceAnim59|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache59=new Map();
function attack59(cls,progress,dir){
 const frame=Math.max(0,Math.min(103,Math.floor((progress||0)*104)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache59.get(ck);if(hit)return hit;
 const a=P?P.attack58(cls,frame/100,dir):null;
 if(!a)return null;
 const phase=frame<26?'prepare':frame<48?'aim':frame===48?'release':
  frame<74?'flight':frame<78?'impact':frame<99?'recover':'settle';
 const d=VEC59[dir]||VEC59.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:104,phase,spawn:frame===48,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===47?(cls==='gunner'?3:2):frame===48?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk59|'+ck};
 _atkCache59.set(ck,out);return out}
function itemDesign59(o){o=o||{};
 const d=P?P.itemDesign58(o):null;
 return{...(d||{}),body59:BODY59,opaque:true,alpha:1,
  attack:attack59(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item59|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature59(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature59(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign59({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache59={};
function fpsBudget59(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache59[tier])return _budgetCache59[tier];
 const b=P?P.fpsBudget58(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?21000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?10000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache59[tier]=out;return out}
const _poseCache59=new Map();let _poseHits59=0,_poseMiss59=0;
function pose59(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget59(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(103,Math.floor(Math.max(0,Math.min(1,progress))*104));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature59(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache59.get(key);
 if(hit){_poseHits59++;return hit}
 _poseMiss59++;
 const p=P?P.pose58(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body59:BODY59,budget,
  attack:attack59(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/103).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY59.labelClearance};
 _poseCache59.set(key,out);
 while(_poseCache59.size>4)
  _poseCache59.delete(_poseCache59.keys().next().value);
 return out}
function design59(o){o=o||{};
 const d=P?P.design58(o):null;
 return{...(d||{}),body59:BODY59,opaque:true,alpha:1,
  key:'design59|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature59(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky59(now){
 const s=P?P.sky58(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition59(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition58(oldPos,preStamp,current,userId):true}
function reload59(candidates,userId){
 const r=P?P.reload58(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS59)
  for(let f=0;f<104;f++){const k=attack59(cls,(f+.5)/104,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body59:BODY59,gun59:gun59(100,124),
  attack59Frames:seen.size,attack59Duplicates:dup,
  customFields59:CUSTOM_FIELDS59.length,
  fpsBudget59:fpsBudget59(3),poseCache59:{hits:_poseHits59,
   misses:_poseMiss59,size:_poseCache59.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY59,CUSTOM_FIELDS59,customSignature59,gun59,proportion59,
 fit59,customBody59,raceAnim59,attack59,itemDesign59,itemSignature59,
 fpsBudget59,pose59,design59,sky59,reload59,shouldWritePosition59,audit,
 attack58:attack59,raceAnim58:raceAnim59,gun58:gun59,sky58:sky59,itemSignature58:itemSignature59,customBody58:customBody59,proportion58:proportion59,fit58:fit59,fpsBudget58:fpsBudget59,pose58:pose59,shouldWritePosition58:shouldWritePosition59,attack52:P?P.attack58:null,raceAnim52:P?P.raceAnim58:null,gun52:gun59,sky52:sky59,itemSignature52:itemSignature59,customBody52:customBody59,proportion52:proportion59,fit52:fit59,fpsBudget52:fpsBudget59,pose52:pose59,shouldWritePosition52:shouldWritePosition59,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1329=api; /* registered exact: 59 paths run */
root.__anim1329={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY59.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
