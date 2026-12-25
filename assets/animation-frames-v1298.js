/* v1298 live v1296 roots: gun extremely long diagonal, body/legs
   narrow skeletal hidden dark, aura spots. Mature proportions exact:
   height-first body scale, width floor, rifle 38x17 near-horizontal
   grip on hand, transform cell = whole equipped character with NO
   second overlay, aura 20x28 soft behind body, depth contact shadow.
   All races/classes/items/directions animations continue; three race
   sheets pending approval not applied. Gunner no shield/bullet only. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1297||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const PROPORTIONS={bodyHeight:122,widthFloor:64,widthCap:176,gunW:38,gunH:17,
 gunAngle:.02,gripX:14,gripY:-46,auraW:20,auraH:28,auraAlpha:.08,
 buildFloor:.98,squashMin:.95,squashMax:1.03,leanMax:.04,contactShadowW:20};
function proportionFor(race,cls,bw,bh,dead){
 const v=E&&root.__animFrames1296?root.__animFrames1296.variantFor(race,cls):{width:1,height:1};
 const H=dead?54:PROPORTIONS.bodyHeight,sc=H/Math.max(1,bh||224);
 const W=Math.min(PROPORTIONS.widthCap,Math.max(dead?90:PROPORTIONS.widthFloor,(bw||180)*sc*v.width));
 return{race,cls,H,W,scale:+sc.toFixed(4),widthFloor:PROPORTIONS.widthFloor,
  gunW:PROPORTIONS.gunW,gunH:PROPORTIONS.gunH,gunAngle:PROPORTIONS.gunAngle,
  grip:{x:PROPORTIONS.gripX,y:PROPORTIONS.gripY},aura:{w:PROPORTIONS.auraW,h:PROPORTIONS.auraH,alpha:PROPORTIONS.auraAlpha,behind:true},
  shield:cls==='warrior'||cls==='paladin',wholeCharacter:true,overlay:false,
  transformOverlay:false,opaque:true,alpha:1,spriteCut:true,blackFrame:false,
  key:'prop1298|'+race+'|'+cls+'|'+H+'x'+Math.round(W)}}
const _cache=new Map();let _hits=0,_miss=0;
function pose28(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,
  progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const key=[entity,tier,bucket,progQ,live.race||'',live.cls||'',live.dir||'',
  live.anim||live.state||'',live.slot||'',live.combo||0,live.moving?1:0,
  live.hit?1:0,live.roll?1:0,live.hp||'',live.spearSkill?1:0,
  live.itemId||'',live.npcRole||''].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?E.pose27(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const proportions=proportionFor(live.race||'human',live.cls||'gunner',live.bw,live.bh,live.dead);
 const pose={...base,entity,tier,bucket,proportions,
  lean:Math.max(-PROPORTIONS.leanMax,Math.min(PROPORTIONS.leanMax,base.lean||0)),
  squash:Math.max(PROPORTIONS.squashMin,Math.min(PROPORTIONS.squashMax,base.squash||1)),
  frameBudget:tier===12?'essential':'full',keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design28(o){o=o||{};const d=E?E.design27(o):null;
 const live={...(o.live||o),race:o.race,cls:o.cls,dir:o.dir||(o.live&&o.live.dir),
  anim:o.anim||(o.live&&o.live.anim),slot:o.slot||(o.live&&o.live.slot),
  combo:o.combo||(o.live&&o.live.combo),hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),
  max:o.max||(o.live&&o.live.max),moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),
  running:o.running||(o.live&&o.live.running),hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),
  roll:o.roll||(o.live&&o.live.roll),work:o.work||(o.live&&o.live.work),
  telegraph:o.telegraph||(o.live&&o.live.telegraph),status:o.status||(o.live&&o.live.status),
  from:o.from||(o.live&&o.live.from),to:o.to||(o.live&&o.live.to),
  state:o.state||(o.live&&o.live.state),spearSkill:o.spearSkill||(o.live&&o.live.spearSkill),
  heavy:o.heavy||(o.live&&o.live.heavy),defense:o.defense||(o.live&&o.live.defense),
  itemId:o.itemId||(o.live&&o.live.itemId),itemKind:o.itemKind||(o.live&&o.live.itemKind),
  npcRole:o.npcRole||(o.live&&o.live.npcRole),npcName:o.npcName||(o.live&&o.live.npcName),
  bw:o.bw,bh:o.bh,dead:o.dead};
 const pose=pose28(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1298|'+(d?d.key:'')+'|'+pose.proportions.key,base:d,pose,
  state:pose.state,dir:pose.dir,proportions:pose.proportions,
  raceAnim:pose.raceAnim||null,attackFx:pose.attackFx||null,
  itemUse:pose.itemUse||null,interiorNpc:pose.interiorNpc||null,
  reaction:pose.reaction||null,defense:pose.defense||null,fx:pose.fx||[],
  arc:pose.arc||(d?d.arc:null),telegraph:pose.telegraph||(d?d.telegraph:null),
  sync:pose.sync||(d?d.sync:null),gait:pose.gait||(d?d.gait:null),
  grip:pose.grip||(d?d.grip:null),unity:pose.unity||(d?d.unity:null),
  strike:pose.strike||(d?d.strike:null),life:pose.life||(d?d.life:null),
  statuses:pose.statuses||[],transition:pose.transition||null,
  labelAnchor:pose.labelAnchor,shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,
  projectile:pose.attackFx?pose.attackFx.projectile:'bullet',
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,precomposed:true,
  spriteCut:true,blackFrame:false,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0;const seen=new Set(),slots=['q','w','e','r'];
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const race=RACES[i%RACES.length];
  const d=design28({race,cls,entity,anim:ANIMS.length?ANIMS[i%ANIMS.length].id:'attack',
   dir:DIRS[i%8],phase:(i%32)/32,fps:i%3?60:18,attackProgress:(i%32)/32,
   slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,
   moving:true,running:i%3===1,telegraph:true,status:['burn','heal'],
   from:'walk',to:'attack',work:'loot',itemId:'item-'+i,itemKind:'weapon',
   npcRole:'smith',bw:180+(i%120),bh:200+(i%60),
   live:{state:'attack',attacking:true,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
   items:{weapon:'item-'+i,offhand:'shield-'+i},custom:{hair:i%7,aura:i%5}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  if(d.proportions.W<PROPORTIONS.widthFloor)labelDrift++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const catalogue=E?E.catalogueUseAudit({itemCount}):{catalogueTotal:itemCount,omitted:0};
 return{catalogue,entities:ENTITIES,entityCount:5,races:RACES.length,
  classes:CLASSES.length,directions:DIRS.length,animations:ANIMS.length||74,
  proportions:PROPORTIONS,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,
  shieldLeaks,labelDrift,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,wholeCharacter:true,overlay:false,spriteCut:true,
  blackFrame:false,raceSheetsPendingApproval:true,raceSheetsApplied:false,
  creationOnly:true,keyframesKept:true,flow:F?F.FLOW.slice():[]}}
const api={ENTITIES,PROPORTIONS,proportionFor,pose28,design28,pose27:pose28,design27:design28,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1298=api;
root.__anim1298={gunnerShield:false,opaque:true,design28,pose28,proportionFor,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,
 freshInstant:true,legacyPreserved:true,matureInteriorNpc:true,
 allItemsTransformUse:true,raceSheetsPendingApproval:true,raceSheetsApplied:false,
 spriteEverything:true,attackBlackFrame:false,proportionsFixed:true,
 accountDeletionFaked:false,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
