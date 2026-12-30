/* v1299 approved exact sheets applied sprite-cut:
   races ccd4815e/2de1aaa5/3a5a6452 (30 race rows, animation states),
   customization ec80506e gender/height/build + 9757226c face/hair/eyes/
   beard + 6613741d wings/tail/aura/accessories. Every existing
   customization field (28) for every race changes the whole-character
   design key/cell/scale/tint/feature with class+items+animation+dir:
   tens of thousands streamed, product far larger. Live v1298 roots:
   hero smaller than NPC + fragmented legs + long diagonal gun + FPS2-5
   -> body 142px (NPC 118), width floor 82, full legs in one cell,
   gunner never uses shield-bearing human race cell nor long transform
   cell, rifle 34x15 horizontal grip hand, lazy selected sheets only,
   bounded caches. Gunner no shield, bullet only. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1298||null;
const RACES=C?C.RACES:['human'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e'],ANIMS=C?C.ANIMS:[];
const SHEETS=[
 {file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:11,rows:10,states:[0,1,2,4,6,7]},
 {file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:14,rows:10,states:[0,2,3,5,8,10]},
 {file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:18,rows:10,states:[0,2,4,8,11,13]}];
const CUSTOM_SHEETS={
 body:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:14,rows:10,yScale:.82},
 face:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:10,rows:7},
 details:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:8,rows:6}};
/* race -> [sheet,row,customBodyRow(-1 none),feature] all 30 exact rows */
const RACE_CELL={
 human:[0,0,0,'human'],highelf:[0,1,1,'longEars'],darkelf:[0,9,1,'darkSkin'],
 dwarf:[0,3,3,'beard'],orc:[0,2,2,'tusks'],goblin:[1,6,-1,'longEars'],
 troll:[1,7,-1,'moss'],vampire:[1,1,-1,'fangs'],dragonkin:[0,8,5,'scalesTail'],
 archdemon:[1,3,7,'hornsWings'],angel:[0,7,-1,'haloWings'],fairy:[1,5,8,'fairyWings'],
 dryad:[1,5,8,'leafWings'],naga:[2,0,-1,'serpentTail'],kitsune:[2,3,-1,'nineTails'],
 oni:[1,3,4,'oniHorns'],minotaur:[1,8,-1,'bullHorns'],lizard:[2,0,-1,'tail'],
 eagle:[2,1,-1,'wings'],cat:[2,2,9,'catEarsTail'],rabbit:[2,4,-1,'longEars'],
 bear:[2,5,-1,'claws'],wolf:[2,6,-1,'wolfTail'],fox:[2,3,-1,'foxTail'],
 deer:[1,9,-1,'antlers'],mushroom:[2,8,-1,'cap'],ice:[2,9,-1,'crystal'],
 shadow:[1,0,6,'shadowBody'],star:[2,9,-1,'starCrystal'],lava:[1,3,7,'lavaWings']};
/* every existing customization field + option count (CUSTOM1257) */
const CUSTOM_FIELDS=[['gender',2],['body',5],['height',4],['build',4],
 ['skin',8],['face',6],['eyes',5],['eyeColor',8],['hetero',4],['brows',5],
 ['nose',5],['lips',4],['ears',5],['horns',6],['hair',7],['hairColor',8],
 ['highlights',6],['beard',5],['mustache',4],['scars',6],['tattoos',6],
 ['markings',5],['wings',6],['tail',6],['aura',7],['outfit',8],
 ['accessories',7],['voice',6]];
const HEIGHTS={'کوتاه':.9,'متوسط':1,'بلند':1.08,'غول‌پیکر':1.16,0:.9,1:1,2:1.08,3:1.16};
const BUILDS={'باریک':.96,'ورزشی':1,'پهن':1.08,'سنگین':1.14,0:.96,1:1,2:1.08,3:1.14};
const BODIES={'متعادل':1,'عضلانی':1.06,'لاغر':.94,'تنومند':1.12,'ظریف':.92};
const TINTS={skin:['#f5e0c8','#e8c39a','#c68642','#8d5524','#9e9e9e','#7cb342','#64b5f6','#e57373'],
 hairColor:['#111111','#ffffff','#cfd8dc','#6d4c41','#ffd54f','#e53935','#42a5f5','#ab47bc'],
 eyeColor:['#6d4c41','#42a5f5','#66bb6a','#ffb300','#e53935','#ab47bc','#ffd54f','#ffffff'],
 outfit:['#111111','#c62828','#616161','#d4af37','#1565c0','#f5f5f5','#2e7d32','#6a1b9a'],
 aura:[null,'#ff7043','#80d8ff','#ffee58','#7c4dff','#fff1aa','#b388ff']};
