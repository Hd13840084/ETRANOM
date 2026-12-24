import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
const reset=read('assets/outside-reset-clash-v959.js');
const env=read('assets/env-props-v235.js');
for(const k of ['continuousRoadNetwork991:true',
  'cleanCobble991:true','roadClippedAtHouse991:true',
  'uprightJoinedFence991:true','gateLaneOpen991:true',
  'clickRoutesViaGate991:true','wholeBodySolid991:true',
  'entranceNotchOnly991:true','fadeOnlyOccluded991:true',
  'gateWalkTransfer991:true','destinationRingClears991:true',
  'extraButton:false'])
  assert.ok(reset.includes(k),k);
/* clean cobble texture committed, light, referenced */
assert.ok(reset.includes('outside-ground-stone-v991.webp'));
assert.ok(!reset.includes('outside-ground-stone-v990.webp'),
  'green-line cobble deleted');
const stone=fs.statSync('assets/outside-ground-stone-v991.webp');
assert.ok(stone.size>20000&&stone.size<200000,
  'stone texture light '+stone.size);
/* roads: straight clean edges, overlapped joins, segment cull */
assert.ok(!reset.includes('Math.sin(py*.01)*7'),
  'jagged wavy road edge deleted');
assert.ok(reset.includes('stoneSeg991(g,r.x-60,sy-75'),
  'street extended past district seam');
assert.ok(reset.includes('stoneSeg991(g,ax-85,r.y-60'),
  'avenue extended past district seam');
assert.ok(reset.includes('segment/chunk intersection'),
  'L-path leg no longer cut at chunk borders');
/* fence: per-bay rails, upright hero-scale posts */
assert.ok(reset.includes('px(i)-13,py(i)-80,26,80'),
  'upright posts at correct scale');
assert.ok(!reset.includes('x0+dx*t-17,y0+dy*t-118,34,118'),
  'oversized posts deleted');
assert.ok(!reset.includes('for(const lift989 of[92,52])'),
  'whole-run stretched rail deleted');
/* hero ring at feet, lamp halo soft */
assert.ok(idx.includes('ellipse(hero.x,hero.y-1,31,8.5'),
  'hero ring glued at feet');
assert.ok(env.includes('__lampHalo991')&&
  env.includes('createRadialGradient'),
  'soft cached lamp halo');
assert.ok(!env.includes("rgba(255,190,80,.18)"),
  'hard-edged lamp circle deleted');
/* FPS lean kept */
assert.ok(reset.includes(
  'quota={npc:4,building:10,prop:4,soft:2,label:2}'));

const draws=[];
function fakeCtx(){return{save(){},restore(){},beginPath(){},
  closePath(){},moveTo(){},lineTo(){},ellipse(){},arc(){},
  fill(){},stroke(){},fillRect(){},strokeRect(){},
  drawImage(...a){draws.push(a)},translate(){},rotate(){},
  scale(){},clip(){},rect(){},roundRect(){},setLineDash(){},
  quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  createPattern:()=>({}),
  fillStyle:'',strokeStyle:'',lineWidth:1,lineCap:'',
  lineJoin:'',globalAlpha:1,globalCompositeOperation:'',
  shadowBlur:0,imageSmoothingEnabled:true,
  imageSmoothingQuality:'high'}}
const plate={naturalWidth:1440,naturalHeight:1424,src:'plate'};
const spec11=['city',[315,175,575,390],.5];
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1000,y:1500,actionT:0,vx:0,vy:0},
  heroAlpha:1,S:{houseBuild:null},
  outsidePlots:[{district:1,plot:1,house_type:11}],
  near:null,_frame919:1,viewBox:{x0:0,y0:0,x1:2500,y1:2500},
  perfScale:1,entranceAnim:null,panelOpen:false,x:fakeCtx(),
  moveTarget:null,holdTarget:null,__travel991:[],
  travelTo:(...a)=>ctx.__travel991.push(a),
  label(){},drawEnvSpriteAt(){return true},drawNpc(){},
  plateReady:()=>true,
  loadPlate:(img,src)=>({...plate,src}),Image:class{},
  envAtlas:plate,outGatePlate859:plate,
  outLandmarkPlates865:{grain:plate,iron:plate},
  outRealPlots866:{},outRealPlates866:{root:plate,sky:plate,swamp:plate},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1),'#3a6d4a']),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'',
    querySelector:()=>null}),
    createElement:()=>({width:0,height:0,
      getContext:()=>fakeCtx()})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],drawOutside(){},drawGround(){},
  drawRoads(){},drawHeroRing(){},drawHero(){},drawCompanion(){},
  solidAt:()=>false,findNear:()=>null,interact(){},
  drawMini(){},drawInterior(){},myPlot:()=>null,
  plotPos:()=>({x:1000,y:1000}),
  plotAt:(px,py)=>({district:1,plot:1,x:1000,y:1000,
    d:Math.hypot(px-1000,py-1000)}),
  activePlots959:d=>d===1?[1]:[],
  outWater:()=>[],placeNpcs:()=>[],
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
  drawConstruction253(){},
  moveHero(){ctx.hero.x+=ctx.__dx991||0;
    ctx.hero.y+=ctx.__dy991||0}};
ctx.window=ctx;
ctx.__outsideCityDetail946={
  building:(d,q,side)=>({district:d,quarter:q,side,
    x:1800,baseY:1000,w:400,h:400,spec:spec11,
    name:'خانه تزئینی',ring:{x:1800,y:1042}}),
  quarters946:Array.from({length:50},
    ()=>({neighbours:[],courts:[],garden:[]}))};
