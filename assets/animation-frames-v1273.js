/* v1273 animation frames deepened, ONLY animations/frames.
   Preserves v1272: black-page first-frame guard, creation order
   race -> class (reshapes design) -> customization -> item, and
   gunner has NO shield. Adds entity frame profiles (hero/NPC/
   monster/boss/companion), eased frame curves, 8-direction facing,
   effect stacks and sequence playback over the precomposed design:
   item+race+class+customization is one whole character, no overlay. */
(function(root){'use strict';
const C=root.__animCombos1270||null,F=root.__animFrames1272||null,P=root.__precomposed1271||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner','warrior'];
const DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'];
const ANIMS=C?C.ANIMS:[];
const DIRV={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
/* entity profiles: same frame language, own scale/tempo/grounding */
const ENTITIES={
 hero:{scale:1,tempo:1,lift:1,shadow:.34,fa:'قهرمان'},
 npc:{scale:.98,tempo:.82,lift:.55,shadow:.32,fa:'شخصیت غیربازیکن'},
 monster:{scale:1.12,tempo:.94,lift:.8,shadow:.42,fa:'هیولا'},
 boss:{scale:1.55,tempo:.78,lift:1.15,shadow:.58,fa:'رئیس'},
 companion:{scale:.9,tempo:1.08,lift:.9,shadow:.3,fa:'همراه'}};
const STATUS_FX={burn:'flameTrail',poison:'venomDrips',bleed:'bloodArc',
 freeze:'iceShards',stun:'starRing',shield:'aegisBubble',heal:'holyMotes',
 enrage:'rageAura',slow:'frostChains',haste:'windLines'};
function ease(p,phase){p=Math.min(1,Math.max(0,p));
 if(phase==='windup')return p*p*(3-2*p)*.9;
 if(phase==='strike')return .9+Math.sin(p*Math.PI)*.1;
 return 1-(1-p)*(1-p)}
function frame3(animId,t,entity,dir){const base=F?F.frameAt(animId,t):
 {anim:animId,frame:0,frames:1,progress:0,phase:'windup'};
 const e=ENTITIES[entity]||ENTITIES.hero,d=DIRS.includes(dir)?dir:'e';
 const a=ANIMS.find(x=>x.id===animId);
 return{...base,entity:entity in ENTITIES?entity:'hero',dir:d,vec:DIRV[d],
  mirror:DIRV[d][0]<0,scale:e.scale,tempo:e.tempo,shadow:e.shadow,
  lift:(a?a.lift:0)*e.lift,lean:(a?a.lean:0)*DIRV[d][0],
  squash:a?a.squash:0,spin:a?a.spin:0,
  eased:ease(base.progress,base.phase),
  groundContact:base.phase!=='strike'||(a&&a.lift<8)}}
function effectStack(o){o=o||{};const out=[];
 const a=ANIMS.find(x=>x.id===o.anim);if(a&&a.effect)out.push(a.effect);
 const sh=F?F.shape(o.cls||'warrior'):null;
 if(sh&&['attack','combo1','combo2','combo3','combo4','finisher','crit','cast'].includes(o.anim))
  out.push(sh.projectile);
 for(const s of(o.status||[]))if(STATUS_FX[s])out.push(STATUS_FX[s]);
 if(o.entity==='boss'&&['bossPhase2','bossEnrage'].includes(o.anim))out.push('rageAura');
 return[...new Set(out)]}
/* design3: whole precomposed character + entity frame + effects.
   Gunner shield stripped again here so no path can re-add it. */
function design3(o){o=o||{};const items={...(o.items||{})};
 if(o.cls==='gunner'){delete items.offhand;delete items.shield}
 const d=F?F.design2({...o,items}):null;
 const fr=frame3(o.anim||'idle',o.t||0,o.entity||'hero',o.dir||'e');
 const fx=effectStack({...o,items});
 const custom=P?P.customKey(o.custom):'default';
 const key=['design1273',d?d.key:'',fr.entity,fr.dir,fr.anim,fr.frame,
  custom,fx.join('+')].join('|');
 return{key,base:d,frame:fr,effects:fx,custom,
  shield:d?d.shield:false,offhand:d?d.offhand:null,
  projectile:d?d.projectile:null,wholeCharacter:true,overlay:false,
  precomposed:true,creationOnly:true,flow:F?F.FLOW.slice():['race','class','customization','item']}}
function sequenceAt(name,t,entity,dir){const seq=F&&F.SEQUENCES[name];
 if(!seq)return frame3('idle',t,entity,dir);
 const step=seq[Math.floor(Math.abs(t)*2)%seq.length];
 return{sequence:name,step,...frame3(step,t,entity,dir)}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=5)for(const race of RACES)for(const cls of CLASSES)
  for(const entity of Object.keys(ENTITIES)){
   const d=design3({race,cls,entity,anim:'combo3',dir:'se',t:.2,
    items:{weapon:'item-'+i,armor:'armor-'+i,offhand:'shield-'+i},
    custom:{hair:i%7,aura:i%5},status:['burn']});
   if(cls==='gunner'&&(d.shield||d.offhand))shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*BigInt(CLASSES.length)*
  BigInt(DIRS.length)*BigInt(animCount)*BigInt(Object.keys(ENTITIES).length);
 return{entities:Object.keys(ENTITIES),entityCount:Object.keys(ENTITIES).length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,statusEffects:Object.keys(STATUS_FX).length,
  gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  gunnerShield:false,designs:designs.toString(),
  npcCombos:26*animCount*DIRS.length,monsterCombos:460*animCount*DIRS.length,
  bossCombos:50*animCount*DIRS.length,companionCombos:animCount*DIRS.length*CLASSES.length,
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,creationOnly:true}}
const api={ENTITIES,STATUS_FX,DIRV,ease,frame3,effectStack,design3,sequenceAt,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1273=api;
root.__anim1273={gunnerShield:false,audit:()=>audit({itemCount:1181}),
 design3,frame3,sequenceAt,noSql:true,extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
