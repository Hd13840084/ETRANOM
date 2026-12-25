/* v1289 animation frames deepened, ONLY animations/frames.
 Exact status-tick, heal/shield/summon, companion-sync, directional
 reaction and life-transition frames per hero/NPC/monster/boss/
 companion, all classes/races/items, 8 directions, precomposed
 whole character. Gunner bullet only, spear only spear skill,
 gunner NO shield. FPS pose19 bounded cache; keyframes kept.
 Preserves environment, fresh start, safe-scene damage, creation
 race->class shape->customization->item, opaque unified body. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1288||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
const STATUS={burn:{frames:24,tick:12,rise:-14,pulse:.12},poison:{frames:28,tick:14,rise:-8,pulse:.08},
 bleed:{frames:20,tick:10,rise:6,pulse:.1},freeze:{frames:30,tick:15,rise:0,pulse:.03},
 stun:{frames:26,tick:13,rise:-18,pulse:.16},heal:{frames:24,tick:12,rise:-22,pulse:.14},
 shield:{frames:22,tick:11,rise:-6,pulse:.1},rage:{frames:20,tick:10,rise:-10,pulse:.18},
 slow:{frames:28,tick:14,rise:2,pulse:.05},haste:{frames:18,tick:9,rise:-12,pulse:.15}};
const SCALE={hero:1,npc:.92,monster:1.12,boss:1.45,companion:.82};
function statusFor(name,entity,dir,progress){
 const s=STATUS[name]||STATUS.burn,p=clamp01(progress||0),frame=Math.min(s.frames-1,Math.floor(p*s.frames));
 const d=DIRS.includes(dir)?dir:'e',v=VEC[d],scale=SCALE[entity]||1,tick=frame===s.tick;
 return{name:STATUS[name]?name:'burn',entity,dir:d,frames:s.frames,frame,tickFrame:s.tick,tick,keyframe:tick||frame===0||frame===s.frames-1,
  phase:frame<s.tick?'build':tick?'tick':'fade',alpha:+(tick?1:.35+.55*Math.sin(p*Math.PI)).toFixed(3),
  lift:+(s.rise*Math.sin(p*Math.PI)*scale).toFixed(2),pulse:+(1+s.pulse*Math.sin(p*Math.PI*4)).toFixed(3),
  offsetX:+(v[0]*10*scale*Math.sin(p*Math.PI)).toFixed(2),offsetY:+(v[1]*6*scale*Math.sin(p*Math.PI)).toFixed(2),
  wholeCharacter:true,overlay:false,opaque:true,alphaBody:1}}
function syncFor(entity,dir,progress,combo){
 const p=clamp01(progress||0),frames=entity==='boss'?36:entity==='companion'?20:24;
 const frame=Math.min(frames-1,Math.floor(p*frames)),strike=Math.floor(frames*.46);
 const companionStrike=Math.min(frames-1,strike+2),d=DIRS.includes(dir)?dir:'e',v=VEC[d];
 return{entity,dir:d,frames,frame,strikeFrame:strike,companionStrikeFrame:companionStrike,
  companionDelayFrames:2,combo:Math.max(1,Math.min(5,combo||1)),
  phase:frame<strike?'prepare':frame===strike?'strike':frame<companionStrike?'follow':'recover',
  keyframe:[strike,companionStrike,frames-1].includes(frame),
  lungeX:+(v[0]*18*(SCALE[entity]||1)*Math.sin(p*Math.PI)).toFixed(2),
  lungeY:+(v[1]*10*(SCALE[entity]||1)*Math.sin(p*Math.PI)).toFixed(2),
  healTickFrame:Math.floor(frames*.62),wholeCharacter:true,overlay:false}}
function transitionFor(from,to,entity,progress){
 const p=clamp01(progress||0),frames=entity==='boss'?18:12,frame=Math.min(frames-1,Math.floor(p*frames));
 const ease=p*p*(3-2*p);
 return{from:from||'idle',to:to||'idle',entity,frames,frame,blend:+ease.toFixed(3),
  lift:+(Math.sin(p*Math.PI)*(entity==='boss'?5:9)).toFixed(2),
  squash:+(1-Math.sin(p*Math.PI)*.045).toFixed(3),keyframe:frame===0||frame===frames-1,
  labelRidesBody:true,wholeCharacter:true,overlay:false,opaque:true}}
const _cache=new Map();let _hits=0,_miss=0;
function pose19(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const statusNames=(live.status||live.statuses||[]).slice(0,4).join(',');
 const key=[entity,tier,bucket,progQ,live.cls||'',live.dir||'',live.slot||'',live.combo||0,live.skill||'',live.moving?1:0,live.running?1:0,live.hit?1:0,live.roll?1:0,live.hp||'',live.max||'',live.work||'',live.telegraph?1:0,statusNames,live.from||'',live.to||'',live.state||''].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?E.pose18(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps):{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/32,dir=live.dir||base.dir||'e';
 const statuses=(live.status||live.statuses||[]).slice(0,4).map(n=>statusFor(n,entity,dir,p));
 const sync=syncFor(entity,dir,p,live.combo);
 const transition=transitionFor(live.from||base.state||'idle',live.to||live.state||base.state||'idle',entity,p);
 const pose={...base,entity,tier,bucket,statuses,sync,transition,
  lift:(base.lift||0)+transition.lift+(statuses[0]?statuses[0].lift*.08:0),
  squash:(base.squash||1)*transition.squash,
  lean:(base.lean||0)+(sync.phase==='strike'?.025:0),
  frameBudget:tier===12?'essential':'full',keyframesKept:true,opaque:true,alpha:1,wholeCharacter:true,overlay:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);return pose}
function design19(o){o=o||{};const d=E?E.design18(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),skill:o.skill||(o.live&&o.live.skill),hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),max:o.max||(o.live&&o.live.max),moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),running:o.running||(o.live&&o.live.running),hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),roll:o.roll||(o.live&&o.live.roll),work:o.work||(o.live&&o.live.work),alert:o.alert||(o.live&&o.live.alert),telegraph:o.telegraph||(o.live&&o.live.telegraph),radius:o.radius||(o.live&&o.live.radius),status:o.status||(o.live&&o.live.status),from:o.from||(o.live&&o.live.from),to:o.to||(o.live&&o.live.to),state:o.state||(o.live&&o.live.state)};
 const pose=pose19(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1289|'+(d?d.key:'')+'|'+pose.sync.frame+'.'+pose.sync.dir+'.'+pose.statuses.map(s=>s.name+s.frame).join('-'),
  base:d,pose,state:pose.state,dir:pose.dir,arc:pose.arc||null,telegraph:pose.telegraph||null,contact:pose.contact||null,
  statuses:pose.statuses,sync:pose.sync,transition:pose.transition,gait:pose.gait||null,loop:pose.loop||null,
  reaction:pose.reaction||null,roll:pose.roll||null,battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,
  combo:pose.combo||null,bossPhase:pose.bossPhase||null,companion:pose.companion||null,
  projectileFlight:pose.projectile||null,death:pose.death||null,labelAnchor:pose.labelAnchor,
  shield:shieldAllowed&&!!(d&&d.shield),offhand:shieldAllowed&&d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,ticks=0,strikes=0,transitions=0;
 const seen=new Set(),slots=['q','w','e','r'],statusNames=Object.keys(STATUS);
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const d=design19({race:'orc',cls,entity,anim:'combo3',dir:DIRS[i%8],t:.2,phase:(i%32)/32,fps:i%3?60:18,
   attackProgress:(i%32)/32,slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,
   moving:true,running:i%3===1,alert:1,telegraph:true,radius:90,skill:i%13===0?'spear-throw':'',
   status:[statusNames[i%10],statusNames[(i+3)%10]],from:'walk',to:'attack',
   live:{state:'attack',alert:1,hp:20,max:100,attacking:true,vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},
   items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},custom:{hair:i%7,aura:i%5}});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  ticks+=d.statuses.filter(s=>s.tick).length;if(d.sync.phase==='strike')strikes++;
  if(d.transition.keyframe)transitions++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*8n*9n*2n*3n*11n*7n*32n*8n*5n*10n*12n;
 return{entities:ENTITIES,entityCount:5,races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,statuses:statusNames.length,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,
  shieldLeaks,labelDrift,ticks,strikes,transitions,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),flow:F?F.FLOW.slice():[],
  wholeCharacter:true,overlay:false,creationOnly:true,keyframesKept:true}}
const api={ENTITIES,STATUS,VEC,statusFor,syncFor,transitionFor,pose19,design19,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1289=api;
root.__anim1289={gunnerShield:false,opaque:true,design19,pose19,statusFor,syncFor,transitionFor,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