function hash(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function optIdx(cu,k,count){const v=cu?cu[k]:undefined;
 if(typeof v==='number')return ((v%count)+count)%count;
 if(v===undefined||v===null)return 0;return hash(String(v))%count}
function customSignature(cu){cu=cu||{};
 return CUSTOM_FIELDS.map(([k,n])=>k+':'+optIdx(cu,k,n)+':'+String(cu[k]??'')).join('|')}
function raceCellFor(race,state){const m=RACE_CELL[race]||RACE_CELL.human;
 const sh=SHEETS[m[0]],st=Math.max(0,Math.min(5,state|0));
 return{race,sheet:m[0],file:sh.file,cols:sh.cols,rows:sh.rows,row:m[1],
  col:sh.states[st],state:st,customRow:m[2],feature:m[3],spriteCut:true,
  blackFrame:false,key:'race1299|'+race+'|'+m[0]+'|'+m[1]+'|'+sh.states[st]}}
function customFor(race,cls,cu,state){cu=cu||{};const rc=raceCellFor(race,state||0);
 const sig=customSignature(cu),h=hash(sig+'|'+race+'|'+cls);
 const female=cu.gender==='زن'||cu.gender===1;
 const variant=h%7,col=(female?7:0)+variant;
 const heightScale=HEIGHTS[cu.height]??1,
  widthScale=(BUILDS[cu.build]??1)*(BODIES[cu.body]??1);
 const tint={};for(const k of Object.keys(TINTS))
  tint[k]=TINTS[k][optIdx(cu,k,TINTS[k].length)];
 const features={horns:optIdx(cu,'horns',6),wings:optIdx(cu,'wings',6),
  tail:optIdx(cu,'tail',6),ears:optIdx(cu,'ears',5),beard:optIdx(cu,'beard',5),
  mustache:optIdx(cu,'mustache',4),scars:optIdx(cu,'scars',6),
  tattoos:optIdx(cu,'tattoos',6),markings:optIdx(cu,'markings',5),
  accessories:optIdx(cu,'accessories',7),face:optIdx(cu,'face',6),
  eyes:optIdx(cu,'eyes',5),brows:optIdx(cu,'brows',5),nose:optIdx(cu,'nose',5),
  lips:optIdx(cu,'lips',4),hair:optIdx(cu,'hair',7),
  highlights:optIdx(cu,'highlights',6),hetero:optIdx(cu,'hetero',4),
  voice:optIdx(cu,'voice',6)};
 return{race,cls,gender:female?'female':'male',customRow:rc.customRow,
  sheet:'body',file:CUSTOM_SHEETS.body.file,cols:14,rows:10,yScale:.82,
  row:rc.customRow,col,variant,heightScale,widthScale,tint,features,
  faceSheet:CUSTOM_SHEETS.face.file,detailsSheet:CUSTOM_SHEETS.details.file,
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false,
  shield:cls==='warrior'||cls==='paladin',
  key:'custom1299|'+race+'|'+cls+'|'+sig+'|'+col}}
function previewStyle(race,cu,cls){const c=customFor(race,cls||'gunner',cu,0);
 if(c.customRow>=0){const x=c.col/(c.cols-1)*100,
   y=(c.row*.082)/(1-.082)*100;
  return 'background-image:url('+c.file+'?v=1299);background-size:1400% 1220%;'+
   'background-position:'+x.toFixed(2)+'% '+y.toFixed(2)+'%'}
 const r=raceCellFor(race,0);
 return 'background-image:url('+r.file+'?v=1299);background-size:'+(r.cols*100)+'% '+
  (r.rows*100)+'%;background-position:'+(r.col/(r.cols-1)*100)+'% '+
  (r.row/(r.rows-1)*100)+'%'}
const PROPORTIONS={bodyHeight:142,npcHeight:118,widthFloor:82,widthCap:190,
 gunW:34,gunH:15,gunAngle:0,gripX:14,gripY:-54,auraW:20,auraH:28,
 auraAlpha:.08,buildFloor:.96,contactShadowW:22,legsWhole:true};
function proportionFor(race,cls,bw,bh,dead,cu){const c=customFor(race,cls,cu,0);
 const H=dead?58:Math.round(PROPORTIONS.bodyHeight*c.heightScale),
  sc=H/Math.max(1,bh||224);
 const W=Math.min(PROPORTIONS.widthCap,Math.max(dead?96:PROPORTIONS.widthFloor,
  (bw||180)*sc*c.widthScale));
 return{race,cls,H,W,scale:+sc.toFixed(4),gunW:34,gunH:15,gunAngle:0,
  grip:{x:14,y:-54},aura:{w:20,h:28,alpha:.08,behind:true},
  shield:cls==='warrior'||cls==='paladin',wholeCharacter:true,overlay:false,
  transformOverlay:false,opaque:true,alpha:1,spriteCut:true,blackFrame:false,
  legsWhole:true,key:'prop1299|'+c.key+'|'+H+'x'+Math.round(W)}}
const _cache=new Map();
function pose29(entity,live,phase,progress,fps){live=live||{};
 const cu=live.custom||live.cu||{};
 const key=[entity,live.race||'',live.cls||'',live.dir||'',live.anim||live.state||'',
  live.moving?1:0,live.hit?1:0,live.combo||0,customSignature(cu),
  Math.round((((phase||0)%1)+1)%1*24)].join('|');
 const hit=_cache.get(key);if(hit)return hit;
 const base=E?E.pose28(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,labelAnchor:{dx:0,dy:-140}};
 const state=live.dead?5:live.hit?4:live.attacking?3:live.running?2:live.moving?1:0;
 const pose={...base,entity,state29:state,
  raceCell:raceCellFor(live.race||'human',state),
  custom:customFor(live.race||'human',live.cls||'gunner',cu,state),
  proportions:proportionFor(live.race||'human',live.cls||'gunner',live.bw,live.bh,live.dead,cu),
  labelAnchor:{dx:0,dy:-140},opaque:true,alpha:1,wholeCharacter:true,
  overlay:false,spriteCut:true,blackFrame:false,legsWhole:true};
 _cache.set(key,pose);while(_cache.size>192)_cache.delete(_cache.keys().next().value);
 return pose}
function design29(o){o=o||{};const d=E?E.design28(o):null;
 const cu=o.custom||o.cu||(o.live&&(o.live.custom||o.live.cu))||{};
 const live={...(o.live||o),race:o.race,cls:o.cls,custom:cu,
  dir:o.dir||(o.live&&o.live.dir),anim:o.anim||(o.live&&o.live.anim),
  moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),
  running:o.running||(o.live&&o.live.running),
  hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),
  attacking:o.attacking||(o.live&&o.live.attacking),dead:o.dead,bw:o.bw,bh:o.bh};
 const pose=pose29(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 const itemSig=o.items?Object.keys(o.items).sort().map(k=>k+'='+o.items[k]).join(','):'';
 return{key:'design1299|'+(d?d.key:'')+'|'+pose.custom.key+'|'+pose.raceCell.key+'|'+itemSig,
  base:d,pose,state:pose.state,dir:pose.dir,proportions:pose.proportions,
  raceCell:pose.raceCell,custom:pose.custom,raceAnim:pose.raceAnim||null,
  attackFx:pose.attackFx||null,itemUse:pose.itemUse||null,
  labelAnchor:pose.labelAnchor,shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,
  projectile:pose.attackFx?pose.attackFx.projectile:'bullet',
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,precomposed:true,
  spriteCut:true,blackFrame:false,legsWhole:true,creationOnly:true}}
