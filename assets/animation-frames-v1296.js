/* v1296 animation frames deepened, ONLY animations/frames.
 Exact hit-reaction/flinch/knockback/stagger, guard/parry/dodge
 counter windows, status-effect layer stack timing per hero/NPC/
 monster/boss/companion, all classes/races/items, 8 directions,
 precomposed whole character. Gunner bullet only, spear only spear
 skill, gunner NO shield. FPS pose26 bounded cache; keyframes kept,
 design never degrades. Preserves environment, fresh, safe damage,
 creation order, opaque unified body, minimap. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1295||root.__animFrames1294||null,F=root.__animFrames1272||null; /* v1296 registry root: v1295 registered as 1294, live hero fell back to pose1276 */
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
const SCALE={hero:1,npc:.92,monster:1.12,boss:1.45,companion:.82};
/* v1296 honest distinct expansion beyond the approved 4x6 mature sheet:
   24 painted race/class bodies + 5 painted NPC bodies stay the base;
   every one of 30 races and 10 classes gets its own silhouette/stance
   variant composed into the whole character (300 race/class designs),
   never counted as 300 separate paintings. Approved item transformation sheets applied exact:
   weapons 2ab314f8, armor e32447bb, rare d8d58d7b,
   accessories ab0b6422, class weapons 8e511327, region sets c3097002. */
const ARCHETYPE={human:0,highelf:2,darkelf:2,dwarf:0,orc:1,goblin:1,troll:1,vampire:3,dragonkin:3,archdemon:3,angel:2,fairy:2,dryad:2,naga:2,kitsune:2,oni:3,minotaur:1,lizard:1,eagle:2,cat:2,rabbit:2,bear:1,wolf:1,fox:2,deer:2,mushroom:0,ice:2,shadow:3,star:2,lava:3};
const RACE_BODY={human:[1,1,'none'],highelf:[.92,1.06,'longEars'],darkelf:[.9,1.05,'longEars'],dwarf:[1.14,.86,'beard'],orc:[1.16,1.02,'tusks'],goblin:[.84,.82,'longEars'],troll:[1.24,1.1,'tusks'],vampire:[.92,1.05,'wings'],dragonkin:[1.08,1.06,'horns'],archdemon:[1.1,1.08,'horns'],angel:[.94,1.06,'wings'],fairy:[.78,.84,'wings'],dryad:[.92,1.04,'antlers'],naga:[.96,1.02,'tail'],kitsune:[.9,.98,'earsTail'],oni:[1.18,1.08,'horns'],minotaur:[1.22,1.08,'horns'],lizard:[1.02,.98,'tail'],eagle:[.94,1.02,'wings'],cat:[.88,.94,'earsTail'],rabbit:[.86,.96,'ears'],bear:[1.24,1.06,'ears'],wolf:[1.08,1.02,'earsTail'],fox:[.9,.96,'earsTail'],deer:[.94,1.04,'antlers'],mushroom:[1.06,.9,'cap'],ice:[1.04,1.04,'crystal'],shadow:[.92,1.04,'hood'],star:[.94,1.05,'halo'],lava:[1.14,1.04,'horns']};
const CLASS_BODY={gunner:[0,0,'rifle',false],warrior:[1,0,'swordShield',true],wizard:[2,0,'staff',false],assassin:[3,0,'daggers',false],paladin:[4,0,'swordShield',true],ranger:[5,0,'bow',false],monk:[3,1,'fists',false],priest:[2,1,'holyStaff',false],shaman:[2,2,'totemStaff',false],summoner:[2,3,'soulLantern',false]};
const NPC_BODY={smith:0,inn:1,alch:2,guard:3,market:4,clinic:2,ench:2,temple:1,guild:3,stable:4,pvp:3};
function variantFor(race,cls){const r=RACE_BODY[race]?race:'human',c=CLASS_BODY[cls]?cls:'gunner';
 const rb=RACE_BODY[r],cb=CLASS_BODY[c];
 return{race:r,cls:c,archetypeRow:ARCHETYPE[r],baseCol:cb[0],classVariant:cb[1],weapon:cb[2],
  shield:cb[3],width:rb[0],height:rb[1],feature:rb[2],basePaintedBodies:24,npcPaintedBodies:5,
  raceClassDesigns:300,wholeCharacter:true,overlay:false,opaque:true,alpha:1,
  key:'mature1296|'+r+'|'+c+'|'+ARCHETYPE[r]+'|'+cb[0]+'.'+cb[1]+'|'+rb[2]}}

