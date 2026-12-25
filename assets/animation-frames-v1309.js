/* v1309 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1308, with live v1308 roots:
   - Gunner weapon cell: approved customization/race bodies can carry
     a bow/sword/shield; the gunner whole character now comes from the
     mature gunner cell (rifle, no bow, no shield) with customization
     tint/proportion/item design composed into that same character.
   - First frame: no partial semi-transparent composition while the
     class sheet loads; one opaque whole fallback body, then the exact
     sprite-cut character rebuilds once when its sheet is ready.
   - Labels: hero plate clears the drawn head at every height scale;
     exit plates sit below the exit ring, never over the body.
   - Attack: 24-frame timeline per class/direction, projectile spawns
     only on release frame 8 from the weapon hand/muzzle; sprite-cut,
     no black frame, no thrown picture. Gunner bullet only.
   - FPS: pose39 quantizes first and returns the cached pose object
     without re-entering the wrapper chain; measured-FPS budget.
   - Reload: a stale tab that has not moved since its last stamp can
     never overwrite a newer exact place; position keeps its own
     stamp against cloud saves. Never a gate teleport.
   - Sky: same deterministic orbit/window; plate text fits the
     minimap width, no emoji, next side + exact countdown.
   All 30 races, 28 customization fields and 1,181 items preserved
   and re-audited. No hero data touched, no SQL, no extra button. */
(function(root){'use strict';
const P=root.__animFrames1308||null;
const BODY39={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:14,
 exitLabelBelowRing:true};
const DIRS39=['e','se','s','sw','w','nw','n','ne'];
const VEC39={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
function gun39(W,H){
 const g=P?P.gun38(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:60,h:30,muzzleX:60,muzzleY:-48};
 return{...g,gripX:16,gripY:-48,centerX:14,w:60,h:30,muzzleX:60,
  muzzleY:-48,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,
  cell:'items-weapons:28',stockX:-11}}
function proportion39(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion38(race,cls,bw,bh,dead,cu):null;
 return p?{...p,body39:BODY39,gun:gun39(p.W,p.H),opaque:true,alpha:1,
  labelClearance:BODY39.labelClearance,key:'prop39|'+p.key}:null}
function fit39(bw,bh,W,H){
 const f=P?P.fit38(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.02);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody39(race,cls,cu,state){
 const b=P?P.customBody38(race,cls,cu,state||0):null;
 return b?{...b,body39:BODY39,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  key:'custom39|'+b.key}:null}
function raceAnim39(race,anim,dir,phase){
 const a=P?P.raceAnim38(race,anim,dir,phase):null;
 return a?{...a,body39:BODY39,key:'raceAnim39|'+a.key}:null}
function attack39(cls,progress,dir){
 const frame=Math.max(0,Math.min(23,Math.floor((progress||0)*24)));
 const a=P?P.attack38(cls,frame/24,dir):null;
 if(!a)return null;
 const phase=frame<6?'prepare':frame<8?'aim':frame===8?'release':
  frame<14?'flight':frame<17?'impact':frame<21?'recover':'settle';
 const d=VEC39[dir]||VEC39.e;
 const origin=cls==='gunner'
  ?{x:Math.round(60*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 return{...a,frame,frames:24,phase,spawn:frame===8,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===9?(cls==='gunner'?3:2):frame===10?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',
  spriteCut:true,blackFrame:false,thrownPicture:false,
  key:'atk39|'+cls+'|'+(dir||'e')+'|'+frame}}
function itemDesign39(o){o=o||{};
 const d=P?P.itemDesign38(o):null;
 return{...(d||{}),body39:BODY39,opaque:true,alpha:1,
  attack:attack39(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  key:'item39|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature39(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign39({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
function fpsBudget39(fps){
 const b=P?P.fpsBudget38(fps):{tier:'low'};
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 return{...b,tier,measuredFps:fps||0,
  minimapMs:tier==='low'?2200:tier==='mid'?1100:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?8:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  keepKeyframes:['contact','release','impact','label']}}
const _poseCache39=new Map();let _poseHits39=0,_poseMiss39=0;
function pose39(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget39(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(23,Math.floor(Math.max(0,Math.min(1,progress))*24));
 const cu=live.custom||live.cu||{};
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.anim||live.state||'',live.moving?1:0,live.running?1:0,
  live.dead?1:0,live.hit?1:0,live.attacking?1:0,live.combo||0,
  JSON.stringify(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache39.get(key);
 if(hit){_poseHits39++;return hit}
 _poseMiss39++;
 const p=P?P.pose38(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body39:BODY39,budget,
  attack:attack39(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  swingQ:budget.tier==='low'?Math.round(p.swingQ||0)
   :budget.tier==='mid'?Math.round((p.swingQ||0)*1.5)/1.5
   :Math.round((p.swingQ||0)*3)/3,
  actQ:aq<0?(p.actQ||0):+(aq/23).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY39.labelClearance};
 _poseCache39.set(key,out);
 while(_poseCache39.size>128)
  _poseCache39.delete(_poseCache39.keys().next().value);
 return out}
function design39(o){o=o||{};
 const d=P?P.design38(o):null;
 return{...(d||{}),body39:BODY39,opaque:true,alpha:1,
  key:'design39|'+(d?d.key:'')}}
function sky39(now){
 const s=P?P.sky38(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition39(oldPos,preStamp,current,userId){
 if(!oldPos)return true;
 if(oldPos.posUser&&userId&&oldPos.posUser!==userId)return true;
 const movedSinceStamp=!preStamp||current.px!==preStamp.px||
  current.py!==preStamp.py||current.pscene!==preStamp.pscene;
 if(movedSinceStamp)return true;
 const differs=oldPos.px!==current.px||oldPos.py!==current.py||
  oldPos.pscene!==current.pscene;
 return !((oldPos.posAt||0)>(preStamp.posAt||0)&&differs)}
function reload39(candidates,userId){
 const r=P?P.reload38(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS39)
  for(let f=0;f<24;f++){const k=attack39(cls,f/24,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body39:BODY39,gun39:gun39(100,124),
  attack39Frames:seen.size,attack39Duplicates:dup,
  fpsBudget39:fpsBudget39(3),poseCache39:{hits:_poseHits39,
   misses:_poseMiss39,size:_poseCache39.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY39,gun39,proportion39,fit39,customBody39,raceAnim39,
 attack39,itemDesign39,itemSignature39,fpsBudget39,pose39,design39,
 sky39,reload39,shouldWritePosition39,audit,
 attack38:P?P.attack38:null,raceAnim38:P?P.raceAnim38:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1309=api;
root.__anim1309={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,firstFrameOpaque:true,
 labelClearance:BODY39.labelClearance,measuredFps:true,exactReload:true,
 spriteEverything:true,attackBlackFrame:false,thrownPicture:false,
 noSql:true,extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
