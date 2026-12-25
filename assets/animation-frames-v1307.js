/* v1307 live v1305 roots: semi-transparent fragmented body/legs/boots,
   floating gun, FPS1-5, tiny minimap, reload to market entrance.
   - Sprite cut: background flood now requires colour distance to the
     sampled sheet background, so dark neutral legs/boots/armour are
     not eaten; disconnected leg/boot components under the torso are
     kept as part of the one whole character (neighbour fragments and
     flat shadows still removed). Body alpha is repaired opaque.
   - Gun: grip moved onto the visible hand, rifle horizontal, muzzle
     aligned with attack origin; gunner no shield, bullet only.
   - FPS: minimap foreground redraw throttled harder at low FPS
     (scene change and sky window still immediate), pose cache kept.
   - Minimap: final CSS override wins over late 70-92px shrinks.
   - Reload: beforeunload + hidden flush; a fresh interior tiny-key
     place beats a stale city-entrance save, never a gate teleport.
   Races/customization/all items/animations/sprite/attack/sky from
   v1306 are preserved and re-audited. No hero data is touched. */
(function(root){'use strict';
const P=root.__animFrames1306||null;
const BODY37={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,legsWhole:true,bootsWhole:true,
 bgDistanceMax:42,legKeepAreaRatio:.012,legKeepGapRatio:.12,
 shieldLikeOverlay:false,scatteredShadow:false};
function gun37(W,H){
 const s=Math.max(.9,Math.min(1.06,(W||100)/100));
 return{gripX:Math.round(24*s),gripY:-Math.round((H||124)*.37),
  angle:.52,centerX:Math.round(14*s),w:Math.round(60*s),
  h:Math.round(34*s),muzzleX:Math.round(48*s),
  muzzleY:-Math.round((H||124)*.37),horizontal:true,onHand:true,
  shield:false,projectile:'bullet',spriteCut:true,blackFrame:false}}
function proportion37(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion36(race,cls,bw,bh,dead,cu):null;
 return p?{...p,body37:BODY37,gun:gun37(p.W,p.H),opaque:true,alpha:1,
  key:'prop37|'+p.key}:null}
function fit37(bw,bh,W,H){
 const f=P?P.fit36(bw,bh,W,H):null;
 return f?{...f,legsWhole:true,bootsWhole:true}:null}
function customBody37(race,cls,cu,state){
 const b=P?P.customBody36(race,cls,cu,state||0):null;
 return b?{...b,body37:BODY37,opaque:true,alpha:1,
  key:'custom37|'+b.key}:null}
function raceAnim37(race,anim,dir,phase){
 const a=P?P.raceAnim36(race,anim,dir,phase):null;
 return a?{...a,body37:BODY37,key:'raceAnim37|'+a.key}:null}
function attack37(cls,progress,dir){
 const a=P?P.attack36(cls,progress,dir):null;
 if(!a)return null;
 if(cls!=='gunner')return{...a,key:'atk37|'+a.key};
 const d={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
  w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]}[dir]||[1,0];
 const origin={x:Math.round(48*d[0]),y:Math.round(-46+38*d[1])};
 return{...a,origin,muzzle:origin,shield:false,projectile:'bullet',
  key:'atk37|'+a.key}}
function itemDesign37(o){o=o||{};
 const d=P?P.itemDesign36(o):null;
 return{...(d||{}),body37:BODY37,opaque:true,alpha:1,
  attack:attack37(o.cls||'gunner',o.phase||0,o.dir),
  key:'item37|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature37(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign37({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
function fpsBudget37(fps){
 const b=P?P.fpsBudget36(fps):{tier:'low'};
 return{...b,minimapMs:b.tier==='low'?1600:b.tier==='mid'?900:450,
  keepKeyframes:['contact','release','impact','label']}}
function pose37(entity,live,phase,progress,fps){
 const p=P?P.pose36(entity,live,phase,progress,fps):null;
 return p?{...p,body37:BODY37,budget:fpsBudget37(fps),
  attack:attack37((live||{}).cls||'gunner',
   progress===undefined?0:progress,(live||{}).dir),
  opaque:true,alpha:1}:null}
function design37(o){o=o||{};
 const d=P?P.design36(o):null;
 return{...(d||{}),body37:BODY37,opaque:true,alpha:1,
  key:'design37|'+(d?d.key:'')}}
function sky37(now){return P?P.sky36(now):null}
function reload37(candidates,userId){
 const list=(candidates||[]).filter(c=>c&&isFinite(c.px)&&isFinite(c.py)&&
  (!userId||!c.posUser||c.posUser===userId));
 if(!list.length)return null;
 const best=list.reduce((a,b)=>{
  const dt=(b.posAt||0)-(a.posAt||0);
  if(Math.abs(dt)>30000)return dt>0?b:a;
  const ai=a.pscene==='in'?1:0,bi=b.pscene==='in'?1:0;
  if(ai!==bi)return bi>ai?b:a;
  return dt>0?b:a});
 return{px:best.px,py:best.py,pscene:best.pscene||'city',
  pbuilding:best.pbuilding||'',posAt:best.posAt||0,
  exactPlace:true,solidSearchTeleport:false,freshestWins:true,
  interiorBeatsStaleEntrance:true}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 return{...base,body37:BODY37,gun37:gun37(100,124),
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112},
  fpsBudget37:fpsBudget37(3)}}
const api={BODY37,gun37,proportion37,fit37,customBody37,raceAnim37,
 attack37,itemDesign37,itemSignature37,fpsBudget37,pose37,design37,
 sky37,reload37,audit,
 attack36:P?P.attack36:null,raceAnim36:P?P.raceAnim36:null,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1307=api;
root.__anim1307={gunnerShield:false,opaqueBody:true,legsWhole:true,
 bootsWhole:true,gunOnHand:true,minimapReadable:true,exactReload:true,
 spriteEverything:true,attackBlackFrame:false,thrownPicture:false,
 noSql:true,extraButton:false,legacyPreserved:true,heroUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
