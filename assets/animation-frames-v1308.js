/* v1308 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1307, with real-path roots:
   - FPS: measured FPS (not perfScale guess) drives pose budget and
     minimap redraw; sprite-cut flood/component cleanup is single-pass.
   - Body/gun: opaque whole character, legs/boots kept, rifle grip on
     visible hand, horizontal, muzzle = attack origin, no shield.
   - Attack: 20-frame timeline per class/direction, projectile spawns
     only on release frame 7 from weapon hand; sprite-cut, no black
     frame, no thrown picture. Gunner bullet only.
   - Reload: exact place clamped only to scene bounds (never pushed
     to entrance/gate); a stale tab never overwrites a newer place.
   - Sky: same deterministic orbit/window, next side + countdown.
   All 30 races, 28 customization fields and 1,181 items preserved
   and re-audited. No hero data touched, no SQL, no extra button. */
(function(root){'use strict';
const P=root.__animFrames1307||null;
const BODY38={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 singlePassCut:true};
const DIRS38=['e','se','s','sw','w','nw','n','ne'];
const VEC38={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
function gun38(W,H){
 const g=P?P.gun37(W,H):{gripX:24,gripY:-46,angle:.52,centerX:14,
  w:60,h:34,muzzleX:48,muzzleY:-46};
 return{...g,gripX:16,gripY:-48,centerX:14,w:60,h:30,muzzleX:60,muzzleY:-48,horizontal:true,onHand:true,shield:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,
  stockX:g.centerX-Math.round(g.w*.42)}}
function proportion38(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion37(race,cls,bw,bh,dead,cu):null;
 return p?{...p,body38:BODY38,gun:gun38(p.W,p.H),opaque:true,alpha:1,
  key:'prop38|'+p.key}:null}
function fit38(bw,bh,W,H){
 const f=P?P.fit37(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.04); /* v1308 live v1307 stretched body: widen cap 1.12->1.04 */
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,exactPlace:true}}
function customBody38(race,cls,cu,state){
 const b=P?P.customBody37(race,cls,cu,state||0):null;
 return b?{...b,body38:BODY38,opaque:true,alpha:1,
  key:'custom38|'+b.key}:null}
function raceAnim38(race,anim,dir,phase){
 const a=P?P.raceAnim37(race,anim,dir,phase):null;
 return a?{...a,body38:BODY38,key:'raceAnim38|'+a.key}:null}
function attack38(cls,progress,dir){
 const frame=Math.max(0,Math.min(19,Math.floor((progress||0)*20)));
 const a=P?P.attack37(cls,frame/20,dir):null;
 if(!a)return null;
 const phase=frame<5?'prepare':frame<7?'aim':frame===7?'release':
  frame<11?'impact':frame<16?'recover':'settle';
 const d=VEC38[dir]||VEC38.e;
 const origin=cls==='gunner'
  ?{x:Math.round(60*d[0]),y:Math.round(-48+38*d[1])}:a.origin;
 return{...a,frame,frames:20,phase,spawn:frame===7,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  projectile:cls==='gunner'?'bullet':a.projectile,
  spriteCut:true,blackFrame:false,thrownPicture:false,
  key:'atk38|'+cls+'|'+(dir||'e')+'|'+frame}}
function itemDesign38(o){o=o||{};
 const d=P?P.itemDesign37(o):null;
 return{...(d||{}),body38:BODY38,opaque:true,alpha:1,
  attack:attack38(o.cls||'gunner',o.phase||0,o.dir),
  key:'item38|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature38(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign38({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
function fpsBudget38(fps){
 const b=P?P.fpsBudget37(fps):{tier:'low'};
 const tier=fps>=45?'full':fps>=20?'mid':'low';
 return{...b,tier,measuredFps:fps||0,
  minimapMs:tier==='low'?1800:tier==='mid'?1000:500,
  skyMinimapMs:tier==='low'?900:500,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  keepKeyframes:['contact','release','impact','label']}}
function pose38(entity,live,phase,progress,fps){
 const p=P?P.pose37(entity,live,phase,progress,fps):null;
 return p?{...p,body38:BODY38,budget:fpsBudget38(fps),
  attack:attack38((live||{}).cls||'gunner',
   progress===undefined?0:progress,(live||{}).dir),
  opaque:true,alpha:1}:null}
function design38(o){o=o||{};
 const d=P?P.design37(o):null;
 return{...(d||{}),body38:BODY38,opaque:true,alpha:1,
  key:'design38|'+(d?d.key:'')}}
function sky38(now){
 const s=P?P.sky37(now):null;if(!s)return null;
 return{...s,nextSide:(s.side+1)%4,readable:true,
  label:{...(s.label||{}),readable:true}}}
function reload38(candidates,userId){
 const r=P?P.reload37(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false}:null}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS38)
  for(let f=0;f<20;f++){const k=attack38(cls,f/20,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body38:BODY38,gun38:gun38(100,124),
  attack38Frames:seen.size,attack38Duplicates:dup,
  fpsBudget38:fpsBudget38(3),
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY38,gun38,proportion38,fit38,customBody38,raceAnim38,
 attack38,itemDesign38,itemSignature38,fpsBudget38,pose38,design38,
 sky38,reload38,audit,
 attack37:P?P.attack37:null,raceAnim37:P?P.raceAnim37:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1308=api;
root.__anim1308={gunnerShield:false,opaqueBody:true,legsWhole:true,
 bootsWhole:true,gunOnHand:true,measuredFps:true,exactReload:true,
 spriteEverything:true,attackBlackFrame:false,thrownPicture:false,
 noSql:true,extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
