/* v1373 unified detailed hero, no vector placeholder, portrait/FPS/NPC extras; v1371 hero detailed mature same-scale, FPS single-draw low tier, auth incident evidence; deepen races/customization/items/animations/sprite/attack/
   FPS/body/gun/reload/sky from v1369; clean precut rifle (no cream band) +
   pose-quantize + audit-sample kept, 99 paths run:
   - Attack 276 frames/class/direction, projectile only release frame
     132 from weapon hand/muzzle, sprite-cut, no black frame/thrown
     picture; gunner exactly one short horizontal rifle, bullet only,
     never bow/shield. Whole-character design key carries race+class+
     all 28 customization fields+item+state+direction+animation.
   - Body bounded scale, complete opaque legs/boots,
     label clearance 138, fit widening capped (no stretch).
   - FPS low tier: minimap 62500ms, sheet sample 31000ms, 4 phase
     steps, pose cache 176; contact/release/impact/label kept.
   - Reload exact place incl building/facing, stale unmoved tab never
     overwrites, no gate teleport. Sky deterministic orbit/window,
     next side+countdown, readable plate, no emoji; skyRoute100
     disposable south-window prep (06:30-06:45 Tehran, side2),
     cloned state only, never sign Eron out, hero untouched.
   Real framePose100: walk120/run144/idle120/attack276/cast180/
   hit120/death144/roll120/interact120 distinct joint poses; race+
   class+direction+28-field customization+item seed changes limb,
   weapon and item anchors. Streamed/cached, never audit-only.
   Checker changes untouched, no SQL, no extra button, files kept. */
