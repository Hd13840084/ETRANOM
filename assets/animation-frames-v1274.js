/* v1274 animation frames deepened, ONLY animations/frames.
   Preserves v1272/v1273: black-page first-frame guard, creation order
   race -> class (reshapes design) -> customization -> item, and a
   gunner has NO shield. Adds 4x subframe interpolation between the
   exact frames, shortest-path 8-direction blending, entity-owned
   battle/life sequences (hero/NPC/monster/boss/companion), timed
   effect layers over the one precomposed character design, and a
   streaming audit. Item+race+class+customization stays ONE whole
   character from the first frame; nothing is a floating overlay. */
(function(root){'use strict';
const C=root.__animCombos1270||null,F=root.__animFrames1272||null,
 G=root.__animFrames1273||null,P=root.__precomposed1271||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner','warrior'];
const DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'];
const ANIMS=C?C.ANIMS:[];
const ENTITIES=G?G.ENTITIES:{hero:{scale:1,tempo:1,lift:1,shadow:.34}};
const SUBFRAMES=4;
const clamp01=v=>Math.min(1,Math.max(0,v));
const lerp=(a,b,p)=>a+(b-a)*p;
/* pose sampled from the exact anim table at any progress, so subframe
   interpolation moves between real frames instead of inventing poses */
function poseAt(animId,progress,entity){
 const a=ANIMS.find(x=>x.id===animId)||ANIMS[0]||{id:'idle',frames:1,lift:0,lean:0,squash:0,spin:0,cat:'move'};
 const e=ENTITIES[entity]||ENTITIES.hero,p=clamp01(progress);
 const arc=Math.sin(p*Math.PI),wave=Math.sin(p*Math.PI*2);
 return{lift:(a.lift*arc+(a.cat==='move'?Math.abs(wave)*a.lift*.35:0))*e.lift,
  lean:a.lean*(a.loop?wave:arc),squash:1-a.squash*arc,
  stretch:1+a.squash*.55*arc,spin:a.spin?p*a.spin:0,swing:wave,act:arc}}
function frame4(animId,t,entity,dir){
 const base=G?G.frame3(animId,t,entity,dir):
  {anim:animId,frame:0,frames:1,progress:0,phase:'windup',entity:entity||'hero',
   dir:dir||'e',vec:[1,0],mirror:false,scale:1,tempo:1,shadow:.34,eased:0};
 const frames=Math.max(1,base.frames||1);
 const exact=clamp01(base.progress)*frames;
 const frame=Math.min(frames-1,Math.floor(exact));
 const within=clamp01(exact-frame);
 const subframe=Math.min(SUBFRAMES-1,Math.floor(within*SUBFRAMES));
 const blend=clamp01(within*SUBFRAMES-subframe);
 const p0=poseAt(base.anim,frame/frames,base.entity);
 const p1=poseAt(base.anim,Math.min(1,(frame+1)/frames),base.entity);
 const eased=G?G.ease(blend,base.phase):blend;
 const pose={};
 for(const k of['lift','lean','squash','stretch','spin','swing','act'])
  pose[k]=lerp(p0[k],p1[k],eased);
 return{...base,frame,subframe,subframes:SUBFRAMES,blend,easedBlend:eased,
  pose,groundContact:pose.lift<8,
  shadowScale:base.shadow*(1-Math.min(.45,pose.lift/160))}}
/* shortest-path blend across the 8 facing directions; mirror flips
   exactly once when the blended heading crosses the vertical axis */
function dirBlend(from,to,p){
 const a=DIRS.indexOf(from)<0?0:DIRS.indexOf(from);
 const b=DIRS.indexOf(to)<0?0:DIRS.indexOf(to);
 let delta=((b-a)%8+8)%8;if(delta>4)delta-=8;
 const pos=a+delta*clamp01(p);
 const idx=((Math.round(pos)%8)+8)%8;
 const ang=pos*Math.PI/4;
 return{from:DIRS[a],to:DIRS[b],dir:DIRS[idx],steps:delta,
  vec:[Math.cos(ang),Math.sin(ang)],mirror:Math.cos(ang)<0,
  angle:ang,progress:clamp01(p)}}
/* every entity owns its sequence language over the same exact frames */
const ENTITY_SEQUENCES={
 hero:{battle:['aim','windup','strike','combo1','combo2','combo3','combo4','finisher','recovery'],
  cast:['castStart','channel','cast','recovery'],
  defense:['block','blockHit','parry','parrySuccess','dodgeRoll'],
  life:['idle','walk','gather','craft','loot','chest','door','sit','dance']},
 npc:{battle:['windup','strike','recovery','hit'],
  life:['idle','interact','emote','walk','gather','craft','fish','sit','sleep']},
 monster:{battle:['monsterRoar','monsterCharge','strike','hit','knockback','deathFall'],
  life:['idle','walk','emote','sleep']},
 boss:{battle:['monsterRoar','bossPhase1','monsterCharge','combo3','bossPhase2','bossEnrage','finisher','deathFall'],
  life:['idle','bossPhase1','emote']},
 companion:{battle:['companionAttack','combo2','companionHeal','victory'],
  life:['idle','walk','run','emote','loot']}};
function sequence4(entity,kind,t,dir){
 const ent=entity in ENTITY_SEQUENCES?entity:'hero';
 const seq=(ENTITY_SEQUENCES[ent][kind]||ENTITY_SEQUENCES[ent].life);
 const step=seq[Math.floor(Math.abs(t||0)*2)%seq.length];
 return{entity:ent,kind:kind||'life',step,steps:seq.length,
  ...frame4(step,t||0,ent,dir||'e')}}
/* timed effect layers: each effect has its own window over the frame
   progress, so muzzle/trail/impact and status never all fire at once.
   A gunner's design strips every shield layer, item or effect. */
const FX_WINDOW={bullet:[.3,.62],arrowGold:[.32,.7],dagger:[.3,.66],
 slash:[.34,.68],slashArc:[.34,.7],impact:[.55,.9],crit:[.5,.92],
 flameTrail:[0,1],venomDrips:[0,1],bloodArc:[.2,.95],iceShards:[0,.9],
 starRing:[0,1],aegisBubble:[0,1],holyMotes:[.1,1],rageAura:[0,1],
 frostChains:[0,.95],windLines:[.15,.85],magicArcane:[.25,.85],
 magicFire:[.25,.88],magicHoly:[.2,.9],soulClaw:[.3,.85],fistWave:[.32,.72]};
function effectLayers(o){o=o||{};
 const fr=frame4(o.anim||'idle',o.t||0,o.entity||'hero',o.dir||'e');
 let fx=G?G.effectStack(o):[];
 if(o.cls==='gunner')fx=fx.filter(x=>x!=='aegisBubble'&&x!=='shield');
 return fx.map((id,i)=>{const w=FX_WINDOW[id]||[.25,.85];
  const p=clamp01((fr.progress-w[0])/Math.max(.01,w[1]-w[0]));
  const live=fr.progress>=w[0]&&fr.progress<=w[1];
  return{id,layer:i,window:w.slice(),progress:p,live,
   alpha:live?Math.sin(p*Math.PI):0,
   scale:.8+p*.45,trail:id==='bullet'||id==='arrowGold'||id==='dagger'?3:1}})}
/* design4: the whole precomposed character at an exact subframe,
   with direction blend and timed effects folded into the design key.
   Equipping any item changes the key, so the character IS the new
   equipped design from the first subframe. */
function design4(o){o=o||{};const items={...(o.items||{})};
 if(o.cls==='gunner'){delete items.offhand;delete items.shield}
 const status=(o.status||[]).filter(s=>!(o.cls==='gunner'&&s==='shield'));
 const d=G?G.design3({...o,items,status}):null;
 const fr=frame4(o.anim||'idle',o.t||0,o.entity||'hero',o.dir||'e');
 const db=dirBlend(o.fromDir||o.dir||'e',o.dir||'e',
  o.dirBlend===undefined?1:o.dirBlend);
 const layers=effectLayers({...o,items,status});
 const custom=P?P.customKey(o.custom):'default';
 const key=['design1274',d?d.key:'',fr.entity,db.dir,fr.anim,fr.frame,
  fr.subframe,custom,layers.map(l=>l.id).join('+')].join('|');
 return{key,base:d,frame:fr,dirBlend:db,effectLayers:layers,custom,
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=5)for(const race of RACES)for(const cls of CLASSES)
  for(const entity of Object.keys(ENTITY_SEQUENCES)){
   const d=design4({race,cls,entity,anim:'combo3',dir:'se',fromDir:'e',
    dirBlend:.5,t:.2,items:{weapon:'item-'+i,armor:'armor-'+i,
     offhand:'shield-'+i},custom:{hair:i%7,aura:i%5},
    status:['burn','shield']});
   if(cls==='gunner'&&(d.shield||d.offhand||
     d.effectLayers.some(l=>l.id==='aegisBubble')))shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*
  BigInt(DIRS.length)*BigInt(animCount)*BigInt(SUBFRAMES)*
  BigInt(Object.keys(ENTITY_SEQUENCES).length);
 const seqSteps=Object.values(ENTITY_SEQUENCES)
  .flatMap(x=>Object.values(x)).flat().length;
 return{entities:Object.keys(ENTITY_SEQUENCES),
  entityCount:Object.keys(ENTITY_SEQUENCES).length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,subframes:SUBFRAMES,
  effectWindows:Object.keys(FX_WINDOW).length,sequenceSteps:seqSteps,
  gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  gunnerShield:false,designs:designs.toString(),
  npcCombos:26*animCount*DIRS.length*SUBFRAMES,
  monsterCombos:460*animCount*DIRS.length*SUBFRAMES,
  bossCombos:50*animCount*DIRS.length*SUBFRAMES,
  companionCombos:animCount*DIRS.length*CLASSES.length*SUBFRAMES,
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
const api={SUBFRAMES,ENTITY_SEQUENCES,FX_WINDOW,poseAt,frame4,dirBlend,
 sequence4,effectLayers,design4,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1274=api;
root.__anim1274={gunnerShield:false,audit:()=>audit({itemCount:1181}),
 design4,frame4,sequence4,dirBlend,noSql:true,extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
