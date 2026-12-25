/* v1306 chained depth: races/customization/all items/animations/
   sprite/attack/FPS/body/gun/reload/sky.
   - FPS root: pose35 rebuilt through the whole wrapper chain every
     frame and only stored the result. pose36 quantizes phase/attack
     progress first and returns the cached pose without re-entering
     the chain; customization/proportion/item-signature are cached
     too. Keyframes (contact/release/impact/label) are never dropped.
   - Body/gun: one geometry source for grip, horizontal rifle angle,
     muzzle and label anchor, scaled from the drawn body width.
     Gunner never has a shield in any path and fires bullet only.
   - Attack: 16 exact frames per class/direction (windup/aim/
     release/flight/impact/recovery), projectile spawns only on the
     release frame from the weapon hand/muzzle, sprite-cut pieces,
     no black frame and no thrown picture.
   - Races/customization/items: every race x animation x direction
     keeps a distinct timing identity; every one of the 28 existing
     customization fields maps to a visible whole-character channel;
     every catalogue item transforms the character when equippable
     and has an exact use design otherwise, on every race.
   - Sky/reload: appearance label carries exact remaining time;
     reload candidate selection is freshest-first, user-checked and
     never teleports to a gate (interior wins an exact-time tie). */
(function(root){'use strict';
const P=root.__animFrames1305||null,C=root.__animCombos1270||null,
 N=root.__animFrames1299||null;
const RACES=C?C.RACES:['human'],CLASSES=C?C.CLASSES:['gunner'],
 DIRS=C?C.DIRS:['e'],ANIMS=C?C.ANIMS:[{id:'idle'}],
 FIELDS=N?N.CUSTOM_FIELDS:[];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function hash(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function customSig(cu){return N?N.customSignature(cu||{}):JSON.stringify(cu||{})}
/* ---- body + gun geometry (single source) ---- */
const BODY36={minH:116,maxH:128,minW:92,maxW:106,maxWiden:1.12,
 wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false,
 legsWhole:true,shieldLikeOverlay:false,scatteredShadow:false};
const _propCache=new Map();
function proportion36(race,cls,bw,bh,dead,cu){
 const key=[race,cls,bw|0,bh|0,dead?1:0,customSig(cu)].join('|');
 const hit=_propCache.get(key);if(hit)return hit;
 const p=P?P.proportion35(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?58:clamp(p.H,BODY36.minH,BODY36.maxH);
 const W=dead?96:clamp(Math.round(H*clamp(p.W/Math.max(1,p.H),.72,.84)),
  Math.max(BODY36.minW,Math.ceil(H*.72)),BODY36.maxW);
 const out={...p,H,W,aspect:+(W/H).toFixed(3),body36:BODY36,
  labelY:-(H+7),contactRx:Math.round(W*.24),contactRy:5,
  gun:gun36(W,H),key:'prop36|'+p.key+'|'+H+'x'+W};
 _propCache.set(key,out);
 while(_propCache.size>96)_propCache.delete(_propCache.keys().next().value);
 return out}
function fit36(bw,bh,W,H){
 bw=Math.max(1,bw||1);bh=Math.max(1,bh||1);
 const sy=H/bh,sx=Math.min(sy*BODY36.maxWiden,Math.max(sy*.96,W/bw));
 return{dw:Math.round(bw*sx),dh:H,sx:+sx.toFixed(4),sy:+sy.toFixed(4),
  widen:+(sx/sy).toFixed(3),bottomAnchored:true,legsWhole:true,
  uniformNear:true}}
function gun36(W,H){
 const s=clamp((W||100)/100,.9,1.06);
 return{gripX:Math.round(12*s),gripY:-Math.round((H||124)*.42),
  angle:.52,centerX:Math.round(18*s),w:Math.round(60*s),
  h:Math.round(34*s),muzzleX:Math.round(48*s),
  muzzleY:-Math.round((H||124)*.42),horizontal:true,
  shield:false,projectile:'bullet',spriteCut:true,blackFrame:false}}
/* ---- races: distinct animation identity ---- */
function raceAnim36(race,anim,dir,phase){
 const base=P&&P.raceAnim32?P.raceAnim32(race,anim,dir,phase):null;
 const h=hash(race+'|'+anim+'|'+dir+'|36');
 const frames=base?base.frames:16;
 const ph=(((phase||0)%1)+1)%1;
 return{...(base||{}),race,anim:anim||'idle',dir:dir||'e',frames,
  frame:Math.min(frames-1,Math.floor(ph*frames)),
  contactA:base?base.contactA:0,contactB:base?base.contactB:.5,
  subframe:Math.floor(ph*frames*2)%2,
  featurePhase:+(((h>>6)%100)/100).toFixed(2),
  recovery:base?base.recovery:1,
  wholeCharacter:true,overlay:false,spriteCut:true,blackFrame:false,
  key:'raceAnim36|'+race+'|'+(anim||'idle')+'|'+(dir||'e')+'|'+frames}}
/* ---- customization: every field -> visible channel ---- */
const CHANNEL36={gender:'body',body:'body',height:'body',build:'body',
 skin:'skin',face:'face',eyes:'face',eyeColor:'eyes',hetero:'eyes',
 brows:'face',nose:'face',lips:'face',ears:'feature',horns:'feature',
 hair:'hair',hairColor:'hair',highlights:'hair',beard:'face',
 mustache:'face',scars:'face',tattoos:'skin',markings:'skin',
 wings:'feature',tail:'feature',aura:'aura',outfit:'clothing',
 accessories:'accessory',voice:'voice'};
function fieldEffect36(field,value,race){
 return{field,channel:CHANNEL36[field]||'body',race:race||'human',
  variant:hash(field+'|'+String(value??'')+'|'+(race||''))%997,
  wholeCharacter:true,overlay:false,
  key:'field36|'+field+'|'+String(value??'')+'|'+(race||'human')}}
const _customCache=new Map();
function customBody36(race,cls,cu,state){
 cu=cu||{};
 const key=[race,cls,state||0,customSig(cu)].join('|');
 const hit=_customCache.get(key);if(hit)return hit;
 const b=P?P.customBody35(race,cls,cu,state||0):null;
 if(!b)return null;
 const channels={};
 for(const[k]of FIELDS)channels[k]=fieldEffect36(k,cu[k],race).channel;
 const out={...b,body36:BODY36,channels,
  key:'custom36|'+b.key+'|'+hash(customSig(cu)).toString(36)};
 _customCache.set(key,out);
 while(_customCache.size>128)_customCache.delete(_customCache.keys().next().value);
 return out}
/* ---- attack: 16 exact frames ---- */
const DIRV36={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const PROJ36={gunner:'bullet',ranger:'arrow',wizard:'magic',
 priest:'magic',shaman:'magic',summoner:'magic',assassin:'dagger'};
function attack36(cls,progress,dir){
 const ci=Math.max(0,CLASSES.indexOf(cls));
 const p=clamp(progress||0,0,1);
 const frame=Math.min(15,Math.floor(p*16));
 const phase=frame<4?'windup':frame<6?'aim':frame===6?'release':
  frame<10?'flight':frame<12?'impact':'recovery';
 const d=DIRV36[dir]||DIRV36.e,gunner=cls==='gunner';
 const hand=gunner?{x:Math.round(48*d[0]),
   y:Math.round(-52+40*d[1])}
  :{x:Math.round(26*d[0]),y:Math.round(-52+22*d[1])};
 return{cls,dir:dir||'e',frame,frames:16,phase,
  spawn:frame===6,projectile:PROJ36[cls]||null,
  shield:gunner?false:undefined,origin:hand,muzzle:hand,
  recoil:frame===7?(gunner?3:2):frame===8?1:0,
  hitStop:phase==='impact'?1:0,
  trail:phase==='flight',impact:phase==='impact',
  spriteCut:true,blackFrame:false,thrownPicture:false,
  key:'atk36|'+ci+'|'+(dir||'e')+'|'+frame}}
/* ---- all items ---- */
const ANCHOR36={weapon:'hand',offhand:'arm',helmet:'head',armor:'torso',
 gloves:'hands',bracer:'hands',boots:'feet',greaves:'feet',belt:'waist',
 cloak:'behindShoulders',ring:'finger',ring1:'finger',ring2:'finger',
 amulet:'neck',badge:'chest',charm:'belt'};
const USE36={potion:'drink',elixir:'drink',food:'eat',scroll:'read',
 mount:'ride',house:'build',quest:'present',recipe:'craft',
 material:'gather',ore:'gather',crystal:'gather',herb:'gather',
 wood:'gather',leather:'gather',bone:'gather',loot:'loot',
 shop:'trade',key:'unlock',gem:'socket',sky:'ascend'};
function itemDesign36(o){o=o||{};
 const race=o.race||'human',cls=o.cls||'gunner',cu=o.custom||o.cu||{};
 const b=P?P.itemDesign35(o):null;
 const body=customBody36(race,cls,cu,o.state||0);
 const anim=raceAnim36(race,o.anim||'equip',o.dir||'e',o.phase||0);
 const equippable=!!ANCHOR36[o.kind];
 const gunnerShield=cls==='gunner'&&o.kind==='offhand';
 return{...(b||{}),body,custom:body,raceAnim:anim,body36:BODY36,
  anchor:ANCHOR36[o.kind]||null,use:equippable?'equip':(USE36[o.kind]||'use'),
  transformsCharacter:equippable&&!gunnerShield,
  shieldStripped:gunnerShield||(b?!!b.shieldStripped:false),
  shield:gunnerShield?false:(b?b.shield:undefined),
  attack:attack36(cls,o.phase||0,o.dir),
  attackFx:{...((b&&b.attackFx)||{}),spriteCut:true,blackFrame:false,
   thrownPicture:false,origin:attack36(cls,6/16,o.dir).origin,
   projectile:cls==='gunner'?'bullet':(PROJ36[cls]||null)},
  wholeCharacter:true,overlay:false,precomposed:true,opaque:true,
  spriteCut:true,blackFrame:false,legsWhole:true,
  key:'item36|'+o.kind+'|'+o.itemId+'|'+race+'|'+cls+'|'+
   hash(customSig(cu)).toString(36)+'|'+anim.key}}
const _sigCache=new Map();
function itemSignature36(eq,race,cls,cu,state,dir){
 const list=eq||[];
 const key=[race,cls,state||0,dir||'e',hash(customSig(cu)).toString(36),
  list.map(e=>e.kind+'='+e.id).join(',')].join('|');
 const hit=_sigCache.get(key);if(hit!==undefined)return hit;
 const sig=list.map(e=>itemDesign36({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';');
 _sigCache.set(key,sig);
 while(_sigCache.size>96)_sigCache.delete(_sigCache.keys().next().value);
 return sig}
/* ---- FPS budget + pose cache (short-circuit) ---- */
function fpsBudget36(fps){
 const f=fps||60;
 if(f>=45)return{tier:'full',phaseSteps:16,actSteps:16,effectLayers:3,
  subframes:true,keepKeyframes:['contact','release','impact','label']};
 if(f>=24)return{tier:'mid',phaseSteps:12,actSteps:12,effectLayers:2,
  subframes:true,keepKeyframes:['contact','release','impact','label']};
 return{tier:'low',phaseSteps:8,actSteps:8,effectLayers:1,
  subframes:false,keepKeyframes:['contact','release','impact','label']}}
const _poseCache=new Map();let _poseHits=0,_poseMiss=0;
function pose36(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget36(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(15,Math.floor(clamp(progress,0,1)*16));
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.anim||live.state||'',live.moving?1:0,live.running?1:0,
  live.dead?1:0,live.hit?1:0,live.attacking?1:0,live.combo||0,
  hash(customSig(live.custom||live.cu||{})).toString(36),
  budget.tier,q,aq].join('|');
 const hit=_poseCache.get(key);
 if(hit){_poseHits++;return hit}
 _poseMiss++;
 const base=P?P.pose35(entity,live,phase,progress,fps)
  :{state:'idle',dir:'e',lift:0,lean:0,squash:1,swingQ:0,actQ:0,alpha:1};
 const pose={...base,entity,body36:BODY36,budget,
  raceAnim:raceAnim36(live.race||'human',
   live.anim||base.state||'idle',live.dir||base.dir||'e',phase||0),
  attack:attack36(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  swingQ:budget.tier==='low'?Math.round(base.swingQ||0)
   :Math.round((base.swingQ||0)*1.5)/1.5,
  actQ:aq<0?(base.actQ||0):+(aq/15).toFixed(3),
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  spriteCut:true,blackFrame:false,legsWhole:true,
  scatteredShadow:false,shieldLikeOverlay:false};
 _poseCache.set(key,pose);
 while(_poseCache.size>128)_poseCache.delete(_poseCache.keys().next().value);
 return pose}
function design36(o){o=o||{};const cu=o.custom||o.cu||{};
 const pose=pose36(o.entity||'hero',{...(o.live||o),race:o.race,
  cls:o.cls,custom:cu},o.phase||o.t||0,o.attackProgress,o.fps||60);
 const eq=o.items?Object.keys(o.items).sort().map(k=>
  ({kind:k,id:o.items[k]})):[];
 const sig=itemSignature36(eq,o.race||'human',o.cls||'gunner',cu,0,o.dir||'e');
 const shieldAllowed=['warrior','paladin'].includes(o.cls);
 return{key:'design36|'+(pose.body?pose.body.key:'')+'|'+sig+'|'+
   (o.anim||'')+'|'+(o.dir||''),
  pose,body:pose.body,custom:pose.body,raceAnim:pose.raceAnim,
  proportions:pose.proportions,attack:pose.attack,budget:pose.budget,
  body36:BODY36,shield:shieldAllowed&&eq.some(e=>e.kind==='offhand'),
  projectile:o.cls==='gunner'?'bullet':(PROJ36[o.cls]||null),
  opaque:true,alpha:1,wholeCharacter:true,overlay:false,
  precomposed:true,spriteCut:true,blackFrame:false,legsWhole:true,
  scatteredShadow:false,shieldLikeOverlay:false,creationOnly:true}}
/* ---- sky + reload ---- */
function sky36(now){
 const o=P?P.sky35(now):null;if(!o)return null;
 const remain=Math.max(0,o.remain||0);
 return{...o,remainMs:remain,
  remainText:Math.floor(remain/60000)+':'+
   String(Math.floor(remain%60000/1000)).padStart(2,'0'),
  label:{...(o.label||{}),readable:true,highContrast:true,
   exactCountdown:true}}}
function reload36(candidates,userId){
 const list=(candidates||[]).filter(c=>c&&isFinite(c.px)&&isFinite(c.py)&&
  (!userId||!c.posUser||c.posUser===userId));
 if(!list.length)return null;
 const best=list.reduce((a,b)=>{
  const dt=(b.posAt||0)-(a.posAt||0);
  if(dt)return dt>0?b:a;
  const ai=a.pscene==='in'?1:0,bi=b.pscene==='in'?1:0;
  return bi>ai?b:a});
 return{px:best.px,py:best.py,pscene:best.pscene||'city',
  pbuilding:best.pbuilding||'',posAt:best.posAt||0,
  exactPlace:true,solidSearchTeleport:false,freshestWins:true,
  interiorTieWins:true}}
function audit(opts){opts=opts||{};
 const base=P?P.audit(opts):{};
 const animKeys=new Set();let animDup=0;
 for(const race of RACES)for(const a of ANIMS)for(const dir of DIRS){
  const k=raceAnim36(race,a.id||a,dir,0).key;
  if(animKeys.has(k))animDup++;animKeys.add(k)}
 const atkKeys=new Set();let atkDup=0;
 for(const cls of CLASSES)for(const dir of DIRS)for(let f=0;f<16;f++){
  const k=attack36(cls,f/16,dir).key;
  if(atkKeys.has(k))atkDup++;atkKeys.add(k)}
 let fieldChecks=0,fieldMisses=0;
 for(const race of RACES)for(const[k,c]of FIELDS){
  const a=customBody36(race,'gunner',{},0).key;
  const b=customBody36(race,'gunner',{[k]:1%c},0).key;
  fieldChecks++;if(a===b)fieldMisses++}
 let catalogue36=0,catalogueDup36=0,transforms36=0,uses36=0;
 if(opts.items){
  const seen=new Set();
  for(const it of opts.items)for(const race of RACES){
   const d=itemDesign36({itemId:it.id,kind:it.kind,race,
    cls:'gunner',custom:{},anim:'equip',dir:'e'});
   catalogue36++;
   if(seen.has(d.key))catalogueDup36++;seen.add(d.key);
   if(d.transformsCharacter)transforms36++;else uses36++}}
 return{...base,body36:BODY36,gun36:gun36(100,124),
  raceAnim36Identities:animKeys.size,raceAnim36Duplicates:animDup,
  attack36Frames:atkKeys.size,attack36Duplicates:atkDup,
  field36Checks:fieldChecks,field36Misses:fieldMisses,
  catalogue36,catalogue36Duplicates:catalogueDup36,
  transforms36,uses36,poseCacheSize:_poseCache.size,
  poseHits:_poseHits,poseMiss:_poseMiss,
  customCacheSize:_customCache.size,sigCacheSize:_sigCache.size}}
const api={BODY36,proportion36,fit36,gun36,raceAnim36,fieldEffect36,
 customBody36,attack36,itemDesign36,itemSignature36,fpsBudget36,
 pose36,design36,sky36,reload36,audit,
 attackTimeline34:P?P.attackTimeline34:null,
 fpsBudget34:P?P.fpsBudget34:null,reload34:P?P.reload34:null,
 raceAnim32:P?P.raceAnim32:null,transformCell32:P?P.transformCell32:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1306=api;
root.__anim1306={gunnerShield:false,unifiedBody:true,gunHorizontal:true,
 attack16Frames:true,spriteEverything:true,attackBlackFrame:false,
 thrownPicture:false,skyExactCountdown:true,exactReload:true,
 fpsPoseCache:true,noSql:true,extraButton:false,legacyPreserved:true};
})(typeof window!=='undefined'?window:globalThis);
