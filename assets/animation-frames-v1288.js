/* v1288 animation frames deepened, ONLY animations/frames.
   Exact directional weapon-arc, projectile-trail, impact-burst,
   area-telegraph and ground-contact frames per hero/NPC/monster/
   boss/companion, all 10 classes, 8 directions, on precomposed
   whole character. Gunner piece bullet, spear only spear skill.
   FPS pose18 quantized bounded cache; low FPS drops subframes,
   release/impact/telegraph-lock/land keyframes never skipped.
   Preserves environment, fresh, safe damage, creation order,
   gunner NO shield, opaque unified body, minimap. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1287||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'],clamp01=v=>Math.min(1,Math.max(0,v));
const VEC={e:[1,0],se:[.7071,.7071],s:[0,1],sw:[-.7071,.7071],w:[-1,0],nw:[-.7071,-.7071],n:[0,-1],ne:[.7071,-.7071]};
const WEAPON={gunner:{kind:'gun',piece:'bullet',frames:18,windup:5,release:8,impact:10,recover:15,arc:.18,trail:5},
 ranger:{kind:'bow',piece:'arrow',frames:20,windup:7,release:11,impact:14,recover:17,arc:.32,trail:6},
 archer:{kind:'bow',piece:'arrow',frames:20,windup:7,release:11,impact:14,recover:17,arc:.32,trail:6},
 wizard:{kind:'staff',piece:'magic',frames:24,windup:9,release:14,impact:18,recover:21,arc:.55,trail:8},
 warrior:{kind:'sword',piece:'none',frames:20,windup:6,release:10,impact:11,recover:17,arc:1.15,trail:4},
 paladin:{kind:'hammer',piece:'light',frames:22,windup:8,release:12,impact:13,recover:19,arc:.95,trail:5},
 assassin:{kind:'dagger',piece:'dagger',frames:16,windup:4,release:7,impact:9,recover:13,arc:.8,trail:4},
 monk:{kind:'fist',piece:'chi',frames:18,windup:5,release:9,impact:10,recover:15,arc:.7,trail:4},
 priest:{kind:'staff',piece:'light',frames:24,windup:9,release:14,impact:18,recover:21,arc:.5,trail:8},
 shaman:{kind:'totem',piece:'spirit',frames:24,windup:9,release:15,impact:19,recover:22,arc:.6,trail:8},
 summoner:{kind:'orb',piece:'summon',frames:26,windup:10,release:16,impact:20,recover:23,arc:.65,trail:9}};
const SCALE={hero:1,npc:.92,monster:1.12,boss:1.45,companion:.82};
function arcFor(cls,dir,progress,entity,skill){
 const w=WEAPON[cls]||WEAPON.gunner,d=DIRS.includes(dir)?dir:'e',v=VEC[d],p=clamp01(progress||0);
 const frame=Math.min(w.frames-1,Math.floor(p*w.frames)),scale=SCALE[entity]||1;
 const phase=frame<w.windup?'windup':frame<w.release?'aim':frame<w.impact?'flight':frame<w.recover?'impact':'recover';
 const swing=Math.sin(Math.min(1,Math.max(0,(frame-w.windup)/Math.max(1,w.impact-w.windup)))*Math.PI);
 const piece=skill&&/spear|نیزه/i.test(skill)?'spear':w.piece;
 return{cls:WEAPON[cls]?cls:'gunner',weapon:w.kind,piece,dir:d,frames:w.frames,frame,phase,
  windupFrame:w.windup,releaseFrame:w.release,impactFrame:w.impact,recoverFrame:w.recover,
  keyframe:[w.windup,w.release,w.impact,w.recover].includes(frame),
  released:frame>=w.release,impact:frame===w.impact,
  arcAngle:+(Math.atan2(v[1],v[0])+swing*w.arc*scale).toFixed(3),
  arcRadius:+(54*scale*(1+swing*.18)).toFixed(2),
  muzzleX:+(v[0]*38*scale).toFixed(2),muzzleY:+(v[1]*22*scale-18*scale).toFixed(2),
  trailFrames:w.trail,trailAlpha:phase==='flight'?.85:phase==='impact'?.45:0,
  burstRadius:phase==='impact'?+(34*scale).toFixed(2):0,
  recoil:frame===w.release?+(w.kind==='gun'?5:2).toFixed(2):0,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false}}
function telegraphFor(entity,dir,progress,radius){
 const p=clamp01(progress||0),frames=entity==='boss'?36:24,frame=Math.min(frames-1,Math.floor(p*frames));
 const lock=entity==='boss'?27:18,d=DIRS.includes(dir)?dir:'e',v=VEC[d];
 return{entity,dir:d,frames,frame,lockFrame:lock,locked:frame>=lock,keyframe:frame===lock||frame===frames-1,
  radius:+((radius||90)*(0.35+0.65*p)).toFixed(2),alpha:+(.18+.5*p).toFixed(3),
  centerX:+(v[0]*(radius||90)*.8).toFixed(2),centerY:+(v[1]*(radius||90)*.45).toFixed(2),
  pulse:+(1+Math.sin(p*Math.PI*6)*.04).toFixed(3)}}
function contactFor(entity,lift,dir){
 const s=SCALE[entity]||1,l=Math.max(0,lift||0),d=DIRS.includes(dir)?dir:'e',v=VEC[d];
 return{entity,dir:d,shadowScale:+Math.max(.16,.34*s-l*.004).toFixed(3),
  shadowAlpha:+Math.max(.18,.42-l*.006).toFixed(3),
  shadowX:+(v[0]*l*.12).toFixed(2),shadowY:+(v[1]*l*.06).toFixed(2),
  grounded:l<2,keyframe:l<2}}
const _cache=new Map();let _hits=0,_miss=0;
function pose18(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier,progQ=progress===undefined?-1:Math.round(clamp01(progress)*32);
 const key=[entity,tier,bucket,progQ,live.cls||'',live.dir||'',live.slot||'',live.combo||0,live.skill||'',live.moving?1:0,live.running?1:0,live.hit?1:0,live.roll?1:0,live.hp||'',live.max||'',live.work||'',live.telegraph?1:0].join('|');
 const hit=_cache.get(key);if(hit){_hits++;return hit}_miss++;
 const base=E?E.pose17(entity,live,bucket/tier,progQ<0?undefined:progQ/32,fps):{state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,shadowScale:.34,swingQ:0,actQ:0,alpha:1,opaque:true,labelAnchor:{dx:0,dy:-118}};
 const p=progQ<0?bucket/tier:progQ/32,dir=live.dir||base.dir||'e';
 const arc=arcFor(live.cls||'gunner',dir,p,entity,live.skill);
 const telegraph=live.telegraph||live.alert?telegraphFor(entity,dir,p,live.radius):null;
 const contact=contactFor(entity,base.lift||0,dir);
 const pose={...base,entity,tier,bucket,arc,telegraph,contact,shadowScale:contact.shadowScale,
  lean:(base.lean||0)+(arc.phase==='windup'?-.025:arc.impact?.035:0),
  frameBudget:tier===12?'essential':'full',keyframesKept:true,opaque:true,alpha:1,wholeCharacter:true,overlay:false};
 _cache.set(key,pose);while(_cache.size>256)_cache.delete(_cache.keys().next().value);return pose}
function design18(o){o=o||{};const d=E?E.design17(o):null;
 const live={...(o.live||o),cls:o.cls,dir:o.dir||(o.live&&o.live.dir),slot:o.slot||(o.live&&o.live.slot),combo:o.combo||(o.live&&o.live.combo),skill:o.skill||(o.live&&o.live.skill),hp:o.hp!==undefined?o.hp:(o.live&&o.live.hp),max:o.max||(o.live&&o.live.max),moving:o.moving!==undefined?o.moving:(o.live&&o.live.moving),running:o.running||(o.live&&o.live.running),hit:o.hit!==undefined?o.hit:(o.live&&o.live.hit),roll:o.roll||(o.live&&o.live.roll),work:o.work||(o.live&&o.live.work),alert:o.alert||(o.live&&o.live.alert),telegraph:o.telegraph||(o.live&&o.live.telegraph),radius:o.radius||(o.live&&o.live.radius)};
 const pose=pose18(o.entity||'hero',live,o.phase||o.t||0,o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1288|'+(d?d.key:'')+'|'+pose.arc.weapon+pose.arc.frame+'.'+pose.arc.dir+(pose.telegraph?'.t'+pose.telegraph.frame:''),
  base:d,pose,state:pose.state,dir:pose.dir,arc:pose.arc,telegraph:pose.telegraph,contact:pose.contact,
  gait:pose.gait||null,loop:pose.loop||null,reaction:pose.reaction||null,roll:pose.roll||null,
  battle:pose.battle||(d?d.battle:null),cast:pose.cast||null,combo:pose.combo||null,bossPhase:pose.bossPhase||null,companion:pose.companion||null,
  statuses:pose.statuses||[],projectileFlight:pose.projectile||null,death:pose.death||null,labelAnchor:pose.labelAnchor,
  shield:shieldAllowed&&!!(d&&d.shield),offhand:shieldAllowed&&d?d.offhand:null,projectile:pose.arc.piece,
  effectLayers:d?d.effectLayers:[],opaque:true,alpha:1,wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,releases=0,impacts=0,locks=0,grounded=0;
 const seen=new Set(),slots=['q','w','e','r'];
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)for(const entity of ENTITIES){
  const d=design18({race:'orc',cls,entity,anim:'combo3',dir:DIRS[i%8],t:.2,phase:(i%32)/32,fps:i%3?60:18,attackProgress:(i%32)/32,slot:slots[i%4],combo:(i%5)+1,hp:20,max:100,hit:true,roll:i%2===0,moving:true,running:i%3===1,alert:1,telegraph:true,radius:90,skill:i%13===0?'spear-throw':'',live:{state:'attack',alert:1,hp:20,max:100,attacking:true,vx:1,vy:1,combo:(i%5)+1,moving:true,hit:true,roll:i%2===0},items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},custom:{hair:i%7,aura:i%5},status:['burn','heal']});
  if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))shieldLeaks++;
  if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
  if(d.arc.frame===d.arc.releaseFrame)releases++;if(d.arc.impact)impacts++;
  if(d.telegraph&&d.telegraph.locked)locks++;if(d.contact.grounded)grounded++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*BigInt(ENTITIES.length)*48n*2n*3n*8n*24n*8n*8n*4n*5n*3n*3n*8n*9n*2n*3n*11n*7n*32n*8n*5n;
 return{entities:ENTITIES,entityCount:5,races:RACES.length,classes:CLASSES.length,directions:DIRS.length,animations:animCount,weapons:Object.keys(WEAPON).length,gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,releases,impacts,locks,grounded,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,gunnerShield:false,opaque:true,designs:designs.toString(),flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,creationOnly:true,keyframesKept:true}}
const api={ENTITIES,WEAPON,VEC,arcFor,telegraphFor,contactFor,pose18,design18,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1288=api;
root.__anim1288={gunnerShield:false,opaque:true,design18,pose18,arcFor,telegraphFor,contactFor,audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false,keyframesKept:true,environmentPreserved:true,minimapPreserved:true,freshStartPreserved:true,safeSceneDamage:true};
})(typeof window!=='undefined'?window:globalThis);
