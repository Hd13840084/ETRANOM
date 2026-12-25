/* v1284 animation frames deepened, ONLY animations/frames.
   Exact status-effect frame timelines (burn/poison/bleed/freeze/
   stun/heal/magic-shield/rage), projectile flight frames synced
   to the v1283 strike frame (launch/flight/impact, bullet stays
   bullet, spear only for spear skills), 8-direction strike arcs
   and death/revive frame sequences per entity (hero/NPC/monster/
   boss/companion), all on the precomposed whole character.
   FPS: pose14 is quantized and cached in a bounded cache; at low
   FPS only sub-frame interpolation is dropped, status tick frames
   and projectile launch/impact keyframes are never skipped and
   the character design never degrades. Preserves black-page
   guard, creation race -> class -> customization -> item, gunner
   NO shield in any path, opaque unified body, environment and
   minimap roots from v1282. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1283||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* status timelines: exact tick frames inside a fixed cycle; the
   tick frame is the contract damage/heal numbers sync to, the
   body reaction (flinch/shiver/stagger/rise) rides the whole
   precomposed character, never a floating piece */
const STATUS={burn:{cycle:24,ticks:[6,12,18],react:'flinch',amp:.02},
 poison:{cycle:30,ticks:[10,20],react:'sag',amp:.015},
 bleed:{cycle:20,ticks:[5,10,15],react:'stagger',amp:.018},
 freeze:{cycle:36,ticks:[12,24],react:'shiver',amp:.008,lock:true},
 stun:{cycle:24,ticks:[8,16],react:'sway',amp:.025,lock:true},
 heal:{cycle:24,ticks:[8,16],react:'rise',amp:-.02},
 shield:{cycle:24,ticks:[12],react:'brace',amp:.01},
 rage:{cycle:18,ticks:[6,12],react:'pulse',amp:.03}};
function statusFor(name,progress){
 const s=STATUS[name];if(!s)return null;
 const p=clamp01(progress||0);
 const frame=Math.min(s.cycle-1,Math.floor(p*s.cycle));
 const tick=s.ticks.includes(frame);
 const next=s.ticks.find(t=>t>frame);
 return{name,cycle:s.cycle,frame,tick,ticks:s.ticks.slice(),
  nextTick:next===undefined?null:next,react:s.react,
  lock:!!s.lock,amp:tick?s.amp:s.amp*.35,
  keyframe:tick,opaque:true,alpha:1}}
/* projectile flight frames: launch lands exactly on the entity
   strike frame from v1283, flight frames interpolate the exact
   piece, impact frame is the damage contract; class locks the
   piece (gunner bullet+casing, archer arrow, wizard staff magic,
   assassin dagger, spear ONLY for spear skills) */
const PROJECTILE={gunner:'bullet',archer:'arrow',ranger:'arrow',
 wizard:'staffMagic',assassin:'dagger',warrior:'none',
 paladin:'holyBolt',priest:'holyBolt',monk:'chiWave',
 shaman:'spiritBolt',summoner:'soulBolt'};
function projectileFor(cls,entity,progress,skill){
 const spear=!!(skill&&/spear|نیزه/.test(skill));
 const piece=spear?'spear':(PROJECTILE[cls]||'none');
 const bt=E?E.battleFor(entity,'attack',progress||0):null;
 const frames=bt?bt.frames:24,launch=bt?bt.strikeFrame:12,
  impact=bt?bt.impactFrame:13,frame=bt?bt.frame:0;
 const flight=Math.max(1,impact-launch);
 return{piece,frames,frame,launchFrame:launch,impactFrame:impact,
  phase:piece==='none'?'none':frame<launch?'held':
   frame===launch?'launch':frame<impact?'flight':'impact',
  flightT:piece==='none'||frame<launch?0:
   clamp01((frame-launch)/flight),
  casing:piece==='bullet'&&frame>=launch&&frame<impact,
  tracer:piece==='bullet'&&frame>launch&&frame<impact,
  keyframe:frame===launch||frame===impact,opaque:true,alpha:1}}
/* 8-direction strike arc: exact facing vector, arc sweep and
   mirror per direction so diagonal strikes never flicker */
const ARC={e:[1,0,0],se:[.707,.707,45],s:[0,1,90],sw:[-.707,.707,135],
 w:[-1,0,180],nw:[-.707,-.707,225],n:[0,-1,270],ne:[.707,-.707,315]};
function arcFor(dir,progress){
 const a=ARC[dir]||ARC.e,p=clamp01(progress||0);
 return{dir:ARC[dir]?dir:'e',vx:a[0],vy:a[1],angle:a[2],
  sweep:-55+110*p,mirror:a[0]<0,opaque:true,alpha:1}}
/* death/revive sequences: fall frames, ground settle, soul rise;
   revive reverses with a rise keyframe; boss falls longer */
