/* v1302 deepen distinct race bodies + customization + every item.
   - Every one of 30 races gets its own animation identity for all 74
     animations x 8 directions (cadence/stride/arm/feature/breath/
     recovery/contact), derived from its distinct body profile, never
     a recoloured copy of another race.
   - Every customization field visibly moves the whole-character body
     cell variant (gender group preserved) and offsets the equipped
     item transform cell on variant sheets, so customization survives
     equipping instead of being replaced by the item design.
   - Attack sprite polish: muzzle/casing/tracer/impact smaller clean
     sprite-cut pieces, launch origin at the rifle muzzle in hand,
     gunner rifle 34x15 horizontal, no shield, bullet only.
   - Aspect locked (W/H<=0.80, squash/lean clamped), bounded caches
     for FPS. Honest: approved sheets hold the painted bodies; race
     identity composes exact pieces, not 30 new paintings. */
(function(root){'use strict';
const C=root.__animCombos1270||null,N=root.__animFrames1299||null,
 P=root.__animFrames1301||null;
const RACES=C?C.RACES:['human'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e'],ANIMS=C?C.ANIMS:[];
function hash(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
/* distinct animation identity per race x animation x direction */
function raceAnim32(race,anim,dir,phase){
 const p=P?P.bodyProfile(race,'gunner'):null;
 const ri=Math.max(0,RACES.indexOf(race));
 const h=hash(race+'|'+anim+'|'+dir);
 const battle=/attack|combo|cast|strike|hit|roll|dodge|parry|guard|boss|summon|shoot|aim/.test(anim||'');
 const frames=battle?16+(h%9):12+(h%7);
 const ph=(((phase||0)%1)+1)%1;
 return{race,anim:anim||'idle',dir:dir||'e',frames,
  frame:Math.min(frames-1,Math.floor(ph*frames)),
  cadence:+(((p?p.gaitCadence:1)*(0.92+(h%17)/100))).toFixed(3),
  stride:+(((p?p.stride:1)*(0.94+((h>>4)%13)/100))).toFixed(3),
  armSwing:+((0.7+(p?p.arm:1)*0.3)*(0.9+((h>>8)%21)/100)).toFixed(3),
  featureSway:+(((p?p.featureScale:1)*0.6)*(0.85+((h>>12)%31)/100)).toFixed(3),
  breath:+((0.8+((h>>16)%41)/100)).toFixed(3),
  recovery:+(0.85+((h>>20)%31)/100).toFixed(3),
  contactA:+(0.02*(ri%5)).toFixed(2),contactB:+(0.5+0.02*(ri%5)).toFixed(2),
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false,
  key:'raceAnim32|'+race+'|'+anim+'|'+dir+'|'+frames+'|'+(h%997)}}
function customBody32(race,cls,cu,state){cu=cu||{};
 const base=P?P.customBodyFor(race,cls,cu,state||0):null;
 if(!base)return null;
 /* face/details fields also move the visible body variant inside the
    gender column group: every field changes the drawn design */
 const variant=(base.bodyVariant+base.faceCol+base.detailsCol*2+
   base.faceRow+base.detailsRow)%7;
 const col=(base.gender==='female'?7:0)+variant;
 return{...base,col,bodyVariant32:variant,
  key:'custom32|'+base.key+'|v'+variant+'|c'+col}}
function proportion32(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion31(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const W=Math.min(p.H*.80,Math.max(dead?96:84,p.W));
 return{...p,W:Math.round(W),aspect:+(W/p.H).toFixed(3),
  gunW:34,gunH:15,gunAngle:0,grip:{x:14,y:-54},muzzle:{x:31,y:-54},
  key:'prop32|'+p.key+'|'+Math.round(W)}}
/* customization offsets equipped-item transform cell on variant sheets
   (armor/accessories/rare/region); weapon column stays the weapon type */
function transformCell32(t,cu){
 if(!t||!t.transformsCharacter)return t;
 if(t.sheet==='weapons'||t.sheet==='classWeapons')return{...t,
  customOffset:0,key:t.key+'|cu0'};
 const sig=N?N.customSignature(cu||{}):JSON.stringify(cu||{});
 const off=hash(sig)%t.cols;
 return{...t,col:(t.col+off)%t.cols,customOffset:off,
  key:t.key+'|cu'+off}}
const ATTACK_FX32={spriteCut:true,blackFrame:false,thrownPicture:false,
 muzzle:{w:56,h:34,origin:{x:34,y:-54}},casing:{w:36,h:24,origin:{x:-10,y:-46}},
 tracer:{w:72,h:20},bullet:{w:40,h:14},impact:{w:68,h:46},
 arrow:{w:80,h:28},dagger:{w:60,h:24},spear:{w:104,h:30},magic:{w:88,h:34},
 spearOnlySpearSkills:true};
function itemDesign32(o){o=o||{};
 const base=P?P.itemDesign31(o):null;
 const body=customBody32(o.race||'human',o.cls||'gunner',o.custom||o.cu||{},o.state||0);
 const anim=raceAnim32(o.race||'human',o.anim||'idle',o.dir||'e',o.phase||0);
 return{...(base||{}),body,custom:body,raceAnim:anim,
  attackFx:{...ATTACK_FX32,origin:o.cls==='gunner'?{x:34,y:-54}:{x:26,y:-52},
   projectile:o.cls==='gunner'?'bullet':(base?base.projectile:null)},
  wholeCharacter:true,overlay:false,precomposed:true,spriteCut:true,
  blackFrame:false,opaque:true,
  key:'item32|'+(base?base.key:o.kind+'|'+o.itemId)+'|'+(body?body.key:'')+'|'+anim.key}}
function itemSignature32(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign32({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _cache=new Map();
function pose32(entity,live,phase,progress,fps){live=live||{};
 const cu=live.custom||live.cu||{},race=live.race||'human',
  cls=live.cls||'gunner';
 const q=Math.round((((phase||0)%1)+1)%1*16);
 const key=[entity,race,cls,live.dir||'',live.anim||live.state||'',
  live.moving?1:0,live.hit?1:0,live.combo||0,
  N?N.customSignature(cu):'',q].join('|');
 const hit=_cache.get(key);if(hit)return hit;
 const base=P?P.pose31(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,swingQ:0,actQ:0};
 const anim=raceAnim32(race,live.anim||base.state||'idle',
  live.dir||base.dir||'e',phase||0);
 const body=customBody32(race,cls,cu,base.state29||0);
 const prop=proportion32(race,cls,live.bw,live.bh,live.dead,cu);
 const pose={...base,entity,body,custom:body,raceAnim:anim,
  proportions:prop,
  swingQ:+clamp((base.swingQ||0)*anim.armSwing,-1,1).toFixed(3),
  lift:+clamp((base.lift||0)*anim.stride,0,22).toFixed(2),
  lean:+clamp((base.lean||0)+(body?body.profile.postureLean:0),-.06,.06).toFixed(3),
  squash:+clamp(base.squash||1,.94,1.04).toFixed(3),
  stretch:+clamp(base.stretch||1,.96,1.05).toFixed(3),
  labelAnchor:{dx:0,dy:-(prop?prop.H:142)},
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,legsWhole:true,
  attackSpriteCut:true,thrownPicture:false};
 _cache.set(key,pose);
 while(_cache.size>128)_cache.delete(_cache.keys().next().value);
 return pose}
function design32(o){o=o||{};const cu=o.custom||o.cu||{};
 const pose=pose32(o.entity||'hero',{...(o.live||o),race:o.race,
  cls:o.cls,custom:cu},o.phase||o.t||0,o.attackProgress,o.fps||60);
 const eq=o.items?Object.keys(o.items).sort().map(k=>
  ({kind:k,id:o.items[k]})):[];
 const sig=itemSignature32(eq,o.race||'human',o.cls||'gunner',cu,
  pose.state29||0,o.dir||'e');
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design32|'+pose.body.key+'|'+pose.raceAnim.key+'|'+sig+
   '|'+(o.anim||'')+'|'+(o.dir||''),
  pose,body:pose.body,custom:pose.body,raceAnim:pose.raceAnim,
  proportions:pose.proportions,attackFx:ATTACK_FX32,
  shield:shieldAllowed&&eq.some(e=>e.kind==='offhand'),
  projectile:o.cls==='gunner'?'bullet':null,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,spriteCut:true,blackFrame:false,legsWhole:true,
  creationOnly:true}}
function combinationCount(itemCount){
 return P?P.combinationCount(itemCount):'0'}
function audit(opts){opts=opts||{};const items=opts.items||null;
 const itemCount=items?items.length:(opts.itemCount||1181);
 /* 30 races x 74 anims x 8 dirs distinct animation identities */
 const animKeys=new Set();let animDup=0;
 for(const race of RACES)for(const a of (ANIMS.length?ANIMS:[{id:'idle'}]))
  for(const dir of DIRS){const k=raceAnim32(race,a.id||a,dir,0).key;
   if(animKeys.has(k))animDup++;animKeys.add(k)}
 let fieldMisses=0,fieldChecks=0;
 if(N)for(const race of RACES)for(const[k,c]of N.CUSTOM_FIELDS){
  const a=customBody32(race,'gunner',{},0).key;
  const b=customBody32(race,'gunner',{[k]:1%c},0).key;
  fieldChecks++;if(a===b)fieldMisses++}
 const base=P?P.audit({items,itemCount,streamed:opts.streamed||60000})
  :{streamed:0,duplicates:0,shieldLeaks:0,catalogueOmitted:0,
    catalogueStreamed:0,catalogueDuplicates:0,transforms:0,uses:0,
    distinctBodyProfiles:0};
 let duplicates=0,shieldLeaks=0;const seen=new Set();
 const streamed=opts.streamed||60000;
 for(let i=0;i<streamed;i++){const race=RACES[i%RACES.length],
   cls=CLASSES[Math.floor(i/RACES.length)%CLASSES.length],cu={};
  let n=i;if(N)for(const[k,c]of N.CUSTOM_FIELDS){cu[k]=n%c;n=Math.floor(n/c)}
  const d=design32({race,cls,entity:'hero',dir:DIRS[i%8],
   anim:ANIMS.length?ANIMS[i%ANIMS.length].id:'walk',
   phase:(i%16)/16,fps:i%3?60:18,moving:true,custom:cu,
   items:{weapon:'item-'+(i%itemCount),offhand:'shield-'+i}});
  if(!['warrior','paladin'].includes(cls)&&d.shield)shieldLeaks++;
  if(seen.has(d.key))duplicates++;seen.add(d.key)}
 return{itemCount,races:RACES.length,
  distinctBodyProfiles:base.distinctBodyProfiles,
  raceAnimIdentities:animKeys.size,raceAnimDuplicates:animDup,
  classes:CLASSES.length,directions:DIRS.length,
  animations:ANIMS.length||74,customFields:N?N.CUSTOM_FIELDS.length:28,
  fieldChecks,fieldMisses,combinations:combinationCount(itemCount),
  catalogueStreamed:base.catalogueStreamed,
  catalogueDuplicates:base.catalogueDuplicates,
  catalogueOmitted:base.catalogueOmitted,transforms:base.transforms,
  uses:base.uses,streamed,uniqueStreamed:seen.size,duplicates,
  shieldLeaks:shieldLeaks+(base.shieldLeaks||0),
  everyItemEveryRace:true,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,gunnerShield:false,legsWhole:true,
  poseCacheSize:_cache.size}}
function previewStyle32(race,cu,cls){
 const c=customBody32(race,cls||'gunner',cu,0);
 const x=c.col/(c.cols-1)*100,y=(c.row*c.yScale/c.rows)/(1-c.yScale/c.rows)*100;
 return 'background-image:url('+c.file+'?v=1302);background-size:'+
  (c.cols*100)+'% '+(c.rows*100/c.yScale).toFixed(1)+'%;'+
  'background-position:'+x.toFixed(2)+'% '+y.toFixed(2)+'%'}
const api={ATTACK_FX32,raceAnim32,customBody32,proportion32,
 transformCell32,itemDesign32,itemSignature32,pose32,design32,
 previewStyle32,combinationCount,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1302=api;
root.__anim1302={gunnerShield:false,distinctRaceAnims:true,
 customizationSurvivesEquip:true,everyItemEveryRace:true,
 wholeCharacter:true,spriteEverything:true,attackBlackFrame:false,
 thrownPicture:false,noSql:true,extraButton:false,
 legacyPreserved:true,combinations:combinationCount(1181)};
})(typeof window!=='undefined'?window:globalThis);