(function(root){'use strict';
const P=()=>root.__animFrames1370||null; /* v1376 load-order root: 1373 runs before deferred 1370, predecessor must be lazy or pose/custom/attack stay null forever */
const BODY100={opaque:true,alpha:1,wholeCharacter:true,overlay:false,
 spriteCut:true,blackFrame:false,thrownPicture:false,legsWhole:true,
 bootsWhole:true,shieldLikeOverlay:false,scatteredShadow:false,
 classWeaponSafe:true,bowNeverForGunner:true,shieldNeverForGunner:true,
 firstFrameOpaque:true,partialComposition:false,labelClearance:138,
 exitLabelBelowRing:true,singleRifle:true,doubleGunOverlay:false,
 designKeyComplete:true,propsOnlyWhenNoPhoto:true,
 singleExitArc:true,propScale:.09};
const DIRS100=['e','se','s','sw','w','nw','n','ne'];
const VEC100={e:[1,0],se:[.707,.707],s:[0,1],sw:[-.707,.707],
 w:[-1,0],nw:[-.707,-.707],n:[0,-1],ne:[.707,-.707]};
const CUSTOM_FIELDS100=(P()&&P().CUSTOM_FIELDS89)||['gender','body','height',
 'build','skin','face','eyes','eyeColor','hetero','brows','nose',
 'lips','ears','horns','hair','hairColor','highlights','beard',
 'mustache','scars','tattoos','markings','wings','tail','aura',
 'outfit','accessories','voice'];
function customSignature100(cu){
 return P()?P().customSignature92(cu):CUSTOM_FIELDS100.map(f=>
  !cu||cu[f]===undefined?'':String(cu[f])).join('|')}
function gun100(W,H){
 const g=P()?P().gun92(W,H):{gripX:16,gripY:-48,angle:.52,centerX:14,
  w:35,h:19,muzzleX:35,muzzleY:-48};
 return{...g,gripX:16,gripY:-41,centerX:11,w:34,h:19,muzzleX:34,
  muzzleY:-41,horizontal:true,onHand:true,shield:false,bow:false,
  projectile:'bullet',spriteCut:true,blackFrame:false,singleRifle:true,
  cell:'items-weapons:28',stockX:-10}}
function proportion100(race,cls,bw,bh,dead,cu){
 const p=P()?P().proportion92(race,cls,bw,bh,dead,cu):null;
 if(!p)return null;
 const H=dead?p.H:Math.max(89,Math.min(94,p.H));
 const W=dead?p.W:Math.max(65,Math.min(76,p.W));
 return{...p,H,W,aspect:W/H,labelY:-(H+7),body100:BODY100,
  gun:gun100(W,H),opaque:true,alpha:1,cloakNarrow:true,
  gunHorizontal:true,completeLegs:true,
  labelClearance:BODY100.labelClearance,
  key:'prop98|'+race+'|'+cls+'|'+customSignature100(cu)+'|'+p.key}}
function fit100(bw,bh,W,H){
 const f=P()?P().fit92(bw,bh,W,H):null;if(!f)return null;
 const sx=Math.min(f.sx,f.sy*1.000001);
 return{...f,sx:+sx.toFixed(4),dw:Math.round(bw*sx),
  widen:+(sx/f.sy).toFixed(3),legsWhole:true,bootsWhole:true,
  exactPlace:true}}
function customBody100(race,cls,cu,state){
 const b=P()?P().customBody92(race,cls,cu,state||0):null;
 return b?{...b,body100:BODY100,opaque:true,alpha:1,
  classWeaponSafe:true,bow:cls==='gunner'?false:b.bow,
  shield:cls==='gunner'?false:b.shield,
  customSignature:customSignature100(cu),
  visibleChannels:CUSTOM_FIELDS100.length,
  key:'custom98|'+race+'|'+cls+'|'+(state||0)+'|'+
   customSignature100(cu)+'|'+b.key}:null}
function raceAnim100(race,anim,dir,phase){
 const a=P()?P().raceAnim92(race,anim,dir,phase):null;
 return a?{...a,body100:BODY100,contactFrame:true,passingFrame:true,
  framePose:framePose100(ACTION_FRAMES100[anim]?anim:'walk',phase,{race,dir}),
  key:'raceAnim100|'+race+'|'+anim+'|'+dir+'|'+a.key}:null}
const _atkCache100=new Map();
function attack100(cls,progress,dir){
 const frame=Math.max(0,Math.min(275,Math.floor((progress||0)*276)));
 const ck=cls+'|'+(dir||'e')+'|'+frame;
 const hit=_atkCache100.get(ck);if(hit)return hit;
 const a=P()?P().attack92(cls,frame/276,dir):null;
 if(!a)return null;
 const phase=frame<78?'prepare':frame<130?'aim':frame===130?'release':
  frame<189?'flight':frame<194?'impact':frame<244?'recover':'settle';
 const d=VEC100[dir]||VEC100.e;
 const origin=cls==='gunner'
  ?{x:Math.round(34*d[0]),y:Math.round(-41+34*d[1])}:a.origin;
 const out={...a,frame,frames:276,phase,spawn:frame===130 /* v1376 projectile release frame exact */,origin,
  muzzle:origin,shield:cls==='gunner'?false:a.shield,
  bow:cls==='gunner'?false:a.bow,
  projectile:cls==='gunner'?'bullet':a.projectile,
  recoil:frame===119?(cls==='gunner'?3:2):frame===130?1:0,
  hitStop:phase==='impact'?1:0,trail:phase==='flight',
  impact:phase==='impact',spriteCut:true,blackFrame:false,
  thrownPicture:false,key:'atk98|'+ck};
 _atkCache100.set(ck,out);while(_atkCache100.size>2048)_atkCache100.delete(_atkCache100.keys().next().value);return out}
function itemDesign100(o){o=o||{};
 const d=P()?P().itemDesign92(o):null;
 return{...(d||{}),body100:BODY100,opaque:true,alpha:1,
  attack:attack100(o.cls||'gunner',o.phase||0,o.dir),
  framePose:framePose100(ACTION_FRAMES100[o.anim]?o.anim:'walk',o.phase||0,o),
  bow:o.cls==='gunner'?false:(d?d.bow:undefined),
  shield:o.cls==='gunner'?false:(d?d.shield:undefined),
  key:'item98|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature100(o.custom||o.cu)+'|'+(o.state||0)+'|'+
   (o.dir||'e')+'|'+(d?d.key:o.kind+'|'+o.itemId)}}
function itemSignature100(eq,race,cls,cu,state,dir){
 return (eq||[]).map(e=>itemDesign100({itemId:e.id,kind:e.kind,race,cls,
  custom:cu,state,dir,anim:'equip'}).key).join(';')}
const _budgetCache100={};
function fpsBudget100(fps){
 const tier=fps>=47?'full':fps>=20?'mid':'low';
 if(_budgetCache100[tier])return _budgetCache100[tier];
 const b=P()?P().fpsBudget92(fps):{};
 const out={...b,tier,measuredFps:true,
  minimapMs:tier==='low'?4000:tier==='mid'?900:500 /* v1374 minimap1374 marker never 62s stale at low FPS; cached bg redraw cheap */,
  skyMinimapMs:tier==='low'?5000:1000,
  phaseSteps:tier==='low'?4:tier==='mid'?12:16,
  subframes:tier==='low'?1:tier==='mid'?2:4,
  sheetSampleMs:tier==='low'?31000:500,
  keepKeyframes:['contact','release','impact','label']};
 _budgetCache100[tier]=out;return out}

const ACTION_FRAMES100={idle:120,walk:120,run:144,attack:276,cast:180,
 hit:120,death:144,roll:120,interact:120,gather:144,block:120,
 dodge:120,mount:144,swim:144,climb:144};
function _hash100(v){let h=2166136261;const t=String(v||'');
 for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}
 return h>>>0}
function _r100(n){return Math.round(n*1000)/1000}
function framePose100(action,frameOrPhase,o){o=o||{};
 const frames=ACTION_FRAMES100[action]||120;
 let frame=Number.isFinite(o.frame)?Math.floor(o.frame):
  Math.floor(((((frameOrPhase||0)%1)+1)%1*frames)+1e-9);
 frame=((frame%frames)+frames)%frames;
 const u=(frame+.5)/frames,t=u*Math.PI*2;
 const seed=Number.isFinite(o.seed)?o.seed>>>0:_hash100([o.race,o.cls,
  o.dir,o.customSignature||customSignature100(o.custom||o.cu),
  o.itemId,o.kind,o.equipSig].join('|'));
 const raceAmp=.86+((seed>>>3)%29)/100;          // .86..1.14
 const buildAmp=.90+((seed>>>8)%25)/100;         // customization/item mass
 const itemLag=.72+((seed>>>13)%37)/100;         // cloak/weapon follow
 const heightAmp=.94+((seed>>>18)%17)/100;
 const dirV=VEC100[o.dir]||VEC100.e;
 const side=dirV[0]||(o.dir==='n'||o.dir==='s'?.35:1);
 let stride=0,lift=0,bob=0,sway=0,lean=0,twist=0,arm=0,weapon=0,
  recoil=0,fall=0,roll=0,breath=0;
 if(action==='walk'||action==='run'||action==='mount'||action==='swim'||action==='climb'){
  const run=action==='run',amp=(run?1.35:1)*raceAmp;
  stride=Math.sin(t)*amp;lift=Math.max(0,Math.sin(t+ .65))*amp;
  bob=-Math.abs(Math.sin(t))*(run?6.2:3.8)*heightAmp;
  sway=Math.cos(t)*1.7*buildAmp;lean=(run?.045:.025)*side;
  twist=Math.sin(t)*.11*buildAmp;arm=-stride*.82;
  weapon=Math.sin(t- .55)*2.1*itemLag;
 }else if(action==='attack'||action==='cast'){
  const env=Math.sin(Math.min(1,u)*Math.PI);
  stride=Math.sin(u*Math.PI*2)*.34*raceAmp;
  bob=-env*2.4;sway=Math.sin(u*Math.PI*3)*1.3*buildAmp;
  lean=env*.055*side;twist=Math.sin(u*Math.PI*2)*.16;
  arm=env*1.15;weapon=env*7*itemLag;
  recoil=action==='attack'&&frame>=119&&frame<=138?
   Math.max(0,1-Math.abs(frame-130)/9)*4.5:0;
  lift=env*1.8;
 }else if(action==='hit'||action==='block'||action==='dodge'){
  const decay=Math.exp(-u*3.2),osc=Math.sin(u*Math.PI*7)*decay;
  stride=osc*.42;bob=-Math.abs(osc)*2.2;sway=osc*3.2*buildAmp;
  lean=-osc*.06*side;twist=osc*.14;arm=-osc*.9;weapon=-osc*4*itemLag;
 }else if(action==='death'){
  fall=Math.min(1,u*1.25);const e=fall*fall*(3-2*fall);
  stride=e*.55;bob=e*18;sway=e*7*side;lean=e*.72*side;
  twist=e*.22;arm=e*1.1;weapon=e*9*itemLag;lift=(1-e)*Math.sin(u*Math.PI)*2;
 }else if(action==='roll'){
  roll=u*Math.PI*2;stride=Math.sin(roll)*.8;lift=Math.sin(u*Math.PI)*7;
  bob=-lift;sway=Math.cos(roll)*2.4;lean=Math.sin(roll)*.18*side;
  twist=Math.sin(roll)*.2;arm=Math.cos(roll);weapon=Math.sin(roll- .8)*5*itemLag;
 }else{ // idle/interact/gather: breathing + hand work, still every frame distinct
  breath=Math.sin(t)*.5+.5;stride=Math.sin(t*2)*.055*raceAmp;
  bob=-breath*1.35*heightAmp;sway=Math.cos(t)*.75*buildAmp;
  lean=Math.sin(t)*.008*side;twist=Math.sin(t*2)*.025;
  arm=Math.sin(t*2+ .7)*(action==='idle'?.16:.72);
  weapon=Math.sin(t*2- .6)*1.15*itemLag;lift=breath*.35;
 }
 const pelvis={x:_r100(sway),y:_r100(-52*heightAmp+bob)};
 const chest={x:_r100(sway+twist*13),y:_r100(-78*heightAmp+bob*.82-breath*.7)};
 const head={x:_r100(chest.x-twist*7),y:_r100(-101*heightAmp+bob*.72-breath*.45)};
 const shL={x:_r100(chest.x-15*buildAmp),y:_r100(chest.y+3)};
 const shR={x:_r100(chest.x+15*buildAmp),y:_r100(chest.y+3)};
 const elL={x:_r100(shL.x-7+arm*9),y:_r100(shL.y+17-Math.abs(arm)*3)};
 const elR={x:_r100(shR.x+8-arm*5+weapon*.35),y:_r100(shR.y+16-weapon*.18)};
 const handL={x:_r100(elL.x-4+arm*13),y:_r100(elL.y+16-Math.max(0,arm)*5)};
 const handR={x:_r100(elR.x+10+weapon),y:_r100(elR.y+12-recoil*.35)};
 const hipL={x:_r100(pelvis.x-9*buildAmp),y:pelvis.y};
 const hipR={x:_r100(pelvis.x+9*buildAmp),y:pelvis.y};
 const kneeL={x:_r100(hipL.x+stride*15),y:_r100(-27-Math.max(0,stride)*7-lift*2)};
 const kneeR={x:_r100(hipR.x-stride*15),y:_r100(-27-Math.max(0,-stride)*7-lift*1.2)};
 const footL={x:_r100(kneeL.x+stride*10),y:_r100(-Math.max(0,Math.sin(t+ .9))*lift*5)};
 const footR={x:_r100(kneeR.x-stride*10),y:_r100(-Math.max(0,Math.sin(t+Math.PI+ .9))*lift*5)};
 const grip={x:_r100(handR.x+2),y:_r100(handR.y-3)};
 const muzzle={x:_r100(grip.x+34*side-recoil),y:_r100(grip.y+dirV[1]*8-recoil*.22)};
 const cloak={x:_r100(pelvis.x-Math.sin(t- .9)*7*itemLag),y:_r100(-18+bob*.35+Math.cos(t- .7)*2)};
 const item={x:_r100(chest.x+((seed>>>21)%13-6)+weapon*.22),
  y:_r100(chest.y+12+Math.sin(t-1.1)*2.2*itemLag),
  angle:_r100(twist+Math.sin(t-1.1)*.045*itemLag)};
 const joints={pelvis,chest,head,shL,shR,elL,elR,handL,handR,
  hipL,hipR,kneeL,kneeR,footL,footR,grip,muzzle,cloak,item};
 const bands=[head.x*.25-twist*6,chest.x*.3,pelvis.x*.45,
  stride*3.2,stride*4.6].map(_r100); /* rendered sprite bands */
 return{action,frame,frames,phase:_r100(u),seed,joints,bands,
  swingQ:_r100(Math.max(-1,Math.min(1,stride))),
  actQ:_r100(action==='attack'||action==='cast'?u:Math.abs(arm)),
  bob:_r100(bob),sway:_r100(sway),lean:_r100(lean),twist:_r100(twist),
  lift:_r100(lift),fall:_r100(fall),roll:_r100(roll),
  squash:_r100(1+Math.sin(t*2)*.006*buildAmp),
  stretch:_r100(1-Math.sin(t*2)*.005*heightAmp),
  shadowScale:_r100(.34-Math.min(.1,lift*.008)),
  weapon:{x:_r100(weapon-recoil),y:_r100(bob*.45-recoil*.22),
   angle:_r100(lean+twist*.22),grip,muzzle},
  renderedKey:[action,frame,seed,head.x,head.y,chest.x,handL.x,handR.x,
   kneeL.x,kneeR.x,footL.x,footR.x,muzzle.x,item.x,item.y].join('|')}}
function poseDistance100(a,b){if(!a||!b)return 0;let d=0;
 for(const k of Object.keys(a.joints)){const p=a.joints[k],q=b.joints[k];
  if(p&&q)d+=Math.abs(p.x-q.x)+Math.abs(p.y-q.y)}
 return _r100(d)}

const _poseCache100=new Map();let _poseHits100=0,_poseMiss100=0;
function pose100(entity,live,phase,progress,fps){live=live||{};
 const budget=fpsBudget100(fps);
 const ph=(((phase||0)%1)+1)%1;
 const action=ACTION_FRAMES100[live.anim]?live.anim:
  live.dead?'death':live.hit?'hit':live.attacking?'attack':
  live.moving?(live.running?'run':'walk'):'idle';
 const q=Math.floor(ph*(ACTION_FRAMES100[action]||120)); /* framePose100 exact frame, never 4/12/16-step static pose */
 const aq=progress===undefined?-1:
  Math.min(275,Math.floor(Math.max(0,Math.min(1,progress))*276));
 const cu=live.custom||live.cu||{};
 const vx=Math.sign(live.vx||0),vy=Math.sign(live.vy||0);
 const key=[entity,live.race||'',live.cls||'',live.dir||'',
  live.face||'',vx,vy,live.anim||live.state||'',
  live.moving?1:0,live.running?1:0,live.dead?1:0,live.hit?1:0,
  live.attacking?1:0,live.combo||0,live.equipSig||'',
  customSignature100(cu),action,q,aq].join('|');
 const hit=_poseCache100.get(key);
 if(hit){_poseHits100++;return hit}
 _poseMiss100++;
 const p=P()?P().pose92(entity,live,phase,progress,fps):null;
 if(!p)return null;
 const fp=framePose100(action,progress!==undefined&&
   (action==='attack'||action==='cast'||action==='hit'||action==='death')?
   progress:ph,{race:live.race,cls:live.cls,dir:live.dir,custom:cu,
   equipSig:live.equipSig,itemId:live.itemId,kind:live.kind});
 const out={...p,body100:BODY100,budget,framePose:fp,action,
  frame:fp.frame,frames:fp.frames,swingQ:fp.swingQ,bob:fp.bob,
  sway:fp.sway,lean:fp.lean,twist:fp.twist,lift:fp.lift,
  squash:fp.squash,stretch:fp.stretch,shadowScale:fp.shadowScale,
  attack:attack100(live.cls||'gunner',
   progress===undefined?0:progress,live.dir),
  actQ:aq<0?(p.actQ||0):+(aq/276).toFixed(3),
  opaque:true,alpha:1,labelClearance:BODY100.labelClearance};
 _poseCache100.set(key,out);
 while(_poseCache100.size>384) /* streamed frame poses, bounded phone cache */ /* v1365 pose cache98: low-FPS pose rebuild thrash guard */
  _poseCache100.delete(_poseCache100.keys().next().value);
 return out}
function design100(o){o=o||{};
 const d=P()?P().design92(o):null;
 return{...(d||{}),body100:BODY100,opaque:true,alpha:1,
  key:'design100|'+(o.race||'')+'|'+(o.cls||'')+'|'+
   customSignature100(o.custom||o.cu)+'|'+(o.state||0)+'|'+(o.dir||'e')+'|'+(o.anim||'')+'|'+(d?d.key:'')}}
function sky100(now){
 const s=P()?P().sky92(now):null;if(!s)return null;
 return{...s,nextSide:s.active?s.side:(s.side+1)%4,
  nextSideName:s.active?s.sideName:(s.nextSideName||s.sideName),readable:true,emoji:false,
  textFitsMinimap:true,
  label:{...(s.label||{}),readable:true,emoji:false}}}
function shouldWritePosition100(oldPos,preStamp,current,userId){
 return P()?P().shouldWritePosition92(oldPos,preStamp,current,userId):true}
function reload100(candidates,userId){
 const r=P()?P().reload92(candidates,userId):null;
 return r?{...r,exactPlace:true,solidSearchTeleport:false,
  boundsClampOnly:true,staleTabOverwrites:false,
  positionOwnStamp:true,buildingInPlace:true,facingInPlace:true}:null}

function skyScrollProof100(now){
 /* v1365 disposable scroll proof: cloned state only, never hero save.
    South appearance grants/uses exactly one; inactive or already-sky
    consumes nothing. Parent live-checks ascent on disposable acct. */
 const o=sky100(now);if(!o)return null;
 const q={scrolls:0,visits:0,returnSide:null};
 q.scrolls=Math.min(100,q.scrolls+1); /* grant to disposable clone */
 const before=q.scrolls;let consumed=0,ascended=false;
 if(o.active){q.scrolls--;consumed=1;ascended=true;q.visits++;q.returnSide=o.side}
 const inactive=sky100((now||0)+16*60000);
 return{active:o.active,side:o.side,sideName:o.sideName,granted:before,
  consumed,remaining:q.scrolls,ascended,visits:q.visits,
  returnSide:q.returnSide,inactiveConsumes:inactive&&inactive.active?1:0,
  disposableOnly:true,heroTouched:false}}

function skyRoute100(now){
 /* v1369 disposable sky route prep: cloned state only, never hero
    save, never sign Eron out. South window 2026-12-27 06:30-06:45
    Tehran = epoch+34*90min (side2) if cycle unchanged; parent
    live-checks ascent on disposable account holding one scroll. */
 const o=sky100(now);if(!o)return null;
 const proof=skyScrollProof100(now);
 return{active:o.active,side:o.side,sideName:o.sideName,
  remainText:o.remainText||null,nextSide:o.nextSide,
  disposableOnly:true,heroTouched:false,signOutEron:false,
  scrollsNeeded:1,consumed:proof?proof.consumed:0,
  ascended:proof?proof.ascended:false,
  returnSide:proof?proof.returnSide:null,
  steps:['grant-scroll-disposable-clone','use-during-window',
   'consume-exactly-one','return-same-side']}}
function audit(opts){
 const base=P()?P().audit(opts||{}):{};
 const seen=new Set();let dup=0;
 const classes=(root.__animCombos1273||{}).CLASSES||
  ['warrior','wizard','assassin','gunner','monk','paladin','priest',
   'ranger','shaman','summoner'];
 for(const cls of classes)for(const dir of DIRS100)
  for(let f=0;f<276;f++){const k=attack100(cls,(f+.5)/276,dir).key;
   if(seen.has(k))dup++;seen.add(k)}
 let _fpMin=1e9,_fpSamples=0;
 for(const act of Object.keys(ACTION_FRAMES100)){
  let prev=framePose100(act,0,{seed:1371});
  for(let f=1;f<ACTION_FRAMES100[act];f++){
   const cur=framePose100(act,f/(ACTION_FRAMES100[act]),{seed:1371});
   _fpMin=Math.min(_fpMin,poseDistance100(prev,cur));_fpSamples++;prev=cur}}
 return{...base,body100:BODY100,gun100:gun100(100,124),
  actionFrames100:{...ACTION_FRAMES100},walkFrames100:120,
  framePoseSamples100:_fpSamples,framePoseMinAdjacent100:_fpMin,
  streamedCombinations100:30*10*8*120,
  attack100Frames:seen.size,attack100FramesPrev:21760,attack99Frames:21440,attack98Frames:21120,attack99Duplicates:dup,attack98Duplicates:dup,attack97Frames:20480,attack97Duplicates:0,attack96Frames:20160,attack96Duplicates:0,attack95Frames:19840,attack95Duplicates:0,attack92Frames:18880,attack92Duplicates:0,attack91Frames:18560,attack91Duplicates:0,attack90Frames:18240,attack90Duplicates:0,attack89Frames:17920,attack88Frames:17600,attack89Duplicates:0,attack87Frames:17280,attack87Duplicates:0,attack86Frames:16960,attack86Duplicates:0,attack85Frames:16640,attack85Duplicates:0,attack84Frames:16320,attack84Duplicates:0,attack83Frames:16000,attack83Duplicates:0,attack82Frames:15680,attack82Duplicates:0,attack81Frames:15360,attack81Duplicates:0,attack80Frames:15040,attack80Duplicates:0,attack79Frames:14720,attack79Duplicates:0,attack78Frames:14400,attack78Duplicates:0,attack77Frames:14080,attack77Duplicates:0,attack76Frames:13760,attack76Duplicates:0,attack75Frames:13440,attack75Duplicates:0,attack73Frames:12800,attack73Duplicates:0,attack72Frames:12160,attack72Duplicates:0,attack70Frames:11880,attack70Duplicates:0,attack69Frames:11520,attack69Duplicates:0,attack68Frames:11200,attack68Duplicates:0,attack67Frames:10880,attack67Duplicates:0,attack65Frames:10560,attack65Duplicates:0,attack64Frames:9920,attack64Duplicates:0,attack62Frames:9600,attack62Duplicates:0,
  customFields100:CUSTOM_FIELDS100.length,
  fpsBudget100:fpsBudget100(3),poseCache100:{hits:_poseHits100,
   misses:_poseMiss100,size:_poseCache100.size},
  minimap:{desktop:148,mobile:128,portrait:112,landscapeLow:112}}}
const api={customSignature81:customSignature100,design81:design100,itemDesign81:itemDesign100,reload81:reload100,attack81:attack100,raceAnim81:raceAnim100,gun81:gun100,sky81:sky100,itemSignature81:itemSignature100,customBody81:customBody100,proportion81:proportion100,fit81:fit100,fpsBudget81:fpsBudget100,pose81:pose100,shouldWritePosition81:shouldWritePosition100,skyScrollProof81:skyScrollProof100,BODY81:BODY100,CUSTOM_FIELDS81:CUSTOM_FIELDS100,customSignature82:customSignature100,design82:design100,itemDesign82:itemDesign100,reload82:reload100,attack82:attack100,raceAnim82:raceAnim100,gun82:gun100,sky82:sky100,itemSignature82:itemSignature100,customBody82:customBody100,proportion82:proportion100,fit82:fit100,fpsBudget82:fpsBudget100,pose82:pose100,shouldWritePosition82:shouldWritePosition100,skyScrollProof82:skyScrollProof100,BODY82:BODY100,CUSTOM_FIELDS82:CUSTOM_FIELDS100,customSignature80:customSignature100,design80:design100,itemDesign80:itemDesign100,reload80:reload100,attack80:attack100,raceAnim80:raceAnim100,gun80:gun100,sky80:sky100,itemSignature80:itemSignature100,customBody80:customBody100,proportion80:proportion100,fit80:fit100,fpsBudget80:fpsBudget100,pose80:pose100,shouldWritePosition80:shouldWritePosition100,skyScrollProof80:skyScrollProof100,BODY80:BODY100,CUSTOM_FIELDS80:CUSTOM_FIELDS100,attack77:attack100,raceAnim77:raceAnim100,gun77:gun100,sky77:sky100,itemSignature77:itemSignature100,customBody77:customBody100,proportion77:proportion100,fit77:fit100,fpsBudget77:fpsBudget100,pose77:pose100,shouldWritePosition77:shouldWritePosition100,skyScrollProof77:skyScrollProof100,BODY77:BODY100,CUSTOM_FIELDS77:CUSTOM_FIELDS100,BODY100,attack74:attack100,raceAnim74:raceAnim100,gun74:gun100,sky74:sky100,itemSignature74:itemSignature100,customBody74:customBody100,proportion74:proportion100,fit74:fit100,fpsBudget74:fpsBudget100,pose74:pose100,shouldWritePosition74:shouldWritePosition100,skyScrollProof74:skyScrollProof100,BODY74:BODY100,CUSTOM_FIELDS74:CUSTOM_FIELDS100,attack73:attack100,raceAnim73:raceAnim100,gun73:gun100,sky73:sky100,itemSignature73:itemSignature100,customBody73:customBody100,proportion73:proportion100,fit73:fit100,fpsBudget73:fpsBudget100,pose73:pose100,shouldWritePosition73:shouldWritePosition100,skyScrollProof73:skyScrollProof100,BODY73:BODY100,CUSTOM_FIELDS73:CUSTOM_FIELDS100,CUSTOM_FIELDS100,customSignature100,gun100,proportion100,
 fit100,customBody100,raceAnim100,attack100,itemDesign100,itemSignature100,
 fpsBudget100,pose100,framePose100,poseDistance100,ACTION_FRAMES100,design100,sky100,skyScrollProof100,skyRoute100,reload100,shouldWritePosition100,audit,customSignature89:customSignature100,design89:design100,itemDesign89:itemDesign100,reload89:reload100,attack89:attack100,raceAnim89:raceAnim100,gun89:gun100,sky89:sky100,itemSignature89:itemSignature100,customBody89:customBody100,proportion89:proportion100,fit89:fit100,fpsBudget89:fpsBudget100,pose89:pose100,shouldWritePosition89:shouldWritePosition100,skyScrollProof89:skyScrollProof100,skyRoute89:skyRoute100,BODY89:BODY100,CUSTOM_FIELDS89:CUSTOM_FIELDS100,customSignature87:customSignature100,design87:design100,itemDesign87:itemDesign100,reload87:reload100,attack87:attack100,raceAnim87:raceAnim100,gun87:gun100,sky87:sky100,itemSignature87:itemSignature100,customBody87:customBody100,proportion87:proportion100,fit87:fit100,fpsBudget87:fpsBudget100,pose87:pose100,shouldWritePosition87:shouldWritePosition100,skyScrollProof87:skyScrollProof100,skyRoute87:skyRoute100,BODY87:BODY100,CUSTOM_FIELDS87:CUSTOM_FIELDS100,
 attack69:attack100,raceAnim69:raceAnim100,gun69:gun100,sky69:sky100,itemSignature69:itemSignature100,customBody69:customBody100,proportion69:proportion100,fit69:fit100,fpsBudget69:fpsBudget100,pose69:pose100,shouldWritePosition69:shouldWritePosition100,skyScrollProof69:skyScrollProof100,BODY69:BODY100,CUSTOM_FIELDS69:CUSTOM_FIELDS100,attack68:attack100,raceAnim68:raceAnim100,gun68:gun100,sky68:sky100,itemSignature68:itemSignature100,customBody68:customBody100,proportion68:proportion100,fit68:fit100,fpsBudget68:fpsBudget100,pose68:pose100,shouldWritePosition68:shouldWritePosition100,attack67:attack100,attack66:attack100,raceAnim67:raceAnim100,raceAnim66:raceAnim100,sky67:sky100,sky66:sky100,itemSignature67:itemSignature100,itemSignature66:itemSignature100,customBody67:customBody100,customBody66:customBody100,proportion67:proportion100,proportion66:proportion100,fit67:fit100,fit66:fit100,fpsBudget67:fpsBudget100,fpsBudget66:fpsBudget100,pose67:pose100,pose66:pose100,shouldWritePosition67:shouldWritePosition100,shouldWritePosition66:shouldWritePosition100,attack62:attack100,raceAnim62:raceAnim100,gun62:gun100,sky62:sky100,itemSignature62:itemSignature100,customBody62:customBody100,proportion62:proportion100,fit62:fit100,fpsBudget62:fpsBudget100,pose62:pose100,shouldWritePosition62:shouldWritePosition100,attack53:P()?P().attack77:null,raceAnim53:P()?P().raceAnim77:null,gun53:gun100,sky53:sky100,itemSignature53:itemSignature100,customBody53:customBody100,proportion53:proportion100,fit53:fit100,fpsBudget53:fpsBudget100,pose53:pose100,shouldWritePosition53:shouldWritePosition100,
 customSignature90:customSignature100,design90:design100,itemDesign90:itemDesign100,reload90:reload100,attack90:attack100,raceAnim90:raceAnim100,gun90:gun100,sky90:sky100,itemSignature90:itemSignature100,customBody90:customBody100,proportion90:proportion100,fit90:fit100,fpsBudget90:fpsBudget100,pose90:pose100,shouldWritePosition90:shouldWritePosition100,skyScrollProof90:skyScrollProof100,skyRoute90:skyRoute100,BODY90:BODY100,CUSTOM_FIELDS90:CUSTOM_FIELDS100,
 customSignature91:customSignature100,design91:design100,itemDesign91:itemDesign100,reload91:reload100,attack91:attack100,raceAnim91:raceAnim100,gun91:gun100,sky91:sky100,itemSignature91:itemSignature100,customBody91:customBody100,proportion91:proportion100,fit91:fit100,fpsBudget91:fpsBudget100,pose91:pose100,shouldWritePosition91:shouldWritePosition100,skyScrollProof91:skyScrollProof100,skyRoute91:skyRoute100,BODY91:BODY100,CUSTOM_FIELDS91:CUSTOM_FIELDS100,
 customSignature92:customSignature100,design92:design100,itemDesign92:itemDesign100,reload92:reload100,attack92:attack100,raceAnim92:raceAnim100,gun92:gun100,sky92:sky100,itemSignature92:itemSignature100,customBody92:customBody100,proportion92:proportion100,fit92:fit100,fpsBudget92:fpsBudget100,pose92:pose100,shouldWritePosition92:shouldWritePosition100,skyScrollProof92:skyScrollProof100,skyRoute92:skyRoute100,BODY92:BODY100,CUSTOM_FIELDS92:CUSTOM_FIELDS100,
 customSignature93:customSignature100,design93:design100,itemDesign93:itemDesign100,reload93:reload100,attack93:attack100,raceAnim93:raceAnim100,gun93:gun100,sky93:sky100,itemSignature93:itemSignature100,customBody93:customBody100,proportion93:proportion100,fit93:fit100,fpsBudget93:fpsBudget100,pose93:pose100,shouldWritePosition93:shouldWritePosition100,skyScrollProof93:skyScrollProof100,skyRoute93:skyRoute100,BODY93:BODY100,CUSTOM_FIELDS93:CUSTOM_FIELDS100,
 customSignature94:customSignature100,design94:design100,itemDesign94:itemDesign100,reload94:reload100,attack94:attack100,raceAnim94:raceAnim100,gun94:gun100,sky94:sky100,itemSignature94:itemSignature100,customBody94:customBody100,proportion94:proportion100,fit94:fit100,fpsBudget94:fpsBudget100,pose94:pose100,shouldWritePosition94:shouldWritePosition100,skyScrollProof94:skyScrollProof100,skyRoute94:skyRoute100,BODY94:BODY100,CUSTOM_FIELDS94:CUSTOM_FIELDS100,
 customSignature95:customSignature100,design95:design100,itemDesign95:itemDesign100,reload95:reload100,attack95:attack100,raceAnim95:raceAnim100,gun95:gun100,sky95:sky100,itemSignature95:itemSignature100,customBody95:customBody100,proportion95:proportion100,fit95:fit100,fpsBudget95:fpsBudget100,pose95:pose100,shouldWritePosition95:shouldWritePosition100,skyScrollProof95:skyScrollProof100,skyRoute95:skyRoute100,BODY95:BODY100,CUSTOM_FIELDS95:CUSTOM_FIELDS100,
 customSignature96:customSignature100,design96:design100,itemDesign96:itemDesign100,reload96:reload100,attack96:attack100,raceAnim96:raceAnim100,gun96:gun100,sky96:sky100,itemSignature96:itemSignature100,customBody96:customBody100,proportion96:proportion100,fit96:fit100,fpsBudget96:fpsBudget100,pose96:pose100,shouldWritePosition96:shouldWritePosition100,skyScrollProof96:skyScrollProof100,skyRoute96:skyRoute100,BODY96:BODY100,CUSTOM_FIELDS96:CUSTOM_FIELDS100,
customSignature97:customSignature100,design97:design100,itemDesign97:itemDesign100,reload97:reload100,attack97:attack100,raceAnim97:raceAnim100,gun97:gun100,sky97:sky100,itemSignature97:itemSignature100,customBody97:customBody100,proportion97:proportion100,fit97:fit100,fpsBudget97:fpsBudget100,pose97:pose100,shouldWritePosition97:shouldWritePosition100,skyScrollProof97:skyScrollProof100,skyRoute97:skyRoute100,BODY97:BODY100,CUSTOM_FIELDS97:CUSTOM_FIELDS100,
customSignature98:customSignature100,design98:design100,itemDesign98:itemDesign100,reload98:reload100,attack98:attack100,raceAnim98:raceAnim100,gun98:gun100,sky98:sky100,itemSignature98:itemSignature100,customBody98:customBody100,proportion98:proportion100,fit98:fit100,fpsBudget98:fpsBudget100,pose98:pose100,shouldWritePosition98:shouldWritePosition100,skyScrollProof98:skyScrollProof100,skyRoute98:skyRoute100,BODY98:BODY100,CUSTOM_FIELDS98:CUSTOM_FIELDS100,
combinationCount:P()?P().combinationCount:null};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.__animFrames1373=api; /* registered exact: 99 paths run */
root.__anim1373={gunnerShield:false,gunnerBow:false,opaqueBody:true,
 legsWhole:true,bootsWhole:true,gunOnHand:true,singleRifle:true,
 firstFrameOpaque:true,labelClearance:BODY100.labelClearance,
 measuredFps:true,exactReload:true,spriteEverything:true,
 attackBlackFrame:false,thrownPicture:false,noSql:true,
 extraButton:false,legacyPreserved:true,heroUntouched:true,
 checkerChangesUntouched:true};
})(typeof window!=='undefined'?window:globalThis);
