/* v1303 live v1301 roots: fragmented/stretched body, scattered legs
   and shadow, diagonal gun, FPS1-4, reload reset to gate.
   - Unified cell: approved-sheet cells are inset-cropped and cleaned
     to the main connected figure; neighbour fragments, next-row
     heads and flat ground shadows are removed, dark legs preserved
     by a tighter background threshold. One whole character cell.
   - Aspect: hero drawn with ONE uniform scale both axes (custom
     height/build already inside proportion), never stretched.
   - Gun: atlas rifle piece is diagonal up-right; rotated +0.52rad
     into a horizontal 34px rifle in hand, muzzle at grip+17.
     Gunner no shield, bullet only.
   - Exact position save: fresh-stamped tiny position key on hide,
     freshest key wins on restore, saved place never solid-searched
     or teleported to a gate/fountain.
   - FPS: coarser swing/act quantization, smaller composed cache. */
(function(root){'use strict';
const P=root.__animFrames1302||null;
const UNIFIED_CELL33={insetX:.03,insetY:.01,cropH:.94,
 bgMax:62,bgSat:14,keepAreaRatio:.12,keepPairRatio:.35,
 removeFlatShadow:true,removeNeighbourFragments:true,
 wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false};
const GUN33={w:34,h:15,angle:0,pieceRotation:.52,pieceBox:{w:42,h:28},
 grip:{x:14,y:-46},muzzle:{x:39,y:-46},shield:false,projectile:'bullet'};
const POSITION33={tinyKey:'etranom-pos1243',freshStampOnHide:true,
 freshestWins:true,solidSearchTeleport:false,exactPlace:true,
 saveThresholdPx:4,saveIntervalMs:400};
function customBody33(race,cls,cu,state){
 const b=P?P.customBody32(race,cls,cu,state||0):null;
 return b?{...b,unifiedCell:UNIFIED_CELL33,
  key:'custom33|'+b.key}:null}
function proportion33(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion32(race,cls,bw,bh,dead,cu):null;
 return p?{...p,uniformScale:true,gun:GUN33,
  key:'prop33|'+p.key}:null}
function itemDesign33(o){o=o||{};
 const b=P?P.itemDesign32(o):null;
 return{...(b||{}),unifiedCell:UNIFIED_CELL33,gun:GUN33,
  attackFx:{...(b?b.attackFx:{}),origin:o.cls==='gunner'?GUN33.muzzle:{x:26,y:-52},
   spriteCut:true,blackFrame:false,thrownPicture:false},
  key:'item33|'+(b?b.key:o.kind+'|'+o.itemId)}}
function itemSignature33(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign33({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _cache=new Map();
function pose33(entity,live,phase,progress,fps){live=live||{};
 const base=P?P.pose32(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,swingQ:0,actQ:0,alpha:1};
 const pose={...base,entity,unifiedCell:UNIFIED_CELL33,gun:GUN33,
  uniformScale:true,aspectLocked:true,
  swingQ:Math.round((base.swingQ||0)*1.5)/1.5,
  actQ:Math.round((base.actQ||0)*3)/3,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,legsWhole:true,scatteredShadow:false};
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  pose.swingQ,pose.actQ].join('|');
 if(!_cache.has(key)){_cache.set(key,pose);
  while(_cache.size>96)_cache.delete(_cache.keys().next().value)}
 return pose}
function design33(o){o=o||{};
 const pose=pose33(o.entity||'hero',{...(o.live||o),race:o.race,
  cls:o.cls,custom:o.custom||o.cu||{}},o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const eq=o.items?Object.keys(o.items).sort().map(k=>
  ({kind:k,id:o.items[k]})):[];
 const sig=itemSignature33(eq,o.race||'human',o.cls||'gunner',
  o.custom||o.cu||{},pose.state29||0,o.dir||'e');
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design33|'+pose.body.key+'|'+sig+'|'+(o.anim||'')+'|'+(o.dir||''),
  pose,body:pose.body,custom:pose.body,raceAnim:pose.raceAnim,
  proportions:pose.proportions,unifiedCell:UNIFIED_CELL33,gun:GUN33,
  shield:shieldAllowed&&eq.some(e=>e.kind==='offhand'),
  projectile:o.cls==='gunner'?'bullet':null,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,spriteCut:true,blackFrame:false,legsWhole:true,
  scatteredShadow:false,creationOnly:true}}
function audit(opts){opts=opts||{};
 const base=P?P.audit(opts):{};
 return{...base,unifiedCell:UNIFIED_CELL33,gun:GUN33,position:POSITION33,
  uniformScale:true,scatteredShadow:false,poseCacheSize:_cache.size}}
const api={UNIFIED_CELL33,GUN33,POSITION33,customBody33,proportion33,
 itemDesign33,itemSignature33,pose33,design33,audit,
 raceAnim32:P?P.raceAnim32:null,transformCell32:P?P.transformCell32:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1303=api;
root.__anim1303={gunnerShield:false,unifiedCell:true,uniformScale:true,
 gunHorizontal:true,exactPositionSave:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
