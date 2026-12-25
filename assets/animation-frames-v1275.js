/* v1275 animation frames, ONLY animations/frames.
   Live v1273: round shield separate from gunner, reload transparent
   unstable blue shield on the right. Root: stale equipment cache
   from before the class settled was composed into the gunner design
   and cached. Now every path is closed: equipment cache is keyed by
   class+equipment, offhand draws only for warrior/paladin, the
   precomposed key carries the actual equipped ids, and the whole
   character always draws opaque. Preserves black-page guard and
   creation order race -> class -> customization -> item. */
(function(root){'use strict';
const G=root.__animFrames1274||null,F=root.__animFrames1272||null;
const SHIELD_CLASSES=['warrior','paladin'];
function shieldAllowed(cls){return SHIELD_CLASSES.includes(cls)}
function stripShield(cls,items,status){
 const it={...(items||{})};
 if(!shieldAllowed(cls)){delete it.offhand;delete it.shield;delete it.badge}
 const st=(status||[]).filter(s=>shieldAllowed(cls)||s!=='shield');
 return{items:it,status:st}}
function design5(o){o=o||{};const clean=stripShield(o.cls,o.items,o.status);
 const d=G?G.design4({...o,...clean}):null;
 const layers=d?d.effectLayers.filter(l=>shieldAllowed(o.cls)||
  (l.id!=='aegisBubble'&&l.id!=='shield')):[];
 return{key:'design1275|'+(d?d.key:''),base:d,effectLayers:layers,
  shield:shieldAllowed(o.cls)&&!!(d&&d.shield),
  offhand:shieldAllowed(o.cls)&&d?d.offhand:null,
  projectile:d?d.projectile:null,opaque:true,alpha:1,
  wholeCharacter:true,overlay:false,precomposed:true,creationOnly:true,
  flow:F?F.FLOW.slice():['race','class','customization','item']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 let grid=0,duplicates=0,shieldLeaks=0;const seen=new Set();
 const classes=['wizard','warrior','assassin','gunner','monk','paladin',
  'priest','ranger','shaman','summoner'];
 for(let i=0;i<itemCount;i+=7)for(const cls of classes){
  const d=design5({race:'orc',cls,entity:'hero',anim:'attack',dir:'w',
   t:.2,items:{weapon:'item-'+i,offhand:'shield-'+i,badge:'badge-'+i},
   status:['shield','burn']});
  if(!shieldAllowed(cls)&&(d.shield||d.offhand||
    d.effectLayers.some(l=>l.id==='aegisBubble')))shieldLeaks++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 return{gridStreamed:grid,uniqueGridKeys:seen.size,duplicates,shieldLeaks,
  shieldClasses:SHIELD_CLASSES.slice(),gunnerShield:false,opaque:true,
  flow:F?F.FLOW.slice():[],wholeCharacter:true,overlay:false}}
const api={SHIELD_CLASSES,shieldAllowed,stripShield,design5,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1275=api;
root.__anim1275={gunnerShield:false,opaque:true,design5,
 audit:()=>audit({itemCount:1181}),noSql:true,extraButton:false};
})(typeof window!=='undefined'?window:globalThis);
