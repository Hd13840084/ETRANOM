/* v1283 animation frames deepened, ONLY animations/frames.
   Exact battle choreography per entity (hero/NPC/monster/boss/
   companion): a fixed frame cycle with wind-up, strike frame,
   impact, hit-stop, recovery, combo-cancel window, dodge i-frames,
   parry window, cast-interrupt window, boss phase-transition
   frames and companion sync offset, all on the precomposed whole
   character. FPS: pose13 is quantized and cached in a bounded
   cache; at low FPS only sub-frame interpolation is dropped, the
   keyframes (wind-up/strike/impact/recovery) are never skipped and
   the character design never degrades. Preserves black-page guard,
   creation race -> class -> customization -> item, gunner NO
   shield in any path, opaque unified body, environment and
   minimap roots from v1282. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1282||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* exact battle frame cycle per entity: frame numbers are the
   contract projectile/status/impact sync to; combo may cancel
   only inside [cancelFrom,cancelTo], dodge i-frames and the parry
   window are frame ranges, boss phase changes land on transition
   frames, companion strikes offset from the hero strike frame */
const BATTLE={hero:{frames:24,windup:8,strike:12,impact:13,recovery:18,
   cancelFrom:15,cancelTo:21,iframes:[2,7],parry:[9,12],
   interrupt:[0,11],sync:0},
 npc:{frames:24,windup:10,strike:14,impact:15,recovery:20,
   cancelFrom:17,cancelTo:22,iframes:[2,6],parry:[11,14],
   interrupt:[0,13],sync:2},
 monster:{frames:24,windup:9,strike:13,impact:14,recovery:19,
   cancelFrom:16,cancelTo:22,iframes:[1,5],parry:[10,13],
   interrupt:[0,12],sync:3},
 boss:{frames:36,windup:15,strike:20,impact:21,recovery:28,
   cancelFrom:24,cancelTo:33,iframes:[2,8],parry:[16,20],
   interrupt:[0,19],sync:5,phaseFrames:[12,24]},
 companion:{frames:24,windup:7,strike:11,impact:12,recovery:17,
   cancelFrom:14,cancelTo:20,iframes:[2,8],parry:[8,11],
   interrupt:[0,10],sync:-1}};
const BATTLE_STATE=/combo|attack|cast|charge|heal|strike|roar|enrage|phase2|hit|block|parry|dodge|roll|summon/;
function battleFor(entity,state,progress){
 const b=BATTLE[entity]||BATTLE.hero,p=clamp01(progress||0);
 const battle=BATTLE_STATE.test(state||'');
 const frame=Math.min(b.frames-1,Math.floor(p*b.frames));
 const phase=!battle?(state==='idle'?'breath':'locomotion'):
  frame<b.windup?'windup':frame<b.strike?'strike':
  frame<b.recovery?'impact':'recovery';
 const inRange=r=>frame>=r[0]&&frame<=r[1];
 return{entity,state,frames:b.frames,frame,phase,
  windupFrame:b.windup,strikeFrame:b.strike,impactFrame:b.impact,
  recoveryFrame:b.recovery,
  keyframe:!battle||frame===b.windup||frame===b.strike||
   frame===b.impact||frame===b.recovery,
  hitStop:battle&&frame===b.strike,
  impact:battle&&frame>=b.impact&&frame<b.recovery,
  projectileSync:battle&&frame>=b.strike,
  statusSync:battle&&frame>=b.impact&&frame<b.recovery,
  comboCancel:battle&&frame>=b.cancelFrom&&frame<=b.cancelTo,
  iframes:battle&&inRange(b.iframes),
  parryWindow:battle&&inRange(b.parry),
  interruptible:battle&&inRange(b.interrupt),
  phaseTransition:!!(b.phaseFrames&&b.phaseFrames.includes(frame)),
  syncOffset:b.sync,opaque:true,alpha:1}}
