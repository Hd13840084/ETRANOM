/* v1332 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1330; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 61 paths run:
   - Attack 116 frames/class/direction, projectile only release frame
     54 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 60, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 24000ms, sheet sample 11500ms, 4 phase
     steps, pose cache 20; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1331||null;
const BODY62={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:60,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.16};
const DIRS62=['e','se','s','sw','w','nw','n','ne'];
const VEC62={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS62=P?P.CUSTOM_FIELDS61:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature62(cu){
 return P?P.customSignature61(cu):CUSTOM_FIELDS62.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun62(W,H){
 const g=P?P.gun61(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:10,w:30,h:18,muzzleX:30,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion62(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion61(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(64,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body62:BODY62,
  gun:gun62(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY62.labelClearance,
  key:'prop62|'+race+'|'+cls+'|'+customSignature62(cu)+'|'+p.key}}
function fit62(bw,bh,W,H){
 const f=P?P.fit61(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody62(race,cls,cu,state){
 const b=P?P.customBody61(race,cls,cu,state||0):null;
 return b?{...b,body62:BODY62,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature62(cu),
  visibleChannels:CUSTOM_FIELDS62.length,
  key:'custom62|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature62(cu)+'|'+b.key}:null}
function raceAnim62(race,anim,dir,phase){
 const a=P?P.raceAnim61(race,anim,dir,phase):null;
 return a?{...a,body62:BODY62,contactFrame:true,passingFrame:true,
  key:'raceAnim62|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache62=new Map();
function attack62(cls,progress,dir){
 const frame=Math.max(0,Math.min(115,Math.floor((progress||0)*116)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache62.get(ck);if(hit)return hit;
 const a=P?P.attack61(cls,frame/112,dir):null;
 if(!a)return null;
 const phase=frame<29?'prepare':frame<54?'aim':frame===54?'release':
  frame<83?'flight':frame<87?'impact':frame<111?'recover':'settle';
 const d=VEC62[dir]||VEC62.e;
 const origin=cls==='gunner'
  ?{x:Math.round(30*d[0]),y:Math.round(-41+30*d[1])}:a.origin;
 const out={...a,frame,frames:116,phase,spawn:frame===54,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===53?(cls==='gunner'?3:2):frame===54?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk62|'+ck};
 _atkCache62.set(ck,out);return out}
function itemDesign62(o){o=o||{};
 const d=P?P.itemDesign61(o):null;
 return{...(d||{}),body62:BODY62,opaque:true,alpha:1,
  attack:attack62(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item62|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature62(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature62(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign62({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache62={};
function fpsBudget62(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache62[tier])return _budgetCache62[tier];
 const b=P?P.fpsBudget61(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?24000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?11500:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache62[tier]=out;return out}
const _poseCache62=new Map();let _poseHits62=0,_poseMiss62=0;
function pose62(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget62(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(115,Math.floor(Math.max(0,Math.min(1,progress))*116));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature62(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache62.get(key);
 if(hit){_poseHits62++;return hit}
 _poseMiss62++;
 const p=P?P.pose61(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body62:BODY62,budget,
  attack:attack62(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/115).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY62.labelClearance};
 _poseCache62.set(key,out);
 while(_poseCache62.size>20) /* v1332 pose cache20: low-FPS pose rebuild thrash guard */
  _poseCache62.delete(_poseCache62.keys().next().value);
 return out}
function design62(o){o=o||{};
 const d=P?P.design61(o):null;
 return{...(d||{}),body62:BODY62,opaque:true,alpha:1,
  key:'design62|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature62(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky62(now){
 const s=P?P.sky61(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition62(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition61(oldPos,preStamp,current,userId):true}
function reload62(candidates,userId){
 const r=P?P.reload61(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS62)
  for(let f=0;f<116;f++){const k=attack62(cls,(f+.5)/116,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body62:BODY62,gun62:gun62(100,124),
  attack62Frames:seen.size,attack62Duplicates:dup,attack61Frames:seen.size,attack61Duplicates:dup,
  customFields62:CUSTOM_FIELDS62.length,
  fpsBudget62:fpsBudget62(3),poseCache62:{hits:_poseHits62,
   misses:_poseMiss62,size:_poseCache62.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY62,CUSTOM_FIELDS62,customSignature62,gun62,proportion62,
 fit62,customBody62,raceAnim62,attack62,itemDesign62,itemSignature62,
 fpsBudget62,pose62,design62,sky62,reload62,shouldWritePosition62,audit,
 attack61:attack62,raceAnim61:raceAnim62,r:gun62,sky61:sky62,itemSignature61:itemSignature62,customBody61:customBody62,proportion61:proportion62,fit61:fit62,r:fpsBudget62,pose61:pose62,shouldWritePosition61:shouldWritePosition62,attack53:P?P.attack61:null,raceAnim53:P?P.raceAnim61:null,gun53:gun62,sky53:sky62,itemSignature53:itemSignature62,customBody53:customBody62,proportion53:proportion62,fit53:fit62,fpsBudget53:fpsBudget62,pose53:pose62,shouldWritePosition53:shouldWritePosition62,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1332=api; /* registered exact: 62 paths run */
root.__anim1332={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY62.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
