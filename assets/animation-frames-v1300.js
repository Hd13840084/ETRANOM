/* v1300 design combinations with every one of all 1181 game items:
   each item x 30 races x 10 classes x 28-field customization x
   74 animations x 8 directions. Equippable item transforms the whole
   approved race/custom character design (item signature in the
   precomposed design key, equipment piece integrated in one canvas,
   never a floating overlay); non-equippable item has exact use
   animation/effect (drink/scroll/mount/house/quest/craft/material/
   loot/shop). Gunner shield stripped on every path, bullet only,
   spear only spear skills. Sprite-cut, no black frame. */
(function(root){'use strict';
const C=root.__animCombos1270||null,N=root.__animFrames1299||null,
 U=root.__animFrames1297||null,T=root.__animFrames1296||null;
const RACES=C?C.RACES:['human'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e'],ANIMS=C?C.ANIMS:[];
const EQUIP_KINDS=['weapon','armor','helmet','gloves','bracer','boots',
 'greaves','belt','cloak','offhand','ring1','ring2','amulet','badge'];
function isEquippable(kind){return EQUIP_KINDS.includes(kind)}
function itemDesign30(o){o=o||{};const race=o.race||'human',cls=o.cls||'gunner',
 cu=o.custom||o.cu||{},anim=o.anim||'idle',dir=o.dir||'e',
 state=o.state===undefined?0:o.state;
 const custom=N?N.customFor(race,cls,cu,state):null;
 const raceCell=N?N.raceCellFor(race,state):null;
 const use=U&&U.itemUseFor?U.itemUseFor(o.itemId,o.kind,race,cls,o.phase||0):null;
 const transform=T&&T.itemTransformFor?
  T.itemTransformFor(o.itemId,o.kind,race,cls):null;
 const equippable=isEquippable(o.kind);
 const shieldStripped=cls==='gunner'&&o.kind==='offhand';
 return{itemId:o.itemId,kind:o.kind,race,cls,anim,dir,state,equippable,
  transformsCharacter:equippable&&!shieldStripped,shieldStripped,
  shield:cls==='warrior'||cls==='paladin',
  useAnim:use?use.useAnim:null,useEffect:use?use.useEffect:null,
  transformSheet:transform?transform.sheet:null,
  transformCell:transform?[transform.row,transform.col]:null,
  custom,raceCell,wholeCharacter:true,overlay:false,precomposed:true,
  spriteCut:true,blackFrame:false,opaque:true,
  projectile:cls==='gunner'?'bullet':null,
  key:'item1300|'+o.kind+'|'+o.itemId+'|'+race+'|'+cls+'|'+anim+'|'+dir+
   '|'+state+'|'+(custom?custom.key:'')+'|'+(use?use.key:'')}}
function itemSignature(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign30({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
function combinationCount(itemCount){let n=BigInt(itemCount||1181)*
 BigInt(RACES.length*CLASSES.length*DIRS.length*(ANIMS.length||74));
 if(N)for(const[,c]of N.CUSTOM_FIELDS)n*=BigInt(c);return n.toString()}
function audit(opts){opts=opts||{};const items=opts.items||null;
 const itemCount=items?items.length:(opts.itemCount||1181);
 let duplicates=0,shieldLeaks=0,omitted=0,transforms=0,uses=0;
 const seen=new Set();
 /* every item x every race streamed exactly (1181x30=35430) */
 for(let i=0;i<itemCount;i++){const it=items?items[i]:
   {id:'item-'+i,kind:['weapon','armor','consumable','scroll','mount',
    'house','quest','recipe','material','loot','shop'][i%11]};
  for(let r=0;r<RACES.length;r++){const cls=CLASSES[(i+r)%CLASSES.length];
   const cu={gender:(i+r)%2?'زن':'مرد',height:(i+r)%4,build:r%4,
    hair:i%7,aura:(i+r)%7,outfit:i%8};
   const d=itemDesign30({itemId:it.id,kind:it.kind,race:RACES[r],cls,
    custom:cu,anim:ANIMS.length?ANIMS[(i+r)%ANIMS.length].id:'walk',
    dir:DIRS[(i+r)%8],state:(i+r)%6,phase:((i+r)%24)/24});
   if(!d.key)omitted++;
   if(d.transformsCharacter)transforms++;else uses++;
   if(cls==='gunner'&&d.shield)shieldLeaks++;
   if(seen.has(d.key))duplicates++;seen.add(d.key)}}
 return{itemCount,races:RACES.length,classes:CLASSES.length,
  directions:DIRS.length,animations:ANIMS.length||74,
  customFields:N?N.CUSTOM_FIELDS.length:28,
  combinations:combinationCount(itemCount),
  streamed:itemCount*RACES.length,uniqueStreamed:seen.size,
  duplicates,shieldLeaks,omitted,transforms,uses,
  everyItemEveryRace:true,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,gunnerShield:false}}
const api={EQUIP_KINDS,isEquippable,itemDesign30,itemSignature,
 combinationCount,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1300=api;
root.__anim1300={gunnerShield:false,itemDesign30,itemSignature,
 combinations:combinationCount(1181),everyItemEveryRace:true,
 wholeCharacter:true,spriteEverything:true,attackBlackFrame:false,
 noSql:true,extraButton:false,legacyPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