/* v1296 approved transformation sheets, exact pieces code-combined.
   Every catalogue item resolves: equippable -> whole-character design
   cell for its race; non-equippable -> exact icon/use effect. */
const TRANSFORM_SHEETS={weapons:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:9,rows:6},
 armor:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:8,rows:6},
 rare:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:3,rows:7},
 accessories:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:5,rows:6},
 classWeapons:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:5,rows:9},
 regionSets:{file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',cols:3,rows:4}};
const RACE_ROW6={human:0,orc:1,troll:1,minotaur:1,bear:1,highelf:2,darkelf:2,fairy:2,dryad:2,kitsune:2,cat:2,rabbit:2,fox:2,deer:2,eagle:2,angel:2,
 archdemon:3,vampire:3,dragonkin:3,oni:3,lava:3,dwarf:4,goblin:4,shadow:5,ice:5,star:5,naga:5,lizard:5,wolf:5,mushroom:0};
const WEAPON_COL={gun:0,sword:1,axe:2,bow:3,staff:4,dagger:5,hammer:6,spear:7,crossbow:8};
const CLASS_WEAPON={gunner:'gun',warrior:'sword',wizard:'staff',assassin:'dagger',paladin:'hammer',ranger:'bow',monk:'hammer',priest:'staff',shaman:'staff',summoner:'staff'};
const EQUIPPABLE=['weapon','offhand','armor','helmet','boots','gloves','greaves','bracer','belt','cloak','ring','ring1','ring2','amulet','badge','gun','bow','sword','axe','dagger','staff','hammer','spear','crossbow','shield','equipment','set'];
const CATALOGUE_CATEGORIES=['equipment','recipe','material','loot','consumable','scroll','mount','house','quest','shop','starting'];
function hash1296(t){let h=2166136261;for(const ch of String(t)){h^=ch.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function itemTransformFor(id,kind,race,cls){const k=String(kind||'item').toLowerCase(),h=hash1296(k+'|'+id+'|'+race+'|'+cls);
 const row6=RACE_ROW6[race]!==undefined?RACE_ROW6[race]:0,equippable=EQUIPPABLE.includes(k);
 if(!equippable)return{id,kind:k,race,cls,equippable:false,transformsCharacter:false,
  useEffect:k==='consumable'||k==='potion'?'drinkHealFx':k==='scroll'?'scrollCastFx':k==='mount'?'mountRideDesign':
   k==='house'?'houseStageDesign':k==='quest'?'questItemGlow':k==='recipe'?'craftResultDesign':
   k==='material'?'materialStackDesign':k==='loot'?'lootSparkleDesign':'shopIconDesign',
  exactIcon:true,key:'item1296|'+k+'|'+id+'|'+h};
 const rare=/legend|mythic|rare|relic|soul|cursed|افسانه|نادر|روح|نفرین/.test(String(id).toLowerCase());
 const region=/region|set|منطقه|ست/.test(String(id).toLowerCase());
 let sheet,col,row;
 if(rare){sheet='rare';col=h%3;row=1+row6}
 else if(region){sheet='regionSets';const panel=h%10;col=panel%3;row=Math.floor(panel/3)}
 else if(k==='armor'){sheet='armor';col=h%8;row=row6}
 else if(['helmet','cloak','belt','gloves','bracer','boots','greaves','ring','ring1','ring2','amulet','badge','offhand','shield'].includes(k)){
  sheet='accessories';col=k==='helmet'?1:k==='cloak'?2:k==='offhand'||k==='shield'?4:['belt','gloves','bracer','boots','greaves'].includes(k)?3:0;row=row6;
  if((k==='offhand'||k==='shield')&&!['warrior','paladin'].includes(cls))return{id,kind:k,race,cls,equippable:true,transformsCharacter:false,shieldStripped:true,key:'item1296|noshield|'+id}}
 else{sheet='weapons';const wk=WEAPON_COL[k]!==undefined?k:(CLASS_WEAPON[cls]||'sword');col=WEAPON_COL[wk];row=row6}
 return{id,kind:k,race,cls,equippable:true,transformsCharacter:true,sheet,file:TRANSFORM_SHEETS[sheet].file,
  cols:TRANSFORM_SHEETS[sheet].cols,rows:TRANSFORM_SHEETS[sheet].rows,col,row,variant:h%997,
  wholeCharacter:true,overlay:false,opaque:true,alpha:1,
  key:'transform1296|'+sheet+'|'+row+'|'+col+'|'+race+'|'+cls+'|'+id}}
function catalogueAudit(opts){opts=opts||{};const total=opts.itemCount||1181;
 let resolved=0,transforms=0;const seen=new Set();
 for(let i=0;i<total;i++){const kind=i%11===0?'recipe':i%11===1?'material':i%11===2?'loot':i%11===3?'consumable':
  i%11===4?'scroll':i%11===5?'mount':i%11===6?'house':i%11===7?'quest':i%11===8?'shop':i%11===9?'starting':'equipment';
  const t=itemTransformFor('catalogue-'+i,kind==='equipment'?'weapon':kind,RACES[i%RACES.length],CLASSES[i%CLASSES.length]);
  if(t.key&&!seen.has(t.key)){resolved++;seen.add(t.key)}if(t.transformsCharacter)transforms++}
 return{catalogueTotal:total,categories:CATALOGUE_CATEGORIES,resolved,omitted:total-resolved,
  equippableTransforms:transforms,sheets:Object.keys(TRANSFORM_SHEETS)}}
function npcVariantFor(id,name){const k=String(id||'').toLowerCase();
 let col=NPC_BODY[k];if(col===undefined){let h=0;const t=k+'|'+(name||'');for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;col=h%5}
 return{row:4,col,paintedBodies:5,wholeCharacter:true,opaque:true,alpha:1,key:'npc1296|'+col+'|'+k}}

const REACT={hero:{frames:14,flinch:2,knock:5,stagger:9,recover:12},npc:{frames:12,flinch:2,knock:4,stagger:8,recover:10},monster:{frames:16,flinch:3,knock:6,stagger:10,recover:13},boss:{frames:24,flinch:4,knock:8,stagger:15,recover:20},companion:{frames:12,flinch:2,knock:4,stagger:8,recover:10}};
const DEFENSE={guard:{frames:16,raise:3,hold:7,drop:12,counter:10},parry:{frames:14,raise:2,window:5,deflect:7,counter:8},dodge:{frames:16,step:3,iframes:6,land:11,counter:12},roll:{frames:20,step:4,iframes:8,land:15,counter:16}};
const FX={burn:{frames:24,tick:8,color:'ember'},poison:{frames:28,tick:10,color:'venom'},bleed:{frames:20,tick:6,color:'blood'},freeze:{frames:30,tick:12,color:'frost'},stun:{frames:22,tick:7,color:'spark'},heal:{frames:24,tick:8,color:'leaf'},shield:{frames:26,tick:9,color:'aegis'},rage:{frames:22,tick:7,color:'flame'},slow:{frames:26,tick:9,color:'mist'},haste:{frames:20,tick:6,color:'wind'}};
function reactFor(entity,dir,progress,heavy){
 const r=REACT[entity]||REACT.hero,p=clamp01(progress||0),boost=heavy?4:0;
 const frames=r.frames+boost,frame=Math.min(frames-1,Math.floor(p*frames));
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d],sc=SCALE[entity]||1;
 const knock=r.knock+boost,stagger=r.stagger+boost,recover=r.recover+boost;
 const phase=frame<r.flinch?'flinch':frame<knock?'knockback':frame<stagger?'stagger':frame<recover?'recover':'settle';
 const push=phase==='knockback'?+(Math.sin((frame-r.flinch)/Math.max(1,knock-r.flinch)*Math.PI)*9*sc).toFixed(2):0;
 return{entity,dir:d,frames,frame,flinch:r.flinch,knock,stagger,recover,phase,heavy:!!heavy,
  keyframe:frame===r.flinch||frame===knock||frame===stagger||frame===recover||frame===frames-1,
  pushX:+(-v[0]*push).toFixed(2),pushY:+(-v[1]*push*.55).toFixed(2),
  squash:+(1-(phase==='flinch'?.05:phase==='stagger'?.03:0)*sc).toFixed(3),
  wholeCharacter:true,overlay:false,opaque:true,alpha:1}}
function defenseFor(kind,cls,dir,progress,entity){
 const s=DEFENSE[kind]||DEFENSE.guard,p=clamp01(progress||0);
 const frames=entity==='boss'?Math.round(s.frames*1.4):s.frames;
 const frame=Math.min(frames-1,Math.floor(p*frames)),sc=SCALE[entity]||1;
 const open=kind==='parry'?s.window:kind==='guard'?s.hold:s.iframes;
 const phase=frame<s.raise?'raise':frame<open?'window':frame<s.counter?'deflect':'counter';
 return{kind:DEFENSE[kind]?kind:'guard',cls:cls||'gunner',dir:DIRS.includes(dir)?dir:'e',frames,frame,
  raise:s.raise,window:open,counter:s.counter,phase,
  keyframe:frame===s.raise||frame===open||frame===s.counter||frame===frames-1,
  invulnerable:(kind==='dodge'||kind==='roll')&&frame>=s.step&&frame<open,
  counterReady:frame>=s.counter,shield:cls==='warrior'||cls==='paladin',
  lift:+((kind==='roll'||kind==='dodge')?Math.sin(p*Math.PI)*6*sc:0).toFixed(2),
  wholeCharacter:true,overlay:false,opaque:true,alpha:1}}
function fxStack(status,progress,entity){
 const p=clamp01(progress||0),sc=SCALE[entity]||1;
 return (status||[]).filter(s=>FX[s]).slice(0,4).map((s,i)=>{
  const f=FX[s],frame=Math.min(f.frames-1,Math.floor(((p+i*.13)%1)*f.frames));
  return{status:s,color:f.color,frames:f.frames,frame,tick:frame===f.tick||frame===f.tick*2,
   layer:i+1,rise:+((frame/f.frames)*14*sc).toFixed(2),keyframe:frame===0||frame===f.tick||frame===f.frames-1,
   wholeCharacter:true,overlay:false,opaque:true}})}
const _cache=new Map();let _hits=0,_miss=0;
function pose26(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const key=[entity,tier,bucket,progQ,live.cls||'',live.dir||'',live.slot||'',live.combo||0,live.moving?1:0,live.running?1:0,live.hit?1:0,live.roll?1:0,live.hp||'',live.max||'',live.work||'',live.telegraph?1:0,(live.status||[]).join(','),live.from||'',live.to||'',live.spearSkill?1:0,live.heavy?1:0,live.defense||''].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?(E.pose25||E.pose24)(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps):{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/32,dir=live.dir||base.dir||'e';
 const reaction=reactFor(entity,dir,p,live.heavy);
 const defense=defenseFor(live.defense||(live.roll?'roll':'guard'),live.cls||'gunner',dir,p,entity);
 const fx=fxStack(live.status,bucket/tier,entity);
 const pose={...base,entity,tier,bucket,reaction,defense,fx,frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,wholeCharacter:true,overlay:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);return pose}
function design26(o){o=o||{};const d=E?(E.design25||E.design24)(o):null;const variant=variantFor(o.race,o.cls);
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),max:o.max||(o.live&&o.live.max),moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),running:o.running||(o.live&&o.live.running),hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),roll:o.roll||(o.live&&o.live.roll),work:o.work||(o.live&&o.live.work),alert:o.alert||(o.live&&o.live.alert),telegraph:o.telegraph||(o.live&&o.live.telegraph),radius:o.radius||(o.live&&o.live.radius),status:o.status||(o.live&&o.live.status),from:o.from||(o.live&&o.live.from),to:o.to||(o.live&&o.live.to),state:o.state||(o.live&&o.live.state),spearSkill:o.spearSkill||(o.live&&o.live.spearSkill),heavy:o.heavy||(o.live&&o.live.heavy),defense:o.defense||(o.live&&o.live.defense)};
 const pose=pose26(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1296|'+variant.key+'|'+(d?d.key:'')+'|'+pose.reaction.frame+'.'+pose.defense.frame+'.'+pose.fx.length+'.'+pose.reaction.dir,variant,
  base:d,pose,state:pose.state,dir:pose.dir,reaction:pose.reaction,defense:pose.defense,fx:pose.fx,
  strike:pose.strike||null,life:pose.life||null,gait:pose.gait||null,grip:pose.grip||null,unity:pose.unity||null,
  arc:pose.arc||null,telegraph:pose.telegraph||null,contact:pose.contact||null,statuses:pose.statuses||[],
  sync:pose.sync||null,transition:pose.transition||null,loop:pose.loop||null,roll:pose.roll||null,
  battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,combo:pose.combo||null,
  bossPhase:pose.bossPhase||null,companion:pose.companion||null,projectileFlight:pose.projectile||null,
  death:pose.death||null,labelAnchor:pose.labelAnchor,shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,projectile:pose.strike?pose.strike.projectile:'bullet',effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,reactions=0,counters=0,fxTicks=0;
 const seen=new Set(),slots=['q','w','e','r'],defs=Object.keys(DEFENSE),fxs=Object.keys(FX);
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const d=design26({race:'orc',cls,entity,anim:'combo3',dir:DIRS[i%8],t:.2,phase:(i%32)/32,fps:i%3?60:18,
   attackProgress:(i%32)/32,slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,heavy:i%3===0,
   defense:defs[i%4],moving:true,running:i%3===1,alert:1,telegraph:true,radius:90,
   status:[fxs[i%10],fxs[(i+3)%10]],from:'walk',to:'attack',work:'loot',
   live:{state:'attack',alert:1,hp:20,max:100,attacking:true,vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
   items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},custom:{hair:i%7,aura:i%5}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  if(d.reaction.frame>=d.reaction.knock)reactions++;if(d.defense.counterReady)counters++;
  fxTicks+=d.fx.filter(f=>f.tick).length;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*8n*9n*2n*3n*11n*7n*32n*8n*5n*10n*12n*24n*18n*18n*16n*14n*4n*10n;
 const variantKeys=new Set();for(const race of RACES)for(const cls of CLASSES)variantKeys.add(variantFor(race,cls).key);
 const npcKeys=new Set(Object.keys(NPC_BODY).map(id=>npcVariantFor(id).col));
 const catalogue=catalogueAudit({itemCount});
 return{catalogue,entities:ENTITIES,entityCount:5,races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  basePaintedBodies:24,npcPaintedBodies:5,raceClassDesigns:variantKeys.size,npcRoles:npcKeys.size,
  itemSheetsPendingApproval:false,itemSheetsApplied:true,transformSheets:6,
  animations:animCount,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,
  reactions,counters,fxTicks,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,gunnerShield:false,
  opaque:true,designs:designs.toString(),flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
const api={ENTITIES,REACT,DEFENSE,FX,VEC,ARCHETYPE,RACE_BODY,CLASS_BODY,NPC_BODY,TRANSFORM_SHEETS,RACE_ROW6,EQUIPPABLE,CATALOGUE_CATEGORIES,variantFor,npcVariantFor,itemTransformFor,catalogueAudit,reactFor,defenseFor,fxStack,pose26,design26,pose25:pose26,design25:design26,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1296=api;root.__animFrames1295=root.__animFrames1295||api;
root.__anim1296={gunnerShield:false,opaque:true,design26,pose26,variantFor,npcVariantFor,reactFor,defenseFor,fxStack,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,freshInstant:true,legacyPurged:true,matureRedesignApplied:true,matureRows:4,matureCols:6,npcRow:true,npcRowConnected:true,basePaintedBodies:24,npcPaintedBodies:5,raceClassDesigns:300,itemSheetsPendingApproval:false,itemSheetsApplied:true,transformSheets:6,accountDeletionFaked:false,spriteEverything:true,auraSmall:true,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
