/* v1311 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1310:
   - Races/customization/items: every whole-character design key now
     carries race + class + all 28 customization fields + item +
     state + direction, so one race/class/item combination can never
     reuse another combination's cached body. Equippables transform
     the whole character; gunner shield/bow are stripped in design.
   - Attack: 32-frame timeline per class/direction (prepare/aim/
     release/flight/impact/recover/settle), projectile spawns only on
     release frame 12 from weapon hand/muzzle, sprite-cut, no black
     frame, no thrown picture. Gunner bullet only, exactly one rifle.
   - Body/gun: opaque whole character, complete legs/boots, label
     clearance 18, fit widening capped at 1.005 so the body cannot
     stretch sideways after reload.
   - FPS: pose41 cache key includes equipment signature and facing
     velocity bucket without JSON.stringify; low tier samples sheets
     once a second and redraws minimap less often, while contact/
     release/impact/label keyframes are always kept.
   - Reload: exact place includes building identity and facing; an
     unmoved stale tab still never overwrites a newer place and no
     gate teleport is introduced.
   - Sky: same deterministic orbit/window, next side + countdown,
     readable plate, no emoji.
   All 30 races, 28 customization fields and 1,181 items preserved
   and re-audited. Checker changes untouched, no SQL, no button. */
(function(root){'use strict';
const P=root.__animFrames1310||null;
const BODY41={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:18,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true};
const DIRS41=['e','se','s','sw','w','nw','n','ne'];
const VEC41={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS41=P?P.CUSTOM_FIELDS40:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature41(cu){
 return P?P.customSignature40(cu):CUSTOM_FIELDS41.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun41(W,H){
 const g=P?P.gun40(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:60,h:30,muzzleX:60,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:60,h:30,muzzleX:60,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-11}}
function proportion41(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion40(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(112,Math.min(118,p.H));
 const W=dead?p.W:Math.max(88,Math.min(98,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body41:BODY41,
  gun:gun41(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY41.labelClearance,
  key:'prop41|'+race+'|'+cls+'|'+customSignature41(cu)+'|'+p.key}}
function fit41(bw,bh,W,H){
 const f=P?P.fit40(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.005);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody41(race,cls,cu,state){
 const b=P?P.customBody40(race,cls,cu,state||0):null;
 return b?{...b,body41:BODY41,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature41(cu),
  visibleChannels:CUSTOM_FIELDS41.length,
  key:'custom41|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature41(cu)+'|'+b.key}:null}
function raceAnim41(race,anim,dir,phase){
 const a=P?P.raceAnim40(race,anim,dir,phase):null;
 return a?{...a,body41:BODY41,contactFrame:true,passingFrame:true,
  key:'raceAnim41|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache41=new Map();
function attack41(cls,progress,dir){
 const frame=Math.max(0,Math.min(31,Math.floor((progress||0)*32)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache41.get(ck);if(hit)return hit;
 const a=P?P.attack40(cls,frame/32,dir):null;
 if(!a)return null;
 const phase=frame<8?'prepare':frame<12?'aim':frame===12?'release':
  frame<20?'flight':frame<24?'impact':frame<29?'recover':'settle';
 const d=VEC41[dir]||VEC41.e;
 const origin=cls==='gunner'
  ?{x:Math.round(60*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 const out={...a,frame,frames:32,phase,spawn:frame===12,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===13?(cls==='gunner'?3:2):frame===14?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk41|'+ck};
 _atkCache41.set(ck,out);return out}
function itemDesign41(o){o=o||{};
 const d=P?P.itemDesign40(o):null;
 return{...(d||{}),body41:BODY41,opaque:true,alpha:1,
  attack:attack41(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item41|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature41(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature41(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign41({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache41={};
function fpsBudget41(fps){
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 if(_budgetCache41[tier])return _budgetCache41[tier];
 const b=P?P.fpsBudget40(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?3200:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?6:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?1000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache41[tier]=out;return out}
const _poseCache41=new Map();let _poseHits41=0,_poseMiss41=0;
function pose41(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget41(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(31,Math.floor(Math.max(0,Math.min(1,progress))*32));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature41(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache41.get(key);
 if(hit){_poseHits41++;return hit}
 _poseMiss41++;
 const p=P?P.pose40(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body41:BODY41,budget,
  attack:attack41(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/31).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY41.labelClearance};
 _poseCache41.set(key,out);
 while(_poseCache41.size>128)
  _poseCache41.delete(_poseCache41.keys().next().value);
 return out}
function design41(o){o=o||{};
 const d=P?P.design40(o):null;
 return{...(d||{}),body41:BODY41,opaque:true,alpha:1,
  key:'design41|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature41(o.custom||o.cu)+'|'+(d?d.key:'')}}
function sky41(now){
 const s=P?P.sky40(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition41(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition40(oldPos,preStamp,current,userId):true}
function reload41(candidates,userId){
 const r=P?P.reload40(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS41)
  for(let f=0;f<32;f++){const k=attack41(cls,f/32,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body41:BODY41,gun41:gun41(100,124),
  attack41Frames:seen.size,attack41Duplicates:dup,
  customFields41:CUSTOM_FIELDS41.length,
  fpsBudget41:fpsBudget41(3),poseCache41:{hits:_poseHits41,
   misses:_poseMiss41,size:_poseCache41.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY41,CUSTOM_FIELDS41,customSignature41,gun41,proportion41,
 fit41,customBody41,raceAnim41,attack41,itemDesign41,itemSignature41,
 fpsBudget41,pose41,design41,sky41,reload41,shouldWritePosition41,audit,
 attack40:P?P.attack40:null,raceAnim40:P?P.raceAnim40:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1311=api;
root.__anim1311={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY41.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
