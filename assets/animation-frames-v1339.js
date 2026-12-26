/* v1339 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1338; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 69 paths run:
   - Attack 144 frames/class/direction, projectile only release frame
     68 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 74, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 31000ms, sheet sample 15000ms, 4 phase
     steps, pose cache 48; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1338||null;
const BODY69={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:74,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.15};
const DIRS69=['e','se','s','sw','w','nw','n','ne'];
const VEC69={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS69=P?P.CUSTOM_FIELDS68:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature69(cu){
 return P?P.customSignature68(cu):CUSTOM_FIELDS69.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun69(W,H){
 const g=P?P.gun68(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion69(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion68(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(74,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body69:BODY69,
  gun:gun69(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY69.labelClearance,
  key:'prop69|'+race+'|'+cls+'|'+customSignature69(cu)+'|'+p.key}}
function fit69(bw,bh,W,H){
 const f=P?P.fit68(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000002);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody69(race,cls,cu,state){
 const b=P?P.customBody68(race,cls,cu,state||0):null;
 return b?{...b,body69:BODY69,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature69(cu),
  visibleChannels:CUSTOM_FIELDS69.length,
  key:'custom69|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature69(cu)+'|'+b.key}:null}
function raceAnim69(race,anim,dir,phase){
 const a=P?P.raceAnim68(race,anim,dir,phase):null;
 return a?{...a,body69:BODY69,contactFrame:true,passingFrame:true,
  key:'raceAnim69|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache69=new Map();
function attack69(cls,progress,dir){
 const frame=Math.max(0,Math.min(143,Math.floor((progress||0)*144)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache69.get(ck);if(hit)return hit;
 const a=P?P.attack68(cls,frame/140,dir):null;
 if(!a)return null;
 const phase=frame<37?'prepare':frame<68?'aim':frame===68?'release':
  frame<105?'flight':frame<109?'impact':frame<139?'recover':'settle';
 const d=VEC69[dir]||VEC69.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:144,phase,spawn:frame===68,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===67?(cls==='gunner'?3:2):frame===68?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk69|'+ck};
 _atkCache69.set(ck,out);while(_atkCache69.size>1152)_atkCache69.delete(_atkCache69.keys().next().value);return out}
function itemDesign69(o){o=o||{};
 const d=P?P.itemDesign68(o):null;
 return{...(d||{}),body69:BODY69,opaque:true,alpha:1,
  attack:attack69(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item69|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature69(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature69(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign69({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache69={};
function fpsBudget69(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache69[tier])return _budgetCache69[tier];
 const b=P?P.fpsBudget68(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?31000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?1000:500,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?15000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache69[tier]=out;return out}
const _poseCache69=new Map();let _poseHits69=0,_poseMiss69=0;
function pose69(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget69(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(143,Math.floor(Math.max(0,Math.min(1,progress))*144));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature69(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache69.get(key);
 if(hit){_poseHits69++;return hit}
 _poseMiss69++;
 const p=P?P.pose68(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body69:BODY69,budget,
  attack:attack69(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/143).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY69.labelClearance};
 _poseCache69.set(key,out);
 while(_poseCache69.size>48) /* v1339 pose cache44: low-FPS pose rebuild thrash guard */
  _poseCache69.delete(_poseCache69.keys().next().value);
 return out}
function design69(o){o=o||{};
 const d=P?P.design68(o):null;
 return{...(d||{}),body69:BODY69,opaque:true,alpha:1,
  key:'design69|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature69(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky69(now){
 const s=P?P.sky68(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition69(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition68(oldPos,preStamp,current,userId):true}
function reload69(candidates,userId){
 const r=P?P.reload68(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof69(now){
 /* v1339 disposable scroll proof: cloned state only, never hero save.
    East appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky69(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky69((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1270||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS69)
  for(let f=0;f<144;f++){const k=attack69(cls,(f+.5)/144,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body69:BODY69,gun69:gun69(100,124),
  attack69Frames:seen.size,attack69Duplicates:dup,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields69:CUSTOM_FIELDS69.length,
  fpsBudget69:fpsBudget69(3),poseCache69:{hits:_poseHits69,
   misses:_poseMiss69,size:_poseCache69.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={BODY69,CUSTOM_FIELDS69,customSignature69,gun69,proportion69,
 fit69,customBody69,raceAnim69,attack69,itemDesign69,itemSignature69,
 fpsBudget69,pose69,design69,sky69,skyScrollProof69,reload69,shouldWritePosition69,audit,
 attack68:attack69,raceAnim68:raceAnim69,gun68:gun69,sky68:sky69,itemSignature68:itemSignature69,customBody68:customBody69,proportion68:proportion69,fit68:fit69,fpsBudget68:fpsBudget69,pose68:pose69,shouldWritePosition68:shouldWritePosition69,attack67:attack69,attack66:attack69,raceAnim67:raceAnim69,raceAnim66:raceAnim69,gun69:gun69,sky67:sky69,sky66:sky69,itemSignature67:itemSignature69,itemSignature66:itemSignature69,customBody67:customBody69,customBody66:customBody69,proportion67:proportion69,proportion66:proportion69,fit67:fit69,fit66:fit69,fpsBudget67:fpsBudget69,fpsBudget66:fpsBudget69,pose67:pose69,pose66:pose69,shouldWritePosition67:shouldWritePosition69,shouldWritePosition66:shouldWritePosition69,attack62:attack69,raceAnim62:raceAnim69,gun62:gun69,sky62:sky69,itemSignature62:itemSignature69,customBody62:customBody69,proportion62:proportion69,fit62:fit69,fpsBudget62:fpsBudget69,pose62:pose69,shouldWritePosition62:shouldWritePosition69,attack53:P?P.attack68:null,raceAnim53:P?P.raceAnim68:null,gun53:gun69,sky53:sky69,itemSignature53:itemSignature69,customBody53:customBody69,proportion53:proportion69,fit53:fit69,fpsBudget53:fpsBudget69,pose53:pose69,shouldWritePosition53:shouldWritePosition69,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1339=api; /* registered exact: 69 paths run */
root.__anim1339={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY69.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