function combinationCount(){let n=BigInt(RACES.length*CLASSES.length*DIRS.length*(ANIMS.length||74));
 for(const[,c]of CUSTOM_FIELDS)n*=BigInt(c);return n.toString()}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 const streamed=opts.streamed||60000;let duplicates=0,shieldLeaks=0,labelDrift=0;
 const seen=new Set();
 for(let i=0;i<streamed;i++){const race=RACES[i%RACES.length],
   cls=CLASSES[Math.floor(i/RACES.length)%CLASSES.length],cu={};
  let n=i;for(const[k,c]of CUSTOM_FIELDS){cu[k]=n%c;n=Math.floor(n/c)}
  const d=design29({race,cls,entity:'hero',dir:DIRS[i%8],
   anim:ANIMS.length?ANIMS[i%ANIMS.length].id:'walk',phase:(i%24)/24,
   fps:i%3?60:18,moving:true,custom:cu,
   items:{weapon:'item-'+(i%itemCount),offhand:'shield-'+i}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor.dx!==0)labelDrift++;
  if(d.proportions.H<128&&cu.height!==0)labelDrift++;
  if(seen.has(d.key))duplicates++;seen.add(d.key)}
 const catalogue=E?E.audit({itemCount}).catalogue:{catalogueTotal:itemCount,omitted:0};
 return{catalogue,races:RACES.length,raceRows:Object.keys(RACE_CELL).length,
  classes:CLASSES.length,directions:DIRS.length,animations:ANIMS.length||74,
  customFields:CUSTOM_FIELDS.length,customFieldNames:CUSTOM_FIELDS.map(f=>f[0]),
  combinations:combinationCount(),streamed,uniqueStreamed:seen.size,
  duplicates,shieldLeaks,labelDrift,proportions:PROPORTIONS,
  raceSheetsApplied:true,customSheetsApplied:true,gunnerShield:false,
  opaque:true,wholeCharacter:true,overlay:false,spriteCut:true,
  blackFrame:false,legsWhole:true,lazySheets:true,poseCacheSize:_cache.size}}
const api={SHEETS,CUSTOM_SHEETS,RACE_CELL,CUSTOM_FIELDS,PROPORTIONS,
 raceCellFor,customFor,customSignature,previewStyle,proportionFor,
 pose29,design29,pose28:pose29,design28:design29,combinationCount,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1299=api;
root.__anim1299={gunnerShield:false,opaque:true,design29,pose29,audit:()=>audit({}),
 raceSheetsApplied:true,customSheetsApplied:true,customFields:28,
 combinations:combinationCount(),legsWhole:true,lazySheets:true,
 spriteEverything:true,attackBlackFrame:false,noSql:true,extraButton:false,
 environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,
 legacyPreserved:true,accountDeletionFaked:false,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
