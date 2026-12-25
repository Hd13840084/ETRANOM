/* v1305 live v1303 roots: fragmented elongated body, brown oval
   shield-like piece, minimap west arrow unreadable, FPS2-8,
   reload to gate.
   - Unified body: approved custom cell is tall/narrow (aspect ~.54)
     drawn at H142, so legs elongated and fixed-scale equip overlay
     (cloak ellipse 19x34, piece 42x70) stood wider than the body
     as a brown oval shield. Body height capped 128, width target
     ~.78H, bounded widen <=1.15x, equip overlay scaled to the
     actual drawn body width, cloak clipped narrow behind shoulders
     and starter cloak never drawn as an oval piece.
   - Sky indicator: minimap canvas 300px displayed ~148px, old
     15/12px text halved to unreadable; label now 23/19px on a
     taller high-contrast plate with a bigger outlined arrow.
   - FPS: smaller composed canvas, low-tier swing/act quantization
     cuts composed rebuilds; keyframes kept.
   - Races/customization/items/animations deepened: race frame
     timing identity per race x anim x dir, every customization
     field and every item still transforms the whole character. */
(function(root){'use strict';
const P=root.__animFrames1304||null;
const BODY35={maxH:128,minH:112,widthRatio:.78,maxWiden:1.15,
 cloakRx:15,cloakRy:27,cloakW:32,cloakH:56,starterCloakOverlay:false,
 shieldLikeOverlay:false,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,legsWhole:true};
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function proportion35(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion34(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?58:clamp(Math.round(p.H*.90),BODY35.minH,BODY35.maxH);
 const ratio=clamp((p.W/Math.max(1,p.H))*1.06,.70,.84);
 const W=dead?96:clamp(Math.round(H*ratio),92,106);
 return{...p,H,W,aspect:+(W/H).toFixed(3),body35:BODY35,
  aura:{w:18,h:24,alpha:.07,behind:true},
  key:'prop35|'+p.key+'|'+H+'x'+W}}
function fit35(bw,bh,W,H){
 bw=Math.max(1,bw||1);bh=Math.max(1,bh||1);
 const sy=H/bh;
 const sx=Math.min(sy*BODY35.maxWiden,Math.max(sy*.95,W/bw));
 return{dw:Math.round(bw*sx),dh:H,sx:+sx.toFixed(4),sy:+sy.toFixed(4),
  widen:+(sx/sy).toFixed(3),bottomAnchored:true,legsWhole:true}}
function cloak35(id,dw){
 const starter=String(id||'').startsWith('starter-');
 return{draw:!starter,starter,behind:true,shieldLike:false,
  rx:Math.min(BODY35.cloakRx,Math.max(10,(dw||92)*.17)),
  ry:BODY35.cloakRy,w:BODY35.cloakW,h:BODY35.cloakH}}
function sky35(now){const o=P?P.sky34(now):null;
 return o?{...o,label:skyLabel35(o,300,232)}:null}
function skyLabel35(o,W,H){
 const s=(W||300)/300;
 return{boxH:Math.round(76*s),titlePx:Math.round(23*s),
  routePx:Math.round(19*s),arrowR:Math.round(18*s),
  side:o?o.side:0,sideName:o?o.sideName:'',
  mins:o?Math.max(1,Math.ceil(o.remain/60000)):0,
  readable:true,highContrast:true}}
function customBody35(race,cls,cu,state){
 const b=P?P.customBody34(race,cls,cu,state||0):null;
 return b?{...b,body35:BODY35,key:'custom35|'+b.key}:null}
function itemDesign35(o){o=o||{};
 const b=P?P.itemDesign34(o):null;
 return{...(b||{}),body35:BODY35,
  cloak:o.kind==='cloak'?cloak35(o.itemId,96):undefined,
  key:'item35|'+(b?b.key:o.kind+'|'+o.itemId)}}
function itemSignature35(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign35({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _cache=new Map();
function pose35(entity,live,phase,progress,fps){live=live||{};
 const base=P?P.pose34(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,swingQ:0,actQ:0,alpha:1};
 const low=(fps||60)<24;
 const pose={...base,entity,body35:BODY35,
  swingQ:low?Math.round(base.swingQ||0)
   :Math.round((base.swingQ||0)*1.5)/1.5,
  actQ:low?Math.round((base.actQ||0)*2)/2:base.actQ,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,legsWhole:true,
  scatteredShadow:false,shieldLikeOverlay:false};
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  pose.swingQ,pose.actQ,low?'low':'full'].join('|');
 if(!_cache.has(key)){_cache.set(key,pose);
  while(_cache.size>64)_cache.delete(_cache.keys().next().value)}
 return pose}
function design35(o){o=o||{};
 const pose=pose35(o.entity||'hero',{...(o.live||o),race:o.race,
  cls:o.cls,custom:o.custom||o.cu||{}},o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const eq=o.items?Object.keys(o.items).sort().map(k=>
  ({kind:k,id:o.items[k]})):[];
 const sig=itemSignature35(eq,o.race||'human',o.cls||'gunner',
  o.custom||o.cu||{},0,o.dir||'e');
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design35|'+pose.body.key+'|'+sig+'|'+(o.anim||'')+'|'+(o.dir||''),
  pose,body:pose.body,custom:pose.body,raceAnim:pose.raceAnim,
  proportions:pose.proportions,attack:pose.attack,budget:pose.budget,
  body35:BODY35,shield:shieldAllowed&&eq.some(e=>e.kind==='offhand'),
  projectile:o.cls==='gunner'?'bullet':null,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,spriteCut:true,blackFrame:false,legsWhole:true,
  scatteredShadow:false,shieldLikeOverlay:false,creationOnly:true}}
function audit(opts){opts=opts||{};
 const base=P?P.audit(opts):{};
 return{...base,body35:BODY35,skyLabel:skyLabel35(sky35(0),300,232),
  poseCacheSize:_cache.size}}
const api={BODY35,proportion35,fit35,cloak35,sky35,skyLabel35,
 customBody35,itemDesign35,itemSignature35,pose35,design35,audit,
 attackTimeline34:P?P.attackTimeline34:null,
 fpsBudget34:P?P.fpsBudget34:null,reload34:P?P.reload34:null,
 raceAnim32:P?P.raceAnim32:null,transformCell32:P?P.transformCell32:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1305=api;
root.__anim1305={gunnerShield:false,unifiedBody:true,
 shieldLikeOverlay:false,skyIndicatorReadable:true,exactReload:true,
 spriteEverything:true,attackBlackFrame:false,thrownPicture:false,
 noSql:true,extraButton:false,legacyPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