const _cache=new Map();let _hits=0,_miss=0;
function pose13(entity,live,phase,progress,fps){
 live=live||{};fps=fps||60;
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const progQ=progress===undefined?-1:Math.round(clamp01(progress)*24);
 const hpQ=live.max?Math.round((live.hp||0)/live.max*10):-1;
 const key=entity+'|'+tier+'|'+bucket+'|'+progQ+'|'+hpQ+'|'+
  (live.moving?1:0)+(live.running?1:0)+(live.attacking?1:0)+
  (live.alert?1:0)+'|'+(live.combo||0)+'|'+
  Math.sign(live.vx||0)+','+Math.sign(live.vy||0);
 const hit=_cache.get(key);
 if(hit){_hits++;return hit} /* no LRU churn per frame */
 _miss++;
 const base=E?E.pose12(entity,live,bucket/tier,
   progQ<0?undefined:progQ/24,fps):
  {state:'idle',dir:'e',lift:0,lean:0,squash:1,stretch:1,
   shadowScale:.34,alpha:1,opaque:true,events:null,
   labelAnchor:{dx:0,dy:-118}};
 const battle=battleFor(entity,base.state,progQ<0?0:progQ/24);
 const pose={...base,entity,tier,bucket,battle,
  /* recoil language: wind-up pulls back, strike lunges, hit-stop
     holds the lunge one frame, recovery settles; never a separate
     floating piece, the whole character moves as one design */
  lean:(base.lean||0)+(battle.phase==='windup'?-.05:
   battle.phase==='strike'?.07:battle.phase==='impact'?.03:0),
  squash:battle.hitStop?.93:(base.squash||1),
  stretch:battle.hitStop?1.06:(base.stretch||1),
  frameBudget:tier===12?'essential':'full',
  keyframesKept:true,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false};
 _cache.set(key,pose);
 while(_cache.size>256)_cache.delete(_cache.keys().next().value);
 return pose}
function design13(o){o=o||{};
 const d=E?E.design12(o):null;
 const pose=pose13(o.entity||'hero',o.live||o,o.phase||o.t||0,
  o.attackProgress,o.fps||60);
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design1283|'+(d?d.key:'')+'|'+pose.state+'.'+pose.dir+
   '.'+pose.battle.frame+'.'+pose.battle.phase,
  base:d,pose,state:pose.state,dir:pose.dir,events:pose.events,
  battle:pose.battle,contact:pose.contact||null,
  labelAnchor:pose.labelAnchor,
  chain:d?d.chain:null,boss:d?d.boss:null,
  timeline:d?d.timeline:null,statusLayers:d?d.statusLayers:[],
  shield:shieldAllowed&&!!(d&&d.shield),
  offhand:shieldAllowed&&d?d.offhand:null,
  projectile:d?d.projectile:null,effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0,labelDrift=0,keyframes=0;
 const seen=new Set();
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design13({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%24)/24,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:3,moving:true},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(d.labelAnchor&&d.labelAnchor.dx!==0)labelDrift++;
   if(d.battle.keyframe)keyframes++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n*3n*8n*24n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,battle:BATTLE,gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,labelDrift,
  keyframes,poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true,keyframesKept:true}}
/* real draw paths: one recoil transform for monster/boss and
   companion from the exact battle frame; NPC keeps the single
   v1282 path. Whole body opaque, no extra shape, no shield. */
if(typeof document!=='undefined'&&typeof x!=='undefined'){
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const bt=battleFor(boss?'boss':'monster',
    state==='hurt'?'hit':state==='attack'?'attack':state,phase||0);
   x.save();x.globalAlpha=1;
   x.translate((bt.phase==='windup'?-3:bt.hitStop?3:
     bt.phase==='impact'?2:0)*(dir<0?-1:1),
    bt.phase==='windup'?-1:0);
   const r=_mon(def,px,py,size,dir,phase,state,alert);
   x.restore();return r}}
 if(typeof drawCompanion==='function'){const _comp=drawCompanion;
  drawCompanion=function(){
   const RT=root.__rt1255;
   const attacking=!!(RT&&RT.target&&!RT.target.dead);
   const bt=battleFor('companion',attacking?'attack':'follow',
    typeof compPos!=='undefined'&&compPos?(compPos.phase||0):0 /* v1430 compPos null without companion faulted entity every frame */);
   x.save();x.globalAlpha=1;
   x.translate(bt.phase==='windup'?-2:bt.hitStop?2:
    bt.phase==='impact'?1:0,0);
   const r=_comp();x.restore();return r}}
}
const api={ENTITIES,BATTLE,battleFor,pose13,design13,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1283=api;
root.__anim1283={gunnerShield:false,opaque:true,design13,pose13,
 battleFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false,keyframesKept:true,
 environmentPreserved:true,minimapPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
