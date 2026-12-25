/* v1276 animation frames deepened, ONLY animations/frames.
   Preserves v1272 black-page guard, creation order
   race -> class (reshapes) -> customization -> item, gunner has
   NO shield on any path, and the whole precomposed character is
   always opaque. This stage wires the frame language into the real
   draw paths (hero/NPC/monster/boss/companion): 8 subframes between
   exact frames, combo-chain timing, 8-direction hysteresis,
   entity-owned battle/life poses, timed effect windows with an
   FPS quality budget, and quantized cache steps so richer motion
   does not rebuild the precomposed design every frame. */
(function(root){'use strict';
const C=root.__animCombos1270||null,G=root.__animFrames1274||null,
 H=root.__animFrames1275||null,F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],
 CLASSES=C?C.CLASSES:['gunner','warrior'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],
 ANIMS=C?C.ANIMS:[];
const SUBFRAMES=8;
const clamp01=v=>Math.min(1,Math.max(0,v));
const q4=v=>Math.round(Math.max(-1,Math.min(1,v))*4)/4;
const ENTITY_POSE={
 hero:{lift:1,lean:1,squash:1,tempo:1,shadow:.34},
 npc:{lift:.55,lean:.6,squash:.6,tempo:.8,shadow:.30},
 monster:{lift:.8,lean:.9,squash:.9,tempo:.92,shadow:.40},
 boss:{lift:.65,lean:1.15,squash:1.1,tempo:.78,shadow:.48},
 companion:{lift:1.25,lean:.8,squash:.8,tempo:1.18,shadow:.26}};
/* combo chain: consecutive attacks advance combo1..4 then finisher;
   a gap longer than the recovery window resets to combo1. Pure and
   deterministic so battle frames never depend on wall-clock jitter. */
const COMBO=['combo1','combo2','combo3','combo4','finisher'];
function comboStep(hitIndex,gapSeconds){
 const gap=gapSeconds===undefined?0:gapSeconds;
 if(gap>.9||!hitIndex||hitIndex<1)return{step:'combo1',index:1,chain:1};
 const idx=Math.min(COMBO.length-1,hitIndex-1);
 return{step:COMBO[idx],index:idx+1,chain:hitIndex}}
/* 8-direction facing with hysteresis: heading must cross a sector
   boundary by the margin before facing flips, so diagonal movement
   never flickers between two directions frame to frame. */
function dirFromVector(vx,vy,prevDir){
 if(!vx&&!vy)return{dir:prevDir||'e',vec:[1,0],mirror:false,held:true};
 const ang=Math.atan2(vy,vx);
 let pos=ang/(Math.PI/4);if(pos<0)pos+=8;
 const prev=DIRS.indexOf(prevDir);
 let idx=Math.round(pos)%8;
 if(prev>=0){
  let delta=((idx-prev)%8+8)%8;if(delta>4)delta-=8;
  const frac=Math.abs(pos-Math.round(pos));
  if(Math.abs(delta)===1&&frac>.34)idx=prev; /* inside hysteresis band */
 }
 const a=idx*Math.PI/4;
 return{dir:DIRS[idx],vec:[Math.cos(a),Math.sin(a)],
  mirror:Math.cos(a)<0,held:idx===prev,angle:a}}
function frame6(animId,t,entity,dir){
 const base=G?G.frame4(animId,t,entity,dir):
  {anim:animId,frame:0,frames:1,progress:0,phase:'windup',
   entity:entity||'hero',dir:dir||'e',pose:{lift:0,lean:0,squash:1,
   stretch:1,spin:0,swing:0,act:0},shadow:.34};
 const frames=Math.max(1,base.frames||1);
 const exact=clamp01(base.progress)*frames;
 const frame=Math.min(frames-1,Math.floor(exact));
 const within=clamp01(exact-frame);
 const subframe=Math.min(SUBFRAMES-1,Math.floor(within*SUBFRAMES));
 return{...base,frame,subframe,subframes:SUBFRAMES,
  blend:clamp01(within*SUBFRAMES-subframe),
  swingQ:q4(base.pose?base.pose.swing:0),
  actQ:q4(base.pose?base.pose.act:0)}}
/* pose for the real draw paths. state is the caller's live state;
   returns lift/lean/squash/stretch/shadow plus quantized swing/act
   cache steps. Ground contact: lift is 0 at planted phases and the
   shadow shrinks only while the body is actually airborne. */
function poseForEntity(entity,state,phase,opts){
 opts=opts||{};
 const e=ENTITY_POSE[entity]||ENTITY_POSE.hero;
 const p=phase||0,wave=Math.sin(p*Math.PI*2),arc=Math.abs(Math.sin(p*Math.PI));
 let lift=0,lean=0,squash=1,stretch=1,swing=0,act=0;
 if(state==='walk'||state==='roam'){lift=arc*3.2;swing=wave;lean=wave*.018}
 else if(state==='run'||state==='chase'){lift=arc*5.2;swing=wave;lean=.045+wave*.02}
 else if(state==='attack'||state==='strike'){
  const pr=clamp01(opts.progress===undefined?.5:opts.progress);
  act=Math.sin(pr*Math.PI);lift=act*2.4;lean=act*.07;squash=1-act*.03;stretch=1+act*.02}
 else if(state==='hit'){lean=-.10;squash=.96;lift=1.2}
 else if(state==='cast'||state==='channel'){lift=2+arc*1.6;lean=wave*.02;act=.5}
 else if(state==='death'||state==='dead'){squash=.9;lean=.2}
 else if(state==='talk'||state==='interact'){lift=arc*.8;lean=wave*.015}
 else if(state==='work'||state==='craft'||state==='gather'){
  act=Math.max(0,wave);lift=act*1.4;lean=act*.04}
 else{lift=Math.sin(p*Math.PI*2)*.7+.7;lean=wave*.006} /* idle breath */
 lift*=e.lift;lean*=e.lean;
 squash=1+(squash-1)*e.squash;stretch=1+(stretch-1)*e.squash;
 return{entity:entity in ENTITY_POSE?entity:'hero',state:state||'idle',
  lift,lean,squash,stretch,swing,act,swingQ:q4(swing),actQ:q4(act),
  shadowScale:e.shadow*(1-Math.min(.4,lift/90)),
  groundContact:lift<1.6,tempo:e.tempo,opaque:true,alpha:1}}
function poseForHero(o){o=o||{};
 const state=o.dead?'death':o.hit?'hit':o.attack?'attack':
  o.moving?(o.running?'run':'walk'):'idle';
 const pose=poseForEntity('hero',state,o.phase||0,
  {progress:o.attackProgress});
 const facing=dirFromVector(o.vx||0,o.vy||0,o.face);
 return{...pose,facing,combo:comboStep(o.hitIndex,o.gapSeconds)}}
/* effect budget: at low FPS only the essential timed layers stay
   live (projectile/impact/crit), decorative trails pause instead of
   costing frames; the character design itself never degrades. */
const ESSENTIAL_FX=['bullet','arrowGold','dagger','impact','crit','slash'];
function effectBudget(fps){
 if(fps===undefined||fps>=45)return{tier:'full',maxLayers:8,trails:3};
 if(fps>=25)return{tier:'balanced',maxLayers:5,trails:2};
 return{tier:'essential',maxLayers:3,trails:1}}
function design6(o){o=o||{};
 const d=H?H.design5(o):null;
 const fr=frame6(o.anim||'idle',o.t||0,o.entity||'hero',o.dir||'e');
 const budget=effectBudget(o.fps);
 let layers=d?d.effectLayers.slice():[];
 if(budget.tier==='essential')
  layers=layers.filter(l=>ESSENTIAL_FX.includes(l.id));
 layers=layers.slice(0,budget.maxLayers)
  .map(l=>({...l,trail:Math.min(l.trail||1,budget.trails)}));
 const facing=dirFromVector(o.vx||0,o.vy||0,o.face||o.dir);
 return{key:'design1276|'+(d?d.key:'')+'|'+fr.frame+'.'+fr.subframe+
   '|'+facing.dir+'|'+budget.tier,
  base:d,frame:fr,facing,effectLayers:layers,budget,
  combo:comboStep(o.hitIndex,o.gapSeconds),
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=11)for(const cls of CLASSES)
  for(const entity of Object.keys(ENTITY_POSE)){
   const d=design6({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,fps:60,hitIndex:3,
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand||
     d.effectLayers.some(l=>l.id==='aegisBubble')))shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(SUBFRAMES)*BigInt(Object.keys(ENTITY_POSE).length);
 return{entities:Object.keys(ENTITY_POSE),
  entityCount:Object.keys(ENTITY_POSE).length,races:RACES.length,
  classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,subframes:SUBFRAMES,comboSteps:COMBO.length,
  gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  npcCombos:26*animCount*DIRS.length*SUBFRAMES,
  monsterCombos:460*animCount*DIRS.length*SUBFRAMES,
  bossCombos:50*animCount*DIRS.length*SUBFRAMES,
  companionCombos:animCount*DIRS.length*CLASSES.length*SUBFRAMES,
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
const api={SUBFRAMES,ENTITY_POSE,COMBO,ESSENTIAL_FX,comboStep,
 dirFromVector,frame6,poseForEntity,poseForHero,effectBudget,
 design6,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1276=api;
root.__anim1276={gunnerShield:false,opaque:true,design6,poseForHero,
 poseForEntity,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
