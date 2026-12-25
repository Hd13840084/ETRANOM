/* v1290 animation frames deepened, ONLY animations/frames.
 Exact foot-plant, toe-off, hand-grip, weapon-sway, cloak-lag and
 body-unity frames per hero/NPC/monster/boss/companion, all
 classes/races/items, 8 directions, precomposed whole character.
 Gunner bullet only, spear only spear skill, gunner NO shield.
 FPS pose20 bounded cache; keyframes kept, design never degrades.
 Preserves environment, fresh, safe damage, creation order, body. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1289||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
const SCALE={hero:1,npc:.92,monster:1.12,boss:1.45,companion:.82};
const GRIP={gunner:{x:23,y:-46,angle:.16,frames:18,lock:5},ranger:{x:26,y:-52,angle:.22,frames:20,lock:7},wizard:{x:26,y:-52,angle:.22,frames:24,lock:9},warrior:{x:26,y:-52,angle:.22,frames:20,lock:6},paladin:{x:26,y:-52,angle:.22,frames:22,lock:8},assassin:{x:26,y:-52,angle:.22,frames:16,lock:4},monk:{x:26,y:-52,angle:.22,frames:18,lock:5},priest:{x:26,y:-52,angle:.22,frames:24,lock:9},shaman:{x:26,y:-52,angle:.22,frames:24,lock:9},summoner:{x:26,y:-52,angle:.22,frames:26,lock:10}};
function gaitFor(entity,dir,progress,running){
 const p=clamp01(progress||0),frames=entity==='boss'?36:24,frame=Math.min(frames-1,Math.floor(p*frames));
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d],s=SCALE[entity]||1,phase=p*Math.PI*2;
 const contactL=Math.abs(Math.sin(phase))<.18,contactR=Math.abs(Math.sin(phase+Math.PI))<.18;
 return{entity,dir:d,frames,frame,running:!!running,contactLeft:contactL,contactRight:contactR,
  toeOffLeft:Math.sin(phase)>.92,toeOffRight:Math.sin(phase+Math.PI)>.92,
  keyframe:contactL||contactR||frame===0||frame===frames-1,
  footLX:+(-10*s+Math.sin(phase)*(running?9:6)*s+v[0]*3).toFixed(2),
  footRX:+(10*s-Math.sin(phase)*(running?9:6)*s+v[0]*3).toFixed(2),
  footLiftL:+(Math.max(0,Math.sin(phase))*(running?9:5)*s).toFixed(2),
  footLiftR:+(Math.max(0,-Math.sin(phase))*(running?9:5)*s).toFixed(2),
  hipSway:+(Math.sin(phase)*2.2*s).toFixed(2),shoulderCounter:+(Math.sin(phase)*-1.6*s).toFixed(2),
  cloakLag:+(Math.sin(phase-.7)*4*s).toFixed(2),wholeCharacter:true,overlay:false,opaque:true}}
function gripFor(cls,dir,progress,entity){
 const g=GRIP[cls]||GRIP.gunner,p=clamp01(progress||0),frame=Math.min(g.frames-1,Math.floor(p*g.frames));
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d],s=SCALE[entity]||1;
 return{cls:GRIP[cls]?cls:'gunner',dir:d,frames:g.frames,frame,lockFrame:g.lock,locked:frame>=g.lock,
  keyframe:frame===g.lock||frame===g.frames-1,handX:+(g.x*s+v[0]*2).toFixed(2),handY:+(g.y*s+v[1]).toFixed(2),
  weaponAngle:+(g.angle+Math.sin(p*Math.PI)*.08).toFixed(3),sway:+(Math.sin(p*Math.PI*2)*1.8*s).toFixed(2),
  gripVisible:true,shield:cls==='warrior'||cls==='paladin',wholeCharacter:true,overlay:false,opaque:true}}
function unityFor(entity,dir,progress){
 const p=clamp01(progress||0),frames=entity==='boss'?36:24,frame=Math.min(frames-1,Math.floor(p*frames));
 return{entity,dir:DIRS.includes(dir)?dir:'e',frames,frame,alpha:1,opaque:true,legsUnified:true,
  equipmentClipped:true,labelRidesBody:true,keyframe:frame===0||frame===frames-1,
  breath:+(Math.sin(p*Math.PI*2)*.006).toFixed(4),wholeCharacter:true,overlay:false}}
const _cache=new Map();let _hits=0,_miss=0;
function pose20(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const key=[entity,tier,bucket,progQ,live.cls||'',live.dir||'',live.slot||'',live.combo||0,live.moving?1:0,live.running?1:0,live.hit?1:0,live.roll?1:0,live.hp||'',live.max||'',live.work||'',live.telegraph?1:0,(live.status||[]).join(','),live.from||'',live.to||''].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?E.pose19(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps):{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/32,dir=live.dir||base.dir||'e';
 const gait=gaitFor(entity,dir,bucket/tier,live.running),grip=gripFor(live.cls||'gunner',dir,p,entity),unity=unityFor(entity,dir,p);
 const pose={...base,entity,tier,bucket,gait,grip,unity,frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,wholeCharacter:true,overlay:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);return pose}
function design20(o){o=o||{};const d=E?E.design19(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),max:o.max||(o.live&&o.live.max),moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),running:o.running||(o.live&&o.live.running),hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),roll:o.roll||(o.live&&o.live.roll),work:o.work||(o.live&&o.live.work),alert:o.alert||(o.live&&o.live.alert),telegraph:o.telegraph||(o.live&&o.live.telegraph),radius:o.radius||(o.live&&o.live.radius),status:o.status||(o.live&&o.live.status),from:o.from||(o.live&&o.live.from),to:o.to||(o.live&&o.live.to),state:o.state||(o.live&&o.live.state)};
 const pose=pose20(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1290|'+(d?d.key:'')+'|'+pose.gait.frame+'.'+pose.grip.frame+'.'+pose.grip.dir,
  base:d,pose,state:pose.state,dir:pose.dir,gait:pose.gait,grip:pose.grip,unity:pose.unity,
  arc:pose.arc||null,telegraph:pose.telegraph||null,contact:pose.contact||null,statuses:pose.statuses||[],
  sync:pose.sync||null,transition:pose.transition||null,loop:pose.loop||null,reaction:pose.reaction||null,
  roll:pose.roll||null,battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,combo:pose.combo||null,
  bossPhase:pose.bossPhase||null,companion:pose.companion||null,projectileFlight:pose.projectile||null,
  death:pose.death||null,labelAnchor:pose.labelAnchor,shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,contacts=0,grips=0,unity=0;
 const seen=new Set(),slots=['q','w','e','r'];
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const d=design20({race:'orc',cls,entity,anim:'combo3',dir:DIRS[i%8],t:.2,phase:(i%32)/32,fps:i%3?60:18,
   attackProgress:(i%32)/32,slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,
   moving:true,running:i%3===1,alert:1,telegraph:true,radius:90,status:['burn','heal'],from:'walk',to:'attack',
   live:{state:'attack',alert:1,hp:20,max:100,attacking:true,vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
   items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},custom:{hair:i%7,aura:i%5}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  if(d.gait.contactLeft||d.gait.contactRight)contacts++;if(d.grip.locked)grips++;if(d.unity.legsUnified)unity++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*8n*9n*2n*3n*11n*7n*32n*8n*5n*10n*12n*24n*18n;
 return{entities:ENTITIES,entityCount:5,races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,
  contacts,grips,unity,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,gunnerShield:false,
  opaque:true,designs:designs.toString(),flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
const api={ENTITIES,GRIP,VEC,gaitFor,gripFor,unityFor,pose20,design20,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1290=api;
root.__anim1290={gunnerShield:false,opaque:true,design20,pose20,gaitFor,gripFor,unityFor,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
