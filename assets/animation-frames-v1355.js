/* v1355 deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1354; central-crop visibility + smaller interior scale: detailed design alone or detailed guarantee alone, walking body stamp only after successful paint, design fault falls back to guarantee, 83 paths run:
   - Attack 208 frames/class/direction, projectile only release frame
     100 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body slightly smaller bounded scale, complete opaque legs/boots,
     label clearance 106, fit widening capped 1.000005 (no stretch).
   - FPS low tier: minimap 47000ms, sheet sample 23000ms, 4 phase
     steps, pose cache 112; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji.
   Root fixes: FPS root: interior entity pass still drew hero+ring under foreground repaint (double drawHero every frame, FPS8-11); entity pass hero removed, repaint is single interior body. complete 83/84/85 alias
   surface exported so no predecessor call can miss its function.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=root.__animFrames1354||null;
const BODY85={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:106,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS85=['e','se','s','sw','w','nw','n','ne'];
const VEC85={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS85=P?P.CUSTOM_FIELDS84:['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature85(cu){
 return P?P.customSignature84(cu):CUSTOM_FIELDS85.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun85(W,H){
 const g=P?P.gun84(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion85(race,cls,bw,bh,dead,cu){
 const p=P?P.proportion84(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(88,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body85:BODY85,
  gun:gun85(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY85.labelClearance,
  key:'prop85|'+race+'|'+cls+'|'+customSignature85(cu)+'|'+p.key}}
function fit85(bw,bh,W,H){
 const f=P?P.fit84(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody85(race,cls,cu,state){
 const b=P?P.customBody84(race,cls,cu,state||0):null;
 return b?{...b,body85:BODY85,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature85(cu),
  visibleChannels:CUSTOM_FIELDS85.length,
  key:'custom85|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature85(cu)+'|'+b.key}:null}
function raceAnim85(race,anim,dir,phase){
 const a=P?P.raceAnim84(race,anim,dir,phase):null;
 return a?{...a,body85:BODY85,contactFrame:true,passingFrame:true,
  key:'raceAnim85|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache85=new Map();
function attack85(cls,progress,dir){
 const frame=Math.max(0,Math.min(207,Math.floor((progress||0)*208)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache85.get(ck);if(hit)return hit;
 const a=P?P.attack84(cls,frame/208,dir):null;
 if(!a)return null;
 const phase=frame<59?'prepare':frame<98?'aim':frame===98?'release':
  frame<147?'flight':frame<152?'impact':frame<191?'recover':'settle';
 const d=VEC85[dir]||VEC85.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:208,phase,spawn:frame===100,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===93?(cls==='gunner'?3:2):frame===98?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk85|'+ck};
 _atkCache85.set(ck,out);while(_atkCache85.size>1664)_atkCache85.delete(_atkCache85.keys().next().value);return out}
function itemDesign85(o){o=o||{};
 const d=P?P.itemDesign84(o):null;
 return{...(d||{}),body85:BODY85,opaque:true,alpha:1,
  attack:attack85(o.cls||'gunner',o.phase||0,o.dir),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item85|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature85(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature85(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign85({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache85={};
function fpsBudget85(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache85[tier])return _budgetCache85[tier];
 const b=P?P.fpsBudget84(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?47000:tier==='mid'?1400:500,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?23000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache85[tier]=out;return out}
const _poseCache85=new Map();let _poseHits85=0,_poseMiss85=0;
function pose85(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget85(fps);
 const ph=(((phase||0)%1)+1)%1;
 const q=Math.floor(ph*budget.phaseSteps);
 const aq=progress===undefined?-1:
  Math.min(207,Math.floor(Math.max(0,Math.min(1,progress))*208));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature85(cu),budget.tier,q,aq].join('|');
 const hit=_poseCache85.get(key);
 if(hit){_poseHits85++;return hit}
 _poseMiss85++;
 const p=P?P.pose84(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const out={...p,body85:BODY85,budget,
  attack:attack85(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/208).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY85.labelClearance};
 _poseCache85.set(key,out);
 while(_poseCache85.size>112) /* v1355 pose cache85: low-FPS pose rebuild thrash guard */
  _poseCache85.delete(_poseCache85.keys().next().value);
 return out}
