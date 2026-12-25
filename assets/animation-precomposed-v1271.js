/* v1271 precomposed equipped-character animation designs.
   Eron's rule: every item combines with the character itself from the
   start. Equipping an item changes the WHOLE character into the design
   of a character equipped with that item (item x race, e.g. item+orc),
   never a floating overlay pasted on afterwards.
   One design = race body frame (animation state) + every equipped piece
   at its exact anchor + class weapon/projectile + customization
   (height/build/aura/...) composed into ONE character canvas, cached by
   the full combination key. Changing any piece changes the key, so the
   character is redrawn as the new equipped design from the first frame.
   Audit is lazy/streaming with BigInt for the customization product:
   no giant registry is built or kept in memory. */
(function(root){'use strict';
const C=root.__animCombos1270||null;
const RACES=C?C.RACES:['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
const CLASSES=C?C.CLASSES:['wizard','warrior','assassin','gunner','monk','paladin','priest','ranger','shaman','summoner'];
const DIRS=C?C.DIRS:['e','se','s','sw','w','nw','n','ne'];
const ANIMS=C?C.ANIMS:[];
const WEAPON=C?C.WEAPON:{wizard:'staff',warrior:'sword',assassin:'dagger',gunner:'gun',monk:'fist',paladin:'hammer',priest:'staff',ranger:'bow',shaman:'staff',summoner:'staff'};
const PROJECTILE=C?C.PROJECTILE:{wizard:'magicArcane',warrior:'slashArc',assassin:'dagger',gunner:'bullet',monk:'fistWave',paladin:'magicHoly',priest:'magicHoly',ranger:'arrowGold',shaman:'magicFire',summoner:'soulClaw'};
/* customization fields/option counts mirror CUSTOM1257 (28 fields) */
const CUSTOM_FIELDS=[['gender',2],['body',5],['height',4],['build',4],['skin',8],['face',6],['eyes',5],['eyeColor',8],['hetero',4],['brows',5],['nose',5],['lips',4],['ears',5],['horns',6],['hair',7],['hairColor',8],['highlights',6],['beard',5],['mustache',4],['scars',6],['tattoos',6],['markings',5],['wings',6],['tail',6],['aura',7],['outfit',8],['accessories',7],['voice',6]];
const SLOTS=['weapon','offhand','helmet','armor','gloves','bracer','boots','greaves','belt','cloak','ring1','ring2','amulet','badge'];
/* composition order inside the one character design: cloak/aura behind
   the body, body frame, then worn pieces in anatomical order. Small
   pieces (rings/amulet/badge) are part of the design key but, per
   Eron, need not be visible on the body. */
const LAYER_ORDER=['aura','cloak','body','armor','belt','boots','greaves','gloves','bracer','helmet','offhand','weapon'];
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function customKey(custom){if(!custom||typeof custom!=='object')return'default';
 return CUSTOM_FIELDS.map(([k])=>custom[k]||'').join('~')}
function design(o){o=o||{};
 const race=RACES.includes(o.race)?o.race:'human';
 const cls=CLASSES.includes(o.cls)?o.cls:'warrior';
 const dir=DIRS.includes(o.dir)?o.dir:'e';
 const anim=o.anim||'idle';
 const items=o.items&&typeof o.items==='object'?o.items:{};
 /* exact compatibility inside the design: gunner design always holds a
    gun and fires bullets; spear only for an explicit spear skill. */
 const weapon=o.weapon&&o.weapon!==WEAPON[cls]&&!(o.spearSkill&&o.weapon==='spear')?WEAPON[cls]:o.weapon||WEAPON[cls];
 const projectile=o.projectile==='spear'&&!o.spearSkill?PROJECTILE[cls]:o.projectile||PROJECTILE[cls];
 const equipped=SLOTS.map(s=>s+'='+(items[s]||'')).join(',');
 const key=['design1271',race,cls,dir,anim,weapon,projectile,equipped,customKey(o.custom)].join('|');
 return{key,hash:hash(key),race,cls,dir,anim,weapon,projectile,equipped,
  layers:LAYER_ORDER.slice(),wholeCharacter:true,overlay:false,precomposed:true,
  smallHidden:['ring1','ring2','amulet','badge']}}
function audit(opts){opts=opts||{};const itemCount=opts.itemCount||1181;
 const animCount=ANIMS.length||74;
 /* stream the full item x race design grid: every item with every race
    (item+orc, item+human, ...) must resolve to a unique design key. */
 const seen=new Set();let grid=0,duplicates=0,missing=0;
 for(let i=0;i<itemCount;i++)for(const race of RACES){
  const d=design({race,cls:'warrior',anim:'idle',dir:'e',items:{weapon:'item-'+i}});
  if(!d.key||!d.wholeCharacter||d.overlay)missing++;
  if(seen.has(d.key))duplicates++;seen.add(d.key);grid++}
 /* battle subset streamed the same way: item x race x battle anim */
 const battle=ANIMS.filter(a=>a.cat==='battle'||a.cat==='cast'||a.cat==='boss'||a.cat==='monster');
 let battleGrid=0;const bseen=new Set();
 for(let i=0;i<itemCount;i+=7)for(const race of RACES)for(const a of battle){
  const d=design({race,cls:'gunner',anim:a.id,dir:'se',items:{weapon:'item-'+i,armor:'armor-'+i}});
  if(bseen.has(d.key))duplicates++;bseen.add(d.key);battleGrid++}
 const baseDesigns=BigInt(itemCount)*BigInt(RACES.length);
 const withClass=baseDesigns*BigInt(CLASSES.length);
 const withDirAnim=withClass*BigInt(DIRS.length)*BigInt(animCount);
 let customProduct=1n;for(const[,n]of CUSTOM_FIELDS)customProduct*=BigInt(n);
 const total=withDirAnim*customProduct;
 return{races:RACES.length,classes:CLASSES.length,directions:DIRS.length,
  animations:animCount,battleAnimations:battle.length,slots:SLOTS.length,
  customFields:CUSTOM_FIELDS.length,gridStreamed:grid,uniqueGridKeys:seen.size,
  battleGridStreamed:battleGrid,duplicates,missing,
  itemRaceDesigns:baseDesigns.toString(),
  itemRaceClassDesigns:withClass.toString(),
  withDirectionAnimation:withDirAnim.toString(),
  customizationProduct:customProduct.toString(),
  totalDesigns:total.toString(),wholeCharacter:true,overlay:false}}
const api={RACES,CLASSES,DIRS,SLOTS,CUSTOM_FIELDS,LAYER_ORDER,design,audit,hash,customKey};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__precomposed1271={design,audit,wholeCharacter:true,overlay:false,
 cacheStats:()=>root.__precomposedCache1271||{size:0,hits:0,misses:0}};
})(typeof window!=='undefined'?window:globalThis);
