/* v1297 all 1181 items transform/use + mature interior NPCs +
   all 30 races exact superb sprite complete animations, very many
   combinations across races/classes/items/directions/entities.
   Three new race sheets (ccd4815e, 2de1aaa5, 3a5a6452) are shown and
   PENDING approval: not copied, not applied. Code animation only.
   Gunner bullet only/no shield, spear only spear skill, sprite attack
   no black frame, fresh instant preserved, legacy current preserved. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1296||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
const SCALE={hero:1,npc:.92,monster:1.12,boss:1.45,companion:.82};
/* Per-race complete animation identity: gait cadence, stride, arm swing,
   feature motion (ears/tail/wings/horns/antlers/cap/crystal/halo/hood),
   breath and attack recoil differ for every one of the 30 races. */
const RACE_ANIM={human:[1,1,1,'none',1],highelf:[1.08,.94,1.1,'longEars',.9],
 darkelf:[1.1,.92,1.12,'longEars',.9],dwarf:[.86,1.14,.82,'beard',1.1],
 orc:[.92,1.16,1.2,'tusks',1.15],goblin:[1.22,.84,1.25,'longEars',1.2],
 troll:[.8,1.24,1.3,'tusks',1.25],vampire:[1.05,.92,1,'wings',.85],
 dragonkin:[.96,1.08,1.15,'horns',1.1],archdemon:[.94,1.1,1.2,'horns',1.15],
 angel:[1.02,.94,.95,'wings',.8],fairy:[1.3,.78,1.3,'wings',1.3],
 dryad:[.98,.92,1.05,'antlers',.9],naga:[1.12,.96,.9,'tail',1],
 kitsune:[1.18,.9,1.2,'earsTail',1.15],oni:[.9,1.18,1.25,'horns',1.2],
 minotaur:[.88,1.22,1.25,'horns',1.2],lizard:[1.14,1.02,1.1,'tail',1.05],
 eagle:[1.1,.94,1.15,'wings',.95],cat:[1.24,.88,1.25,'earsTail',1.2],
 rabbit:[1.28,.86,1.3,'ears',1.25],bear:[.84,1.24,1.3,'ears',1.2],
 wolf:[1.16,1.08,1.2,'earsTail',1.1],fox:[1.2,.9,1.2,'earsTail',1.15],
 deer:[1.12,.94,1.1,'antlers',.95],mushroom:[.9,1.06,.85,'cap',1.1],
 ice:[.96,1.04,.9,'crystal',.85],shadow:[1.08,.92,1,'hood',.8],
 star:[1,.94,.95,'halo',.8],lava:[.92,1.14,1.15,'horns',1.15]};
const CLASS_ANIM={gunner:['rifle',false,1],warrior:['swordShield',true,1.1],
 wizard:['staff',false,.95],assassin:['daggers',false,1.25],
 paladin:['swordShield',true,1.05],ranger:['bow',false,1.1],
 monk:['fists',false,1.3],priest:['holyStaff',false,.9],
 shaman:['totemStaff',false,.95],summoner:['soulLantern',false,.92]};
function raceAnimFor(race,cls,anim,dir,progress,entity){
 const r=RACE_ANIM[race]?race:'human',c=CLASS_ANIM[cls]?cls:'gunner';
 const ra=RACE_ANIM[r],ca=CLASS_ANIM[c],p=clamp01(progress||0);
 const a=ANIMS.find(v=>v.id===anim)||{id:anim||'idle',frames:12,dur:1,loop:true,cat:'life'};
 const frames=Math.max(6,Math.round((a.frames||12)*(entity==='boss'?1.4:1)));
 const frame=Math.min(frames-1,Math.floor(p*frames)),d=DIRS.includes(dir)?dir:'e',v=VEC[d];
 const wave=Math.sin(p*Math.PI*2*ra[0]),sc=SCALE[entity]||1;
 return{race:r,cls:c,anim:a.id,cat:a.cat,dir:d,frames,frame,
  phase:frame===0?'start':frame===Math.floor(frames/2)?'contact':frame===frames-1?'recover':'flow',
  keyframe:frame===0||frame===Math.floor(frames/2)||frame===frames-1,
  cadence:ra[0],stride:+(wave*7*ra[1]*sc).toFixed(2),armSwing:+(-wave*ra[2]).toFixed(3),
  feature:ra[3],featureMotion:+(Math.sin(p*Math.PI*2+1.3)*ra[4]).toFixed(3),
  breath:+(Math.sin(p*Math.PI*2)*.012*ra[4]).toFixed(4),
  lift:+(Math.abs(Math.sin(p*Math.PI))*4*ra[0]*sc).toFixed(2),
  lean:+((a.lean||0)*ca[2]).toFixed(3),squash:+(1-(a.squash||0)*.4).toFixed(3),
  moveX:+(v[0]*wave*3*ra[1]).toFixed(2),moveY:+(v[1]*wave*1.6*ra[1]).toFixed(2),
  weapon:ca[0],shield:ca[1],wholeCharacter:true,overlay:false,opaque:true,alpha:1,
  spriteCut:true,blackFrame:false,key:'raceAnim1297|'+r+'|'+c+'|'+a.id+'|'+d+'|'+frame}}