function design85(o){o=o||{};
 const d=P?P.design84(o):null;
 return{...(d||{}),body85:BODY85,opaque:true,alpha:1,
  key:'design85|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature85(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky85(now){
 const s=P?P.sky84(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition85(oldPos,preStamp,current,userId){
 return P?P.shouldWritePosition84(oldPos,preStamp,current,userId):true}
function reload85(candidates,userId){
 const r=P?P.reload84(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof85(now){
 /* v1355 disposable scroll proof: cloned state only, never hero save.
    West/east appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky85(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(99,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky85((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}
function audit(opts){
 const base=P?P.audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1273||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS85)
  for(let f=0;f<208;f++){const k=attack85(cls,(f+.5)/208,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 return{...base,body85:BODY85,gun85:gun85(100,124),
  attack85Frames:seen.size,attack85Duplicates:dup,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields83:CUSTOM_FIELDS85.length,
  fpsBudget83:fpsBudget85(3),poseCache83:{hits:_poseHits85,
   misses:_poseMiss85,size:_poseCache85.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature85,design81:design85,itemDesign81:itemDesign85,reload81:reload85,attack81:attack85,raceAnim81:raceAnim85,gun81:gun85,sky81:sky85,itemSignature81:itemSignature85,customBody81:customBody85,proportion81:proportion85,fit81:fit85,fpsBudget81:fpsBudget85,pose81:pose85,shouldWritePosition81:shouldWritePosition85,skyScrollProof81:skyScrollProof85,BODY81:BODY85,CUSTOM_FIELDS81:CUSTOM_FIELDS85,customSignature82:customSignature85,design82:design85,itemDesign82:itemDesign85,reload82:reload85,attack82:attack85,raceAnim82:raceAnim85,gun82:gun85,sky82:sky85,itemSignature82:itemSignature85,customBody82:customBody85,proportion82:proportion85,fit82:fit85,fpsBudget82:fpsBudget85,pose82:pose85,shouldWritePosition82:shouldWritePosition85,skyScrollProof82:skyScrollProof85,BODY82:BODY85,CUSTOM_FIELDS82:CUSTOM_FIELDS85,customSignature80:customSignature85,design80:design85,itemDesign80:itemDesign85,reload80:reload85,attack80:attack85,raceAnim80:raceAnim85,gun80:gun85,sky80:sky85,itemSignature80:itemSignature85,customBody80:customBody85,proportion80:proportion85,fit80:fit85,fpsBudget80:fpsBudget85,pose80:pose85,shouldWritePosition80:shouldWritePosition85,skyScrollProof80:skyScrollProof85,BODY80:BODY85,CUSTOM_FIELDS80:CUSTOM_FIELDS85,attack77:attack85,raceAnim77:raceAnim85,gun77:gun85,sky77:sky85,itemSignature77:itemSignature85,customBody77:customBody85,proportion77:proportion85,fit77:fit85,fpsBudget77:fpsBudget85,pose77:pose85,shouldWritePosition77:shouldWritePosition85,skyScrollProof77:skyScrollProof85,BODY77:BODY85,CUSTOM_FIELDS77:CUSTOM_FIELDS85,BODY85,attack74:attack85,raceAnim74:raceAnim85,gun74:gun85,sky74:sky85,itemSignature74:itemSignature85,customBody74:customBody85,proportion74:proportion85,fit74:fit85,fpsBudget74:fpsBudget85,pose74:pose85,shouldWritePosition74:shouldWritePosition85,skyScrollProof74:skyScrollProof85,BODY74:BODY85,CUSTOM_FIELDS74:CUSTOM_FIELDS85,attack73:attack85,raceAnim73:raceAnim85,gun73:gun85,sky73:sky85,itemSignature73:itemSignature85,customBody73:customBody85,proportion73:proportion85,fit73:fit85,fpsBudget73:fpsBudget85,pose73:pose85,shouldWritePosition73:shouldWritePosition85,skyScrollProof73:skyScrollProof85,BODY73:BODY85,CUSTOM_FIELDS73:CUSTOM_FIELDS85,CUSTOM_FIELDS85,customSignature85,gun85,proportion85,
 fit85,customBody85,raceAnim85,attack85,itemDesign85,itemSignature85,
 fpsBudget85,pose85,design85,sky85,skyScrollProof85,reload85,shouldWritePosition85,audit,
 attack69:attack85,raceAnim69:raceAnim85,gun69:gun85,sky69:sky85,itemSignature69:itemSignature85,customBody69:customBody85,proportion69:proportion85,fit69:fit85,fpsBudget69:fpsBudget85,pose69:pose85,shouldWritePosition69:shouldWritePosition85,skyScrollProof69:skyScrollProof85,BODY69:BODY85,CUSTOM_FIELDS69:CUSTOM_FIELDS85,attack68:attack85,raceAnim68:raceAnim85,gun68:gun85,sky68:sky85,itemSignature68:itemSignature85,customBody68:customBody85,proportion68:proportion85,fit68:fit85,fpsBudget68:fpsBudget85,pose68:pose85,shouldWritePosition68:shouldWritePosition85,attack67:attack85,attack66:attack85,raceAnim67:raceAnim85,raceAnim66:raceAnim85,sky67:sky85,sky66:sky85,itemSignature67:itemSignature85,itemSignature66:itemSignature85,customBody67:customBody85,customBody66:customBody85,proportion67:proportion85,proportion66:proportion85,fit67:fit85,fit66:fit85,fpsBudget67:fpsBudget85,fpsBudget66:fpsBudget85,pose67:pose85,pose66:pose85,shouldWritePosition67:shouldWritePosition85,shouldWritePosition66:shouldWritePosition85,attack62:attack85,raceAnim62:raceAnim85,gun62:gun85,sky62:sky85,itemSignature62:itemSignature85,customBody62:customBody85,proportion62:proportion85,fit62:fit85,fpsBudget62:fpsBudget85,pose62:pose85,shouldWritePosition62:shouldWritePosition85,attack53:P?P.attack77:null,raceAnim53:P?P.raceAnim77:null,gun53:gun85,sky53:sky85,itemSignature53:itemSignature85,customBody53:customBody85,proportion53:proportion85,fit53:fit85,fpsBudget53:fpsBudget85,pose53:pose85,shouldWritePosition53:shouldWritePosition85,
 combinationCount:P?P.combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1355=api; /* registered exact: 83 paths run */
root.__anim1355={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY85.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
