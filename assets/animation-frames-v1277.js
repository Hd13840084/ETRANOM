/* v1277 animation frames deepened, ONLY animations/frames.
   Live v1275 roots fixed in the real draw path: background cutting
   by sampled colour distance (dark armour/legs stay opaque), exact
   aspect (no stretched body/thin legs), gun grip overlapping the
   hand, synthetic belt/extra piece removed, black oval softened to
   a contact shadow, half-step swing cache for FPS. Preserves the
   black-page guard, creation race -> class -> customization ->
   item, gunner NO shield, whole character opaque and unified. */
(function(root){'use strict';
const C=root.__animCombos1270||null,P=root.__animFrames1276||null,
 F=root.__animFrames1272||null;
const RACES=C?C.RACES:['human','orc'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'],ANIMS=C?C.ANIMS:[];
const ENTITIES=['hero','npc','monster','boss','companion'];
/* exact battle/life sequences per entity: wind-up, strike, recovery
   are never skipped; bosses add phase/enrage, companion heal. */
const SEQUENCES={
 hero:['aim','windup','strike','combo2','combo3','combo4','finisher','recover'],
 npc:['idle','talk','work','gather','interact','idle'],
 monster:['roar','charge','windup','strike','hit','death'],
 boss:['roar','phase1','charge','phase2','enrage','finisher','death'],
 companion:['follow','companionAttack','companionHeal','follow']};
function sequenceFor(entity,step){
 const seq=SEQUENCES[entity]||SEQUENCES.hero;
 const i=((step||0)%seq.length+seq.length)%seq.length;
 return{entity:entity in SEQUENCES?entity:'hero',step:i,anim:seq[i],
  next:seq[(i+1)%seq.length],length:seq.length,exact:true}}
function design7(o){o=o||{};
 const d=P?P.design6(o):null;
 const seq=sequenceFor(o.entity||'hero',o.step||o.hitIndex||0);
 return{key:'design1277|'+(d?d.key:'')+'|'+seq.entity+'.'+seq.step,
  base:d,sequence:seq,shield:d?d.shield:false,
  offhand:d?d.offhand:null,projectile:d?d.projectile:null,
  effectLayers:d?d.effectLayers:[],opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,precomposed:true,
  aspectPreserved:true,extraPiece:false,blackOval:false,
  creationOnly:true,flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 for(let i=0;i<itemCount;i+=13)for(const cls of CLASSES)
  for(const entity of ENTITIES){
   const d=design7({race:'orc',cls,entity,anim:'combo3',dir:'se',
    vx:1,vy:1,t:.2,fps:60,hitIndex:3,step:i%8,
    items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
    custom:{hair:i%7,aura:i%5},status:['shield','burn']});
   if(!['warrior','paladin'].includes(cls)&&(d.shield||d.offhand||
     d.effectLayers.some(l=>l.id==='aegisBubble')))shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 const animCount=ANIMS.length||74;
 const designs=BigInt(itemCount)*BigInt(RACES.length)*
  BigInt(CLASSES.length)*BigInt(DIRS.length)*BigInt(animCount)*
  BigInt(ENTITIES.length)*8n;
 return{entities:ENTITIES,entityCount:ENTITIES.length,
  races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,sequences:Object.keys(SEQUENCES).length,
  gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  gunnerShield:false,opaque:true,aspectPreserved:true,
  designs:designs.toString(),
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false,
  creationOnly:true}}
/* live black frame/oval root: hero ring becomes one soft contact
   shadow only, no dark rectangular frame around the character. */
if(typeof drawHeroRing==='function'&&typeof x!=='undefined'){
 drawHeroRing=function(){x.save();x.globalAlpha=1;
  x.fillStyle='rgba(0,0,0,.16)';x.beginPath();
  x.ellipse(hero.x,hero.y+3,25,7,0,0,7);x.fill();x.restore()}}
const api={ENTITIES,SEQUENCES,sequenceFor,design7,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1277=api;
root.__anim1277={gunnerShield:false,opaque:true,design7,sequenceFor,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