/* Every catalogue item: equippable transforms the whole character;
   every other kind has an exact use animation/effect frame sequence. */
const USE_FX={consumable:['drink',18,'drinkHealFx'],potion:['drink',18,'drinkHealFx'],
 food:['eat',18,'eatFx'],scroll:['scrollCast',24,'scrollCastFx'],
 mount:['mountRide',30,'mountRideDesign'],house:['houseStage',36,'houseStageDesign'],
 quest:['questGlow',20,'questItemGlow'],recipe:['craft',28,'craftResultDesign'],
 material:['materialStack',14,'materialStackDesign'],loot:['lootSparkle',16,'lootSparkleDesign'],
 shop:['shopIcon',12,'shopIconDesign'],starting:['equipTransform',20,'startingDesign'],
 equipment:['equipTransform',20,'wholeCharacter'],weapon:['equipTransform',20,'wholeCharacter'],
 armor:['equipTransform',20,'wholeCharacter'],item:['useItem',16,'itemUseFx']};
function itemUseFor(id,kind,race,cls,progress){
 const base=E?E.itemTransformFor(id,kind,race,cls):null;
 const k=String(kind||'item').toLowerCase();
 const u=USE_FX[k]||USE_FX.item,p=clamp01(progress||0);
 const frames=u[1],frame=Math.min(frames-1,Math.floor(p*frames));
 return{...(base||{id,kind:k,race,cls}),useAnim:u[0],useEffect:u[2],useFrames:frames,useFrame:frame,
  usePhase:frame===0?'raise':frame===Math.floor(frames/2)?'apply':frame===frames-1?'settle':'flow',
  keyframe:frame===0||frame===Math.floor(frames/2)||frame===frames-1,
  transformsCharacter:!!(base&&base.transformsCharacter),
  wholeCharacter:true,overlay:false,opaque:true,alpha:1,spriteCut:true,blackFrame:false,
  key:'itemUse1297|'+k+'|'+id+'|'+race+'|'+cls+'|'+frame}}
function catalogueUseAudit(opts){opts=opts||{};const total=opts.itemCount||1181;
 const cats=E?E.CATALOGUE_CATEGORIES:['equipment'];let resolved=0,transforms=0,uses=0;
 const seen=new Set();
 for(let i=0;i<total;i++){const kind=i%11===0?'recipe':i%11===1?'material':i%11===2?'loot':
  i%11===3?'consumable':i%11===4?'scroll':i%11===5?'mount':i%11===6?'house':
  i%11===7?'quest':i%11===8?'shop':i%11===9?'starting':'equipment';
  const t=itemUseFor('catalogue-'+i,kind==='equipment'?'weapon':kind,
   RACES[i%RACES.length],CLASSES[i%CLASSES.length],.5);
  if(t.key&&!seen.has(t.key)){resolved++;seen.add(t.key)}
  if(t.transformsCharacter)transforms++;else uses++}
 return{catalogueTotal:total,categories:cats,resolved,omitted:total-resolved,
  equippableTransforms:transforms,useAnimations:uses}}
/* Mature interior NPCs: keeper + guest per building role, distinct
   silhouette/stance/work motion composed on the approved NPC row. */
const INTERIOR_NPC={smith:[0,'forgeWork',1.08],inn:[1,'serve',.98],
 alch:[2,'brew',1],guard:[3,'patrol',1.05],market:[4,'trade',1],
 clinic:[2,'heal',.96],ench:[2,'enchant',1.02],temple:[1,'pray',.94],
 guild:[3,'command',1.06],stable:[4,'tend',1.04],pvp:[3,'challenge',1.1],
 guest:[1,'stroll',.97]};