ctx.__outsideQuarterHalls917={
  hall:(d,q)=>({district:d,quarter:q,x:2600,baseY:1000,
    w:400,h:400,spec:spec11,name:'تالار',
    ring:{x:2600,y:1042}}),
  props:()=>[]};
vm.createContext(ctx);
vm.runInContext(read('assets/outside-sprites-v989.js'),ctx);
vm.runInContext(reset,ctx);
const A=ctx.window.__outside991;
assert.ok(A&&A.continuousRoadNetwork991&&A.extraButton===false);

/* road continuity: no cut = one segment; house footprint
   clips the segment exactly at its wall, never through it */
assert.equal(JSON.stringify(A.splitSeg991(0,4096,[])),'[[0,4096]]');
assert.equal(JSON.stringify(
  A.splitSeg991(0,4096,[[1000,1400]])),'[[0,1000],[1400,4096]]');
assert.equal(JSON.stringify(
  A.splitSeg991(0,4096,[[0,500],[3500,4096]])),'[[500,3500]]');
const blockers=A.roadBlockers991(0,0,4096,3000);
assert.ok(blockers.some(b=>Math.abs(b.x0-(1800-176))<2),
  'decorative house footprint clips road');
assert.ok(blockers.some(b=>Math.abs(b.x0-(2600-176))<2),
  'hall footprint clips road');
assert.ok(blockers.some(b=>b.x0<1000&&b.x1>1000&&
  b.y1===1044),'occupied plot house footprint clips road');

/* fence upright/joined on collision line, gate open */
const segs=A.fenceSegs991({x:1000,y:1000});
assert.ok(segs.every(sg=>!(sg[1]===1250&&sg[3]===1250&&
  Math.min(sg[0],sg[2])<1000&&Math.max(sg[0],sg[2])>1000)),
  'gate gap open in fence segments');
assert.equal(A.bodySolid991(1150,1250),true,'front fence solid');
assert.equal(A.bodySolid991(1000,1250),false,'gate centre open');
assert.equal(A.bodySolid991(578,1000),true,'side fence solid');
assert.equal(A.bodySolid991(1000,640),true,'back fence solid');

/* whole bodies solid, entrance notch only */
const geo=ctx.window.__houseGeom980(11);
assert.equal(A.bodySolid991(1000,1036-geo.h*.5),true,
  'plot house roof/body solid');
assert.equal(A.bodySolid991(1000,1020),false,
  'plot house entrance notch open');
assert.equal(A.bodySolid991(1800,800),true,
  'decorative house body solid');
assert.equal(A.bodySolid991(1800,1000),false,
  'decorative entrance notch open');
assert.equal(A.bodySolid991(2600,800),true,'hall body solid');
assert.equal(A.bodySolid991(9410,18600),true,'tower body solid');
assert.equal(A.bodySolid991(9406,18890),false,
  'tower entrance notch open');
assert.equal(A.bodySolid991(10360,19500),true,
  'gate building side solid');
assert.equal(A.bodySolid991(10240,19500),false,
  'gate arch corridor open');

/* swept movement cannot jump into a house body */
ctx.hero.x=1150;ctx.hero.y=1150;
ctx.__dx991=0;ctx.__dy991=-300;ctx.moveTarget=null;
ctx.moveHero(.05);
assert.ok(ctx.hero.y>1044,
  'swept step stops south of house, y='+ctx.hero.y);

/* click-move routes through the open gate, not stuck */
ctx.hero.x=1300;ctx.hero.y=1500;
ctx.moveTarget={x:1300,y:900};
assert.equal(A.routeFence991(),true,'fence route engaged');
assert.equal(ctx.moveTarget.x,1000,'waypoint at gate x');
assert.equal(ctx.moveTarget.y,1345,'waypoint outside gate');
assert.equal(ctx.moveTarget.final.y,1155,'then inside gate');
assert.equal(ctx.moveTarget.final.final.x,1300);
assert.equal(ctx.moveTarget.final.final.y,900,
  'final destination kept');

/* destination ring clears on arrival */
ctx.hero.x=1000;ctx.hero.y=1500;
ctx.__dx991=0;ctx.__dy991=0;
ctx.moveTarget={x:1010,y:1500};
ctx.moveHero(.016);
assert.equal(ctx.moveTarget,null,'arrival clears target/ring');

/* v995 gate: arrival/restore in corridor and walking north
   into outside never return; deliberate southward arch walk
   after standing north of the gate transfers to Ash City */
assert.equal(A.gateWalk991(10240,19400),false,
  'legacy spawn inside corridor no immediate return');
assert.equal(A.gateWalk991(10240,19550),false,
  'unarmed corridor no return');
ctx.hero.x=10240;ctx.hero.y=19620;
ctx.__dx991=0;ctx.__dy991=-80;ctx.moveTarget=null;
ctx.moveHero(.05);
assert.equal(JSON.stringify(ctx.__travel991),'[]',
  'walking north into outside does not return');
ctx.hero.x=10240;ctx.hero.y=19140;
ctx.__dy991=0;ctx.moveHero(.016);
assert.equal(JSON.stringify(ctx.__travel991),'[]',
  'spawn north of gate stays outside');
ctx.__dy991=420;ctx.moveHero(.05);
assert.equal(JSON.stringify(ctx.__travel991),
  '[["city",1024,560,"s"]]',
  'deliberate southward arch walk = interact destination');

console.log('outside reset clash v991 ok: continuous clipped road network + clean cobble, upright joined fence + gate routing, whole-body collision + entrance notch, gate walk-through transfer, ring at feet, destination ring clears, soft lamp halo, FPS lean kept, no button/SQL');