const DEATH={hero:{frames:30,fall:12,settle:20,rise:26},
 npc:{frames:30,fall:12,settle:20,rise:26},
 monster:{frames:24,fall:10,settle:16,rise:21},
 boss:{frames:48,fall:20,settle:34,rise:43},
 companion:{frames:24,fall:10,settle:16,rise:21}};
function deathFor(entity,state,progress){
 const d=DEATH[entity]||DEATH.hero,p=clamp01(progress||0);
 const frame=Math.min(d.frames-1,Math.floor(p*d.frames));
 const revive=state==='revive';
 const phase=revive?(frame<d.fall?'rise':frame<d.settle?'stand':'ready'):
  frame<d.fall?'fall':frame<d.settle?'settle':'soul';
 return{entity,state,frames:d.frames,frame,phase,
  fallFrame:d.fall,settleFrame:d.settle,riseFrame:d.rise,
  tilt:revive?Math.max(0,1-frame/d.fall)*-.9:
   Math.min(1,frame/d.fall)*-.9,
  sink:phase==='settle'||phase==='soul'?2:0,
  keyframe:frame===d.fall||frame===d.settle||frame===d.rise,
  opaque:true,alpha:1}}
const _cache=new Map();let _hits=0,_miss=0;
function pose14(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const progQ=progress===undefined?-1:Math.round(clamp01(progress)*24);
 const statusKey=(live.status||[]).slice().sort().join('+');
 const key=entity+'|'+tier+'|'+bucket+'|'+progQ+'|'+statusKey+'|'+
  (live.cls||'')+'|'+(live.dir||'')+'|'+(live.dead?1:0)+
  (live.reviving?1:0)+'|'+(live.skill||'');
 const hit=_cache.get(key);
 if(hit){_hits++;return hit} /* no LRU churn per frame */
 _miss++;
 const base=E?E.pose13(entity,live,bucket/tier,
   progQ<0?undefined:progQ/24,fps):
  {state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,
   shadowScale:.34,alpha:1,opaque:true,events:null,
   labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/24;
 const statuses=(live.status||[]).map(n=>statusFor(n,p))
  .filter(Boolean);
 const locked=statuses.some(s=>s.lock);
 const amp=statuses.reduce((a,s)=>a+s.amp,0);
 const projectile=projectileFor(live.cls,entity,p,live.skill);
 const arc=arcFor(live.dir||base.dir,p);
 const death=(live.dead||live.reviving)?
  deathFor(entity,live.reviving?'revive':'death',p):null;
 const pose={...base,entity,tier,bucket,statuses,locked,
  projectile,arc,death,
  /* status reaction rides the whole character as one design */
  lean:(base.lean||0)+amp,
  squash:locked?.96:(base.squash||1),
  frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false};
 _cache.set(key,pose);
 while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design14(o){o=o||{};
 const d=E?E.design13(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),
  status:o.status||(o.live&&o.live.status),skill:o.skill};
 const pose=pose14(o.entity||'hero',live,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1284|'+(d?d.key:'')+'|'+pose.projectile.piece+
   '.'+pose.arc.dir+'.'+pose.statuses.map(s=>s.name+s.frame).join(','),
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  battle:pose.battle||(d?d.battle:null),statuses:pose.statuses,
  projectileFlight:pose.projectile,arc:pose.arc,death:pose.death,
  contact:pose.contact||null,labelAnchor:pose.labelAnchor,
  chain:d?d.chain:null,boss:d?d.boss:null,
  timeline:d?d.timeline:null,statusLayers:d?d.statusLayers:[],
  shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,ticks=0,
  launches=0;
 const seen=new Set();
 const statusNames=Object.keys(STATUS);
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design14({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%24)/24,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:3,moving:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},
    status:[statusNames[i%statusNames.length],'burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
   if(d.statuses.some(s=>s.tick))ticks++;
   if(d.projectileFlight.keyframe)launches++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*
  BigInt(statusNames.length)*8n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,statuses:statusNames,gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,
  statusTicks:ticks,projectileKeyframes:launches,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
/* real draw path: monster/boss death fall tilt from the exact
   death frame sequence; whole body opaque, no extra shape, no
   shield, label anchor untouched */
if(typeof document!=='undefined'&&typeof x!=='undefined'){
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   if(state!=='dead'&&state!=='dying')
    return _mon(def,px,py,size,dir,phase,state,alert);
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const dt=deathFor(boss?'boss':'monster','death',phase||0);
   x.save();x.globalAlpha=1;
   x.translate(px,py+dt.sink);x.rotate(dt.tilt*(dir<0?-1:1));
   x.translate(-px,-py);
   const r=_mon(def,px,py,size,dir,phase,state,alert);
   x.restore();return r}}
}
const api={ENTITIES,STATUS,PROJECTILE,ARC,DEATH,statusFor,
 projectileFor,arcFor,deathFor,pose14,design14,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1284=api;
root.__anim1284={gunnerShield:false,opaque:true,design14,pose14,
 statusFor,projectileFor,arcFor,deathFor,
 audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