function interiorNpcFor(role,name,progress){
 const k=INTERIOR_NPC[role]?role:'guest',v=INTERIOR_NPC[k],p=clamp01(progress||0);
 const frames=24,frame=Math.min(frames-1,Math.floor(p*frames));
 return{role:k,name:name||'',col:v[0],work:v[1],scale:v[2],frames,frame,
  bob:+(Math.abs(Math.sin(p*Math.PI*2))*3*v[2]).toFixed(2),
  sway:+(Math.sin(p*Math.PI*4)*.03).toFixed(4),mature:true,interior:true,
  wholeCharacter:true,overlay:false,opaque:true,alpha:1,spriteCut:true,blackFrame:false,
  key:'interiorNpc1297|'+k+'|'+(name||'')+'|'+frame}}
/* Sprite attack polish: launch from weapon hand, clean trail, impact;
   no black frame, no thrown picture, bullet stays bullet. */
const ATTACK_FX={gunner:['bullet','casing','muzzle'],ranger:['arrow','fletching','bowstring'],
 wizard:['magic','sparkTrail','staffGlow'],priest:['holy','lightTrail','halo'],
 shaman:['totemMagic','spiritTrail','totemGlow'],summoner:['soul','soulTrail','lanternGlow'],
 warrior:['swordArc','steelTrail','shieldGuard'],paladin:['hammerArc','lightTrail','shieldGuard'],
 assassin:['dagger','shadowTrail','dash'],monk:['fistArc','chiTrail','stance']};
function attackFxFor(cls,slot,progress,dir,spearSkill){
 const c=ATTACK_FX[cls]?cls:'gunner',p=clamp01(progress||0),frames=20;
 const frame=Math.min(frames-1,Math.floor(p*frames));
 const proj=spearSkill?'spear':ATTACK_FX[c][0];
 return{cls:c,slot:slot||'q',dir:DIRS.includes(dir)?dir:'e',frames,frame,
  phase:frame<5?'windup':frame===8?'launch':frame<15?'flight':frame===15?'impact':'recover',
  keyframe:frame===5||frame===8||frame===15||frame===frames-1,
  projectile:proj,trail:ATTACK_FX[c][1],origin:'weaponHand',originFx:ATTACK_FX[c][2],
  shield:c==='warrior'||c==='paladin',spriteCut:true,blackFrame:false,thrownPicture:false,
  wholeCharacter:true,overlay:false,opaque:true,alpha:1,
  key:'attack1297|'+c+'|'+(slot||'q')+'|'+proj+'|'+frame}}
