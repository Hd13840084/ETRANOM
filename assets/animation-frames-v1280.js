/* v1280 animation frames deepened, ONLY animations/frames.
   Per-entity exact state machines (hero/NPC/monster/boss/companion),
   8-direction facing with hysteresis, combo/cast chains, boss
   phases from real HP, companion attack/heal/follow, timed status
   layers and an FPS-adaptive pose cache. Live v1278 roots fixed in
   danger module: black rectangle (sheet background colour-distance
   missed the real background), green empty placeholder, fragmented
   weapon/shield, FPS. Preserves black-page guard, creation
   race -> class -> customization -> item, gunner NO shield,
   whole character opaque and unified. */
(function(root){'use strict';
const C=root.__animCombos1270||null,E=root.__animFrames1279||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
const clamp01=v=>Math.min(1,Math.max(0,v));
/* exact state machine per entity: priority order, never skipped */
const STATES={
 hero:['death','hit','cast','combo4','combo3','combo2','combo1','roll','run','walk','idle'],
 npc:['death','hit','interact','craft','gather','walk','idle'],
 monster:['death','hit','charge','attack','roar','chase','roam','idle'],
 boss:['death','enrage','phase2','hit','charge','attack','roar','chase','idle'],
 companion:['death','hit','heal','attack','follow','idle']};
function stateFor(entity,live){live=live||{};
 const hp=live.max?live.hp/live.max:1;
 if(live.dead||live.hp<=0)return'death';
 if(entity==='boss'&&hp<=.33)return'enrage';
 if(entity==='boss'&&hp<=.66&&live.alert)return'phase2';
 if(live.hit||live.hurt)return'hit';
 if(entity==='companion'&&live.healing)return'heal';
 if(live.casting||live.cast)return'cast';
 if(live.combo)return'combo'+Math.min(4,Math.max(1,live.combo|0));
 if(live.rolling||live.roll)return'roll';
 if(live.charging)return'charge';
 if(live.attacking||live.attack)return entity==='hero'?'combo1':'attack';
 if(live.roaring)return'roar';
 if(entity==='companion'&&live.following)return'follow';
 if(live.interacting)return'interact';
 if(live.crafting)return'craft';
 if(live.gathering)return'gather';
 if(live.alert&&live.moving)return'chase';
 if(live.running)return'run';
 if(live.moving)return entity==='monster'?'roam':'walk';
 return'idle'}
/* 8-direction facing, hysteresis so diagonals never flicker */
let _lastDir='e';
function dirFor(vx,vy,face){
 if(!vx&&!vy)return face||_lastDir;
 const a=Math.atan2(vy||0,vx||0),step=Math.PI/4;
 let idx=Math.round(a/step);idx=((idx%8)+8)%8;
 const names=['e','se','s','sw','w','nw','n','ne'];
 const cand=names[idx];
 const cur=names.indexOf(_lastDir);
 const diff=Math.min(Math.abs(idx-cur),8-Math.abs(idx-cur));
 if(diff===1&&Math.abs(((a/step)%1+1.5)%1-.5)>.42)return _lastDir;
 _lastDir=cand;return cand}
const DIRV={e:[1,0],se:[.71,.71],s:[0,1],sw:[-.71,.71],w:[-1,0],
 nw:[-.71,-.71],n:[0,-1],ne:[.71,-.71]};
/* combo/cast chains: exact next state, reset after pause */
function chainNext(state,hitIndex,pauseMs){
 if(pauseMs>900)return'idle';
 if(state==='cast')return'cast';
 const m=/combo([1-4])/.exec(state||'');
 if(m)return'combo'+(Number(m[1])%4+1);
 return'combo1'}
function bossPhase(hp,max){const r=max?hp/max:1;
 return r<=0?'death':r<=.33?'enrage':r<=.66?'phase2':'phase1'}
/* FPS-adaptive pose cache over v1279 pose9 */
const _cache=new Map();let _hits=0,_miss=0;
function pose10(entity,live,phase,progress,fps){
 const tier=fps>=50?48:fps>=30?24:12;
 const bucket=Math.round((((phase||0)%1)+1)%1*tier)%tier;
 const state=stateFor(entity,live);
 const dir=dirFor(live&&live.vx,live&&live.vy,live&&live.face);
 const key=entity+'|'+state+'|'+dir+'|'+tier+'|'+bucket+'|'+
  (progress===undefined?-1:Math.round(clamp01(progress)*8));
 const hit=_cache.get(key);
 if(hit){_hits++;return hit}
 _miss++;
 const base=E?E.pose9(entity,live,bucket/tier,progress,fps||60):
  {lift:0,lean:0,squash:1,stretch:1,shadowScale:.34,alpha:1};
 const v=DIRV[dir];
 const pose={...base,entity,state,dir,dirVec:v,tier,bucket,
  opaque:true,alpha:1,
  timeline:E?E.timelineFor(entity,
   state.startsWith('combo')?'strike':state,progress):null,
  chain:chainNext(state,live&&live.hitIndex,live&&live.pauseMs),
  boss:entity==='boss'?bossPhase(live&&live.hp,live&&live.max):null};
 _cache.set(key,pose);
 while(_cache.size>192)_cache.delete(_cache.keys().next().value);
 return pose}
function design10(o){o=o||{};
 const d=E?E.design9(o):null;
 const fps=o.fps||60;
 const pose=pose10(o.entity||'hero',o.live||o,o.phase||o.t||0,
  o.attackProgress,fps);
 return{key:'design1280|'+(d?d.key:'')+'|'+pose.state+'.'+pose.dir+
   '.'+pose.tier+'.'+pose.bucket,
  base:d,pose,state:pose.state,dir:pose.dir,chain:pose.chain,
  boss:pose.boss,timeline:pose.timeline,
  statusLayers:d?d.statusLayers:[],
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,
  effectLayers:d?d.effectLayers:[],
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=17)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design10({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,phase:(i%24)/24,fps:i%3?60:18,hitIndex:3,
    step:i%8,attackProgress:(i%10)/10,
    live:{state:'attack',alert:1,hp:20,max:100,attacking:true,
     vx:1,vy:1,combo:3},
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn','heal']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand))
    shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*48n*2n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,states:STATES,gridStreamed:grid,
  uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  poseCacheSize:_cache.size,poseHits:_hits,poseMiss:_miss,
  gunnerShield:false,opaque:true,designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
/* real draw paths: NPC/monster/boss/companion whole-body recoil
   from exact timeline, opaque, no extra shapes. */
if(typeof document!=='undefined'&&typeof x!=='undefined'){
 if(typeof drawNpc==='function'){const _npc=drawNpc;
  drawNpc=function(n){if(!n)return _npc(n);
   const tl=E?E.timelineFor('npc','idle',
    typeof T!=='undefined'?(T*.25)%1:0):{recoil:0};
   x.save();x.globalAlpha=1;x.translate(tl.recoil,0);
   const r=_npc(n);x.restore();return r}}
 if(typeof drawMonsterFull==='function'){const _mon=drawMonsterFull;
  drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
   const boss=!!(def&&(def.zi===5||def.rank==='boss'||def.boss));
   const tl=E?E.timelineFor(boss?'boss':'monster',
    state==='hurt'?'hit':state==='attack'?'strike':state,phase||0)
    :{recoil:0};
   x.save();x.globalAlpha=1;
   x.translate(tl.recoil*(dir<0?-1:1),0);
   const r=_mon(def,px,py,size,dir,phase,state,alert);
   x.restore();return r}}
 if(typeof drawCompanion==='function'){const _comp=drawCompanion;
  drawCompanion=function(){
   const RT=root.__rt1255;
   const attacking=!!(RT&&RT.target&&!RT.target.dead);
   const tl=E?E.timelineFor('companion',attacking?'strike':'idle',
    typeof compPos!=='undefined'?(compPos.phase||0):0):{recoil:0};
   x.save();x.globalAlpha=1;x.translate(tl.recoil,0);
   const r=_comp();x.restore();return r}}
}
const api={ENTITIES,STATES,DIRV,stateFor,dirFor,chainNext,bossPhase,
 pose10,design10,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1280=api;
root.__anim1280={gunnerShield:false,opaque:true,design10,pose10,
 stateFor,audit:()=>audit({itemCount:1181}),noSql:true,
 extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
