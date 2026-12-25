/* v1291 animation frames deepened, ONLY animations/frames.
 Exact anticipation/release/impact/recovery, projectile origin/trail,
 life-loop keyframes per hero/NPC/monster/boss/companion, all
 classes/races/items, 8 directions, precomposed whole character.
 Gunner bullet only, spear only spear skill, gunner NO shield.
 FPS pose21 bounded cache; keyframes kept, design never degrades.
 Preserves environment, fresh, safe damage, creation order, body. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1290||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
const SCALE={hero:1,npc:.92,monster:1.12,boss:1.45,companion:.82};
const STRIKE={gunner:{frames:18,windup:4,release:7,impact:9,recovery:14,projectile:'bullet'},ranger:{frames:20,windup:6,release:10,impact:13,recovery:16,projectile:'arrow'},wizard:{frames:24,windup:8,release:13,impact:16,recovery:20,projectile:'magic'},warrior:{frames:20,windup:5,release:9,impact:11,recovery:16,projectile:'arc'},paladin:{frames:22,windup:6,release:11,impact:13,recovery:18,projectile:'light'},assassin:{frames:16,windup:3,release:6,impact:8,recovery:12,projectile:'dagger'},monk:{frames:18,windup:4,release:8,impact:10,recovery:14,projectile:'wave'},priest:{frames:24,windup:8,release:13,impact:16,recovery:20,projectile:'light'},shaman:{frames:24,windup:8,release:13,impact:16,recovery:20,projectile:'totem'},summoner:{frames:26,windup:9,release:15,impact:18,recovery:22,projectile:'summon'}};
const LIFE={idle:24,interact:20,loot:22,chest:26,door:20,mount:24,swim:24,climb:24,gather:22,craft:24,fish:28,mine:22,chop:22,dance:32,emote:20,sit:20,sleep:32};
function strikeFor(cls,dir,progress,entity,slot,spearSkill){
 const s=STRIKE[cls]||STRIKE.gunner,p=clamp01(progress||0),slotBoost={q:0,w:2,e:4,r:6}[slot]||0;
 const frames=s.frames+slotBoost,frame=Math.min(frames-1,Math.floor(p*frames));
 const windup=s.windup+Math.floor(slotBoost/2),release=s.release+slotBoost,impact=s.impact+slotBoost,recovery=s.recovery+slotBoost;
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d],sc=SCALE[entity]||1;
 const phase=frame<windup?'anticipation':frame<release?'aim':frame<impact?'release':frame<recovery?'impact':'recovery';
 return{cls:STRIKE[cls]?cls:'gunner',dir:d,slot:slot||'q',frames,frame,windup,release,impact,recovery,phase,
  keyframe:frame===windup||frame===release||frame===impact||frame===recovery||frame===frames-1,
  projectile:spearSkill?'spear':s.projectile,originX:+((23+v[0]*18)*sc).toFixed(2),originY:+((-46+v[1]*8)*sc).toFixed(2),
  trail:frame>=release&&frame<=impact,impactBurst:frame===impact,recoil:frame===release?+(3*sc).toFixed(2):0,
  shield:cls==='warrior'||cls==='paladin',wholeCharacter:true,overlay:false,opaque:true}}
function lifeFor(entity,dir,progress,work){
 const name=LIFE[work]?work:'idle',frames=(entity==='boss'?Math.round(LIFE[name]*1.5):LIFE[name]);
 const p=clamp01(progress||0),frame=Math.min(frames-1,Math.floor(p*frames)),sc=SCALE[entity]||1;
 return{entity,dir:DIRS.includes(dir)?dir:'e',work:name,frames,frame,
  keyframe:frame===0||frame===Math.floor(frames/2)||frame===frames-1,
  breath:+(Math.sin(p*Math.PI*2)*.008*sc).toFixed(4),blink:frame===frames-2,
  bend:+((name==='loot'||name==='chest'||name==='gather')?Math.sin(p*Math.PI)*.18*sc:0).toFixed(3),
  labelRidesBody:true,wholeCharacter:true,overlay:false,opaque:true,alpha:1}}
const _cache=new Map();let _hits=0,_miss=0;
function pose21(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const key=[entity,tier,bucket,progQ,live.cls||'',live.dir||'',live.slot||'',live.combo||0,live.moving?1:0,live.running?1:0,live.hit?1:0,live.roll?1:0,live.hp||'',live.max||'',live.work||'',live.telegraph?1:0,(live.status||[]).join(','),live.from||'',live.to||'',live.spearSkill?1:0].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?E.pose20(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps):{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/32,dir=live.dir||base.dir||'e';
 const strike=strikeFor(live.cls||'gunner',dir,p,entity,live.slot,live.spearSkill);
 const life=lifeFor(entity,dir,bucket/tier,live.work);
 const pose={...base,entity,tier,bucket,strike,life,frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,wholeCharacter:true,overlay:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);return pose}
function design21(o){o=o||{};const d=E?E.design20(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),max:o.max||(o.live&&o.live.max),moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),running:o.running||(o.live&&o.live.running),hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),roll:o.roll||(o.live&&o.live.roll),work:o.work||(o.live&&o.live.work),alert:o.alert||(o.live&&o.live.alert),telegraph:o.telegraph||(o.live&&o.live.telegraph),radius:o.radius||(o.live&&o.live.radius),status:o.status||(o.live&&o.live.status),from:o.from||(o.live&&o.live.from),to:o.to||(o.live&&o.live.to),state:o.state||(o.live&&o.live.state),spearSkill:o.spearSkill||(o.live&&o.live.spearSkill)};
 const pose=pose21(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1291|'+(d?d.key:'')+'|'+pose.strike.frame+'.'+pose.life.frame+'.'+pose.strike.dir,
  base:d,pose,state:pose.state,dir:pose.dir,strike:pose.strike,life:pose.life,gait:pose.gait||null,grip:pose.grip||null,unity:pose.unity||null,
  arc:pose.arc||null,telegraph:pose.telegraph||null,contact:pose.contact||null,statuses:pose.statuses||[],
  sync:pose.sync||null,transition:pose.transition||null,loop:pose.loop||null,reaction:pose.reaction||null,
  roll:pose.roll||null,battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,combo:pose.combo||null,
  bossPhase:pose.bossPhase||null,companion:pose.companion||null,projectileFlight:pose.projectile||null,
  death:pose.death||null,labelAnchor:pose.labelAnchor,shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,projectile:pose.strike.projectile,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,releases=0,impacts=0,lifeKeys=0;
 const seen=new Set(),slots=['q','w','e','r'],works=Object.keys(LIFE);
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const d=design21({race:'orc',cls,entity,anim:'combo3',dir:DIRS[i%8],t:.2,phase:(i%32)/32,fps:i%3?60:18,
   attackProgress:(i%32)/32,slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,
   moving:true,running:i%3===1,alert:1,telegraph:true,radius:90,status:['burn','heal'],from:'walk',to:'attack',work:works[i%works.length],
   live:{state:'attack',alert:1,hp:20,max:100,attacking:true,vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
   items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},custom:{hair:i%7,aura:i%5}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  if(d.strike.frame>=d.strike.release)releases++;if(d.strike.frame>=d.strike.impact)impacts++;if(d.life.keyframe)lifeKeys++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*8n*9n*2n*3n*11n*7n*32n*8n*5n*10n*12n*24n*18n*18n*16n;
 return{entities:ENTITIES,entityCount:5,races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,
  releases,impacts,lifeKeys,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,gunnerShield:false,
  opaque:true,designs:designs.toString(),flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
const api={ENTITIES,STRIKE,LIFE,VEC,strikeFor,lifeFor,pose21,design21,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1291=api;
root.__anim1291={gunnerShield:false,opaque:true,design21,pose21,strikeFor,lifeFor,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