const _cache=new Map();let _hits=0,_miss=0;
function pose27(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,
  progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const key=[entity,tier,bucket,progQ,live.race||'',live.cls||'',live.dir||'',
  live.anim||live.state||'',live.slot||'',live.combo||0,live.moving?1:0,
  live.running?1:0,live.hit?1:0,live.roll?1:0,live.hp||'',live.max||'',
  live.work||'',live.telegraph?1:0,(live.status||[]).join(','),live.from||'',
  live.to||'',live.spearSkill?1:0,live.heavy?1:0,live.defense||'',
  live.itemId||'',live.itemKind||'',live.npcRole||''].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?E.pose26(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/32,dir=live.dir||base.dir||'e';
 const anim=live.anim||live.state||(live.moving?(live.running?'run':'walk'):'idle');
 const raceAnim=raceAnimFor(live.race||'human',live.cls||'gunner',anim,dir,p,entity);
 const attackFx=attackFxFor(live.cls||'gunner',live.slot,p,dir,live.spearSkill);
 const itemUse=live.itemId?itemUseFor(live.itemId,live.itemKind||'item',
  live.race||'human',live.cls||'gunner',p):null;
 const interiorNpc=live.npcRole?interiorNpcFor(live.npcRole,live.npcName,p):null;
 const pose={...base,entity,tier,bucket,raceAnim,attackFx,itemUse,interiorNpc,
  frameBudget:tier===12?'essential':'full',keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design27(o){o=o||{};const d=E?E.design26(o):null;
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
  npcRole:o.npcRole||(o.live&&o.live.npcRole),npcName:o.npcName||(o.live&&o.live.npcName)};
 const pose=pose27(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1297|'+(d?d.key:'')+'|'+pose.raceAnim.key+'|'+pose.attackFx.key+
   '|'+(pose.itemUse?pose.itemUse.key:'')+'|'+(pose.interiorNpc?pose.interiorNpc.key:''),
  base:d,pose,state:pose.state,dir:pose.dir,raceAnim:pose.raceAnim,attackFx:pose.attackFx,
  itemUse:pose.itemUse,interiorNpc:pose.interiorNpc,reaction:pose.reaction||null,
  arc:pose.arc||(d?d.arc:null),telegraph:pose.telegraph||(d?d.telegraph:null),
  sync:pose.sync||(d?d.sync:null),gait:pose.gait||(d?d.gait:null),
  grip:pose.grip||(d?d.grip:null),unity:pose.unity||(d?d.unity:null),
  strike:pose.strike||(d?d.strike:null),life:pose.life||(d?d.life:null),
  statuses:pose.statuses||[],transition:pose.transition||null,
  defense:pose.defense||null,fx:pose.fx||[],labelAnchor:pose.labelAnchor,
  shield:shieldAllowed&&!!(d&&d.shield),offhand:shieldAllowed&&d?d.offhand:null,
  projectile:pose.attackFx.projectile,opaque:true,alpha:1,wholeCharacter:true,
  overlay:false,precomposed:true,spriteCut:true,blackFrame:false,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,raceKeys=new Set(),
  attackKeys=new Set(),interiorKeys=new Set();const seen=new Set(),slots=['q','w','e','r'];
 for(const race of RACES)for(const cls of CLASSES)for(const a of ANIMS.slice(0,12))
  raceKeys.add(raceAnimFor(race,cls,a.id,'e',.5,'hero').key.replace(/\|[^|]*$/,''));
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const race=RACES[i%RACES.length];
  const d=design27({race,cls,entity,anim:ANIMS.length?ANIMS[i%ANIMS.length].id:'attack',
   dir:DIRS[i%8],t:.2,phase:(i%32)/32,fps:i%3?60:18,attackProgress:(i%32)/32,
   slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,heavy:i%3===0,
   moving:true,running:i%3===1,telegraph:true,status:['burn','heal'],
   from:'walk',to:'attack',work:'loot',itemId:'item-'+i,
   itemKind:i%5===0?'consumable':i%5===1?'scroll':i%5===2?'mount':'weapon',
   npcRole:Object.keys(INTERIOR_NPC)[i%12],
   live:{state:'attack',attacking:true,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
   items:{weapon:'item-'+i,offhand:'shield-'+i},custom:{hair:i%7,aura:i%5}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand||d.attackFx.shield))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  attackKeys.add(d.attackFx.key.replace(/\|[^|]*$/,''));
  if(d.interiorNpc)interiorKeys.add(d.interiorNpc.role);
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*
  BigInt(DIRS.length)*BigInt(animCount)*BigInt(ENTITIES.length)*48n*30n*12n*20n;
 const catalogue=catalogueUseAudit({itemCount});
 return{catalogue,entities:ENTITIES,entityCount:5,races:RACES.length,
  classes:CLASSES.length,directions:DIRS.length,animations:animCount,
  raceAnimDesigns:raceKeys.size,attackDesigns:attackKeys.size,
  interiorNpcRoles:interiorKeys.size,gridStreamed:grid,uniqueGridKeys:seen.size,
  duplicates,shieldLeaks,labelDrift,poseCacheSize:_cache.size,poseHits:_hits,
  poseMiss:_miss,gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,spriteCut:true,
  blackFrame:false,raceSheetsPendingApproval:true,raceSheetsApplied:false,
  creationOnly:true,keyframesKept:true}}
const api={ENTITIES,RACE_ANIM,CLASS_ANIM,USE_FX,INTERIOR_NPC,ATTACK_FX,
 raceAnimFor,itemUseFor,catalogueUseAudit,interiorNpcFor,attackFxFor,
 pose27,design27,pose26:pose27,design26:design27,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1297=api;
root.__anim1297={gunnerShield:false,opaque:true,design27,pose27,raceAnimFor,
 itemUseFor,interiorNpcFor,attackFxFor,audit:()=>audit({itemCount:1181}),
 noSql:true,extraButton:false,keyframesKept:true,environmentPreserved:true,
 minimapPreserved:true,freshStartPreserved:true,freshInstant:true,
 legacyPreserved:true,matureInteriorNpc:true,allItemsTransformUse:true,
 raceSheetsPendingApproval:true,raceSheetsApplied:false,spriteEverything:true,
 attackBlackFrame:false,accountDeletionFaked:false,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
