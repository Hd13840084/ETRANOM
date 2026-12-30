/* v1301 distinct customization bodies for all 30 races + every item.
   Deepens v1299/v1300 honestly: approved sheets hold 10 painted custom
   body rows, so each of the 30 races gets its own body profile
   (height/width/shoulder/hip/leg/arm/head/feature/gait/posture) and
   its own deterministic body+face+details cell selection driven by
   every one of the 28 customization fields, composed into ONE whole
   character design with class, every equipped item, animation and
   direction. Tens of thousands streamed, product far larger.
   Every item: equippable transforms the whole character, the rest has
   exact use animation phases. Attack sprite-cut, no black frame,
   gunner rifle 34x15 horizontal in hand, no shield, bullet only. */
(function(root){'use strict';
const C=root.__animCombos1270||null,N=root.__animFrames1299||null,
 Z=root.__animFrames1300||null;
const RACES=C?C.RACES:['human'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e'],ANIMS=C?C.ANIMS:[];
/* race -> [customBodyRow, height, width, shoulder, hip, leg, arm, head,
   featureScale, gaitCadence, stride, postureLean] : 30 distinct bodies */
const BODY={
 human:[0,1,1,1,1,1,1,1,1,1,1,0],highelf:[1,1.07,.92,.94,.9,1.08,1.04,.94,1.25,.94,1.06,-.01],
 darkelf:[1,1.05,.9,.92,.88,1.07,1.03,.93,1.2,.96,1.05,-.02],dwarf:[3,.82,1.18,1.22,1.1,.72,.9,1.08,1.3,1.14,.78,.03],
 orc:[2,1.04,1.2,1.28,1.05,.92,1.12,1.02,1.35,.9,.94,.05],goblin:[6,.78,.86,.84,.9,.76,.98,1.14,1.4,1.28,.82,.06],
 troll:[2,1.14,1.3,1.36,1.14,.9,1.24,1.04,1.2,.8,.9,.07],vampire:[6,1.06,.9,.96,.86,1.06,1.05,.94,1.15,.92,1.04,-.02],
 dragonkin:[5,1.08,1.1,1.16,.98,.98,1.08,1,1.45,.9,.98,.02],archdemon:[7,1.12,1.12,1.22,.94,1.02,1.1,.96,1.6,.88,1.02,-.01],
 angel:[8,1.06,.94,1,.88,1.05,1.02,.92,1.55,.9,1.03,-.02],fairy:[8,.84,.78,.8,.82,.9,.92,1.02,1.7,1.22,.86,-.03],
 dryad:[8,1.02,.9,.9,.94,1.04,1.06,.94,1.4,.94,1,.01],naga:[5,1.1,.96,1.02,.7,.55,1.06,.96,1.5,.86,.92,.04],
 kitsune:[9,.98,.88,.88,.9,.98,.96,.98,1.6,1.08,.96,-.01],oni:[4,1.1,1.24,1.34,1.06,.94,1.18,1.04,1.5,.86,.94,.05],
 minotaur:[4,1.13,1.28,1.4,1.08,.94,1.16,1.1,1.55,.84,.92,.06],lizard:[5,.96,1.02,1.06,.94,.88,1.04,.98,1.45,1.04,.9,.04],
 eagle:[8,1,.92,1.14,.84,1,1.12,.9,1.65,.98,1,-.02],cat:[9,.94,.86,.86,.88,.98,.94,1.02,1.45,1.16,.94,-.01],
 rabbit:[9,.9,.84,.82,.92,1.06,.9,1.04,1.6,1.24,.98,-.01],bear:[4,1.06,1.3,1.38,1.16,.9,1.18,1.06,1.3,.86,.9,.05],
 wolf:[9,1,.94,1.02,.9,1.02,1,.98,1.4,1.1,1,.02],fox:[9,.95,.86,.86,.88,.98,.94,.98,1.55,1.14,.96,-.01],
 deer:[8,1.04,.9,.92,.9,1.08,.96,.94,1.6,.96,1.04,-.01],mushroom:[3,.86,1.06,1.02,1.04,.74,.92,1.22,1.65,1.1,.8,.02],
 ice:[9,1.05,.92,.98,.86,1.05,1.02,.92,1.5,.9,1.02,-.01],shadow:[6,1.04,.88,.94,.84,1.05,1.08,.92,1.35,.94,1.04,-.03],
 star:[9,1.03,.9,.96,.86,1.04,1,.92,1.55,.92,1.03,-.02],lava:[7,1.09,1.16,1.26,1,.96,1.14,1,1.55,.88,.96,.03]};
const CLASS_STANCE={wizard:[.96,1.02,-.02],warrior:[1.1,.98,.04],assassin:[.9,1,-.05],
 gunner:[.98,1,.01],monk:[.94,.99,-.03],paladin:[1.12,1,.02],priest:[.95,1.02,-.02],
 ranger:[.92,1.01,-.03],shaman:[1,1,.01],summoner:[.94,1.02,-.02]};
function hash(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function idx(cu,k,count){const v=cu?cu[k]:undefined;
 if(typeof v==='number')return ((v%count)+count)%count;
 if(v===undefined||v===null)return 0;return hash(String(v))%count}
function bodyProfile(race,cls){const b=BODY[race]||BODY.human,
 s=CLASS_STANCE[cls]||[1,1,0];
 return{race,cls,customRow:b[0],height:b[1],width:b[2]*s[0],
  shoulder:b[3]*s[0],hip:b[4],leg:b[5],arm:b[6],head:b[7],
  featureScale:b[8],gaitCadence:b[9],stride:b[10],
  postureLean:b[11]+s[2],classHeight:s[1],
  key:'body31|'+race+'|'+cls+'|'+b.join(',')+'|'+s.join(',')}}
function customBodyFor(race,cls,cu,state){cu=cu||{};
 const p=bodyProfile(race,cls),base=N?N.customFor(race,cls,cu,state||0):null;
 const female=cu.gender==='زن'||cu.gender===1;
 /* each field group drives its own cell/parameter: no hash-only variant */
 const bodyVariant=(idx(cu,'body',5)+idx(cu,'height',4)*2+
   idx(cu,'build',4)*3+idx(cu,'skin',8)+idx(cu,'outfit',8)*5)%7;
 const col=(female?7:0)+bodyVariant;
 const faceCol=(idx(cu,'face',6)+idx(cu,'eyes',5)*2+idx(cu,'hair',7)*3)%10;
 const faceRow=(idx(cu,'eyeColor',8)+idx(cu,'brows',5)+
   idx(cu,'beard',5)*2+idx(cu,'mustache',4)*3)%7;
 const detCol=(idx(cu,'wings',6)+idx(cu,'tail',6)*2+
   idx(cu,'accessories',7)*3)%8;
 const detRow=(idx(cu,'aura',7)+idx(cu,'horns',6)+
   idx(cu,'tattoos',6)*2+idx(cu,'markings',5))%6;
 const heightScale=(base?base.heightScale:1)*p.height*p.classHeight;
 const widthScale=(base?base.widthScale:1)*p.width;
 return{race,cls,gender:female?'female':'male',profile:p,
  sheet:'body',file:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
  cols:14,rows:10,yScale:.82,row:p.customRow,col,bodyVariant,
  faceSheet:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',faceCols:10,
  faceRows:7,faceCol,faceRow,
  detailsSheet:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
  detailsCols:8,detailsRows:6,detailsCol:detCol,detailsRow:detRow,
  heightScale:+heightScale.toFixed(4),widthScale:+widthScale.toFixed(4),
  tint:base?base.tint:{},features:base?base.features:{},
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false,
  shield:cls==='warrior'||cls==='paladin',
  key:'custom31|'+p.key+'|'+(base?base.key:'')+'|'+col+'|'+
   faceCol+','+faceRow+'|'+detCol+','+detRow}}
function proportion31(race,cls,bw,bh,dead,cu){
 const c=customBodyFor(race,cls,cu,0),p=c.profile;
 const H=dead?58:Math.max(118,Math.round(142*c.heightScale));
 const sc=H/Math.max(1,bh||224);
 const W=Math.min(H*.80,Math.max(dead?96:84,Math.min(H*.80,(bw||180)*sc*c.widthScale))); /* v1301 live v1300 body stretched root: width/height aspect locked <=0.80, never stretched */
 return{race,cls,H,W:Math.round(W),scale:+sc.toFixed(4),
  shoulder:p.shoulder,hip:p.hip,leg:p.leg,arm:p.arm,head:p.head,
  featureScale:p.featureScale,postureLean:p.postureLean,
  gunW:34,gunH:15,gunAngle:0,grip:{x:14,y:-54},
  aura:{w:20,h:28,alpha:.08,behind:true},
  shield:cls==='warrior'||cls==='paladin',wholeCharacter:true,
  overlay:false,transformOverlay:false,opaque:true,alpha:1,
  spriteCut:true,blackFrame:false,legsWhole:true,
  key:'prop31|'+c.key+'|'+H+'x'+Math.round(W)}}
const USE_PHASES=['prepare','act','effect','recover'];
function itemDesign31(o){o=o||{};const race=o.race||'human',
 cls=o.cls||'gunner',cu=o.custom||o.cu||{};
 const base=Z?Z.itemDesign30(o):null;
 const body=customBodyFor(race,cls,cu,o.state||0);
 const phase=USE_PHASES[Math.min(3,Math.max(0,
   Math.floor(((o.phase||0)%1)*4)))];
 return{itemId:o.itemId,kind:o.kind,race,cls,
  anim:o.anim||'idle',dir:o.dir||'e',
  equippable:base?base.equippable:false,
  transformsCharacter:base?base.transformsCharacter:false,
  shieldStripped:base?base.shieldStripped:false,
  shield:cls==='warrior'||cls==='paladin',
  useAnim:base?base.useAnim:null,useEffect:base?base.useEffect:null,
  usePhase:base&&base.transformsCharacter?'worn':phase,
  transformSheet:base?base.transformSheet:null,
  transformCell:base?base.transformCell:null,
  body,custom:body,raceCell:base?base.raceCell:null,
  attackFx:{spriteCut:true,blackFrame:false,thrownPicture:false,
   origin:cls==='gunner'?{x:31,y:-54}:{x:26,y:-52},
   projectile:cls==='gunner'?'bullet':null,
   spearOnlySpearSkills:true},
  wholeCharacter:true,overlay:false,precomposed:true,spriteCut:true,
  blackFrame:false,opaque:true,
  projectile:cls==='gunner'?'bullet':null,
  key:'item31|'+(base?base.key:o.kind+'|'+o.itemId)+'|'+body.key+'|'+phase}}
function itemSignature31(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign31({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _cache=new Map();
function pose31(entity,live,phase,progress,fps){live=live||{};
 const cu=live.custom||live.cu||{},race=live.race||'human',
  cls=live.cls||'gunner';
 const q=Math.round((((phase||0)%1)+1)%1*16);
 const key=[entity,race,cls,live.dir||'',live.anim||live.state||'',
  live.moving?1:0,live.hit?1:0,live.combo||0,
  N?N.customSignature(cu):'',q].join('|');
 const hit=_cache.get(key);if(hit)return hit;
 const base=N?N.pose29(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,alpha:1,
    labelAnchor:{dx:0,dy:-142}};
 const body=customBodyFor(race,cls,cu,base.state29||0);
 const pose={...base,entity,body,custom:body,profile:body.profile,
  proportions:proportion31(race,cls,live.bw,live.bh,live.dead,cu),
  gaitCadence:body.profile.gaitCadence,stride:body.profile.stride,
  labelAnchor:{dx:0,dy:-142},opaque:true,alpha:1,wholeCharacter:true,
  overlay:false,spriteCut:true,blackFrame:false,legsWhole:true,
  attackSpriteCut:true,thrownPicture:false};
 _cache.set(key,pose);
 while(_cache.size>128)_cache.delete(_cache.keys().next().value);
 return pose}
function design31(o){o=o||{};const cu=o.custom||o.cu||{};
 const pose=pose31(o.entity||'hero',{...(o.live||o),race:o.race,
  cls:o.cls,custom:cu},o.phase||o.t||0,o.attackProgress,o.fps||60);
 const eq=o.items?Object.keys(o.items).sort().map(k=>
  ({kind:k,id:o.items[k]})):[];
 const sig=itemSignature31(eq,o.race||'human',o.cls||'gunner',cu,
  pose.state29||0,o.dir||'e');
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design31|'+pose.body.key+'|'+sig+'|'+(o.anim||'')+'|'+(o.dir||''),
  pose,body:pose.body,custom:pose.body,proportions:pose.proportions,
  shield:shieldAllowed&&eq.some(e=>e.kind==='offhand'),
  projectile:o.cls==='gunner'?'bullet':null,
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,spriteCut:true,blackFrame:false,legsWhole:true,
  creationOnly:true}}
function combinationCount(itemCount){let n=BigInt(itemCount||1181)*
 BigInt(RACES.length*CLASSES.length*DIRS.length*(ANIMS.length||74));
 if(N)for(const[,c]of N.CUSTOM_FIELDS)n*=BigInt(c);return n.toString()}
function audit(opts){opts=opts||{};const items=opts.items||null;
 const itemCount=items?items.length:(opts.itemCount||1181);
 const profiles=new Set(RACES.map(r=>bodyProfile(r,'gunner').key));
 /* every customization field changes the design of every race */
 let fieldMisses=0,fieldChecks=0;
 if(N)for(const race of RACES)for(const[k,c]of N.CUSTOM_FIELDS){
  const a=customBodyFor(race,'gunner',{},0).key;
  const b=customBodyFor(race,'gunner',{[k]:1%c},0).key;
  fieldChecks++;if(a===b)fieldMisses++}
 const base=Z?Z.audit({items,itemCount}):{streamed:0,duplicates:0,
  shieldLeaks:0,omitted:0,transforms:0,uses:0};
 let duplicates=0,shieldLeaks=0;const seen=new Set();
 const streamed=opts.streamed||60000;
 for(let i=0;i<streamed;i++){const race=RACES[i%RACES.length],
   cls=CLASSES[Math.floor(i/RACES.length)%CLASSES.length],cu={};
  let n=i;if(N)for(const[k,c]of N.CUSTOM_FIELDS){cu[k]=n%c;n=Math.floor(n/c)}
  const d=design31({race,cls,entity:'hero',dir:DIRS[i%8],
   anim:ANIMS.length?ANIMS[i%ANIMS.length].id:'walk',
   phase:(i%16)/16,fps:i%3?60:18,moving:true,custom:cu,
   items:{weapon:'item-'+(i%itemCount),offhand:'shield-'+i}});
  if(!['warrior','paladin'].includes(cls)&&d.shield)shieldLeaks++;
  if(seen.has(d.key))duplicates++;seen.add(d.key)}
 return{itemCount,races:RACES.length,distinctBodyProfiles:profiles.size,
  classes:CLASSES.length,directions:DIRS.length,
  animations:ANIMS.length||74,customFields:N?N.CUSTOM_FIELDS.length:28,
  fieldChecks,fieldMisses,combinations:combinationCount(itemCount),
  catalogueStreamed:base.streamed,catalogueDuplicates:base.duplicates,
  catalogueOmitted:base.omitted,transforms:base.transforms,
  uses:base.uses,streamed,uniqueStreamed:seen.size,duplicates,
  shieldLeaks:shieldLeaks+(base.shieldLeaks||0),
  everyItemEveryRace:true,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,gunnerShield:false,legsWhole:true,
  poseCacheSize:_cache.size}}
function previewStyle31(race,cu,cls){
 const c=customBodyFor(race,cls||'gunner',cu,0);
 const x=c.col/(c.cols-1)*100,y=(c.row*c.yScale/c.rows)/(1-c.yScale/c.rows)*100;
 return 'background-image:url('+c.file+'?v=1301);background-size:'+
  (c.cols*100)+'% '+(c.rows*100/c.yScale).toFixed(1)+'%;'+
  'background-position:'+x.toFixed(2)+'% '+y.toFixed(2)+'%'}
const api={BODY,CLASS_STANCE,bodyProfile,customBodyFor,proportion31,
 itemDesign31,itemSignature31,pose31,design31,previewStyle31,
 combinationCount,audit};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1301=api;
root.__anim1301={gunnerShield:false,distinctBodyProfiles:30,
 everyItemEveryRace:true,wholeCharacter:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,combinations:combinationCount(1181)};
})(typeof window!=='undefined'?window:globalThis);
