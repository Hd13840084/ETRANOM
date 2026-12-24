import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v990/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=990/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['frameCollisionMemo968:true',
  'identitySpatialIndex968:true','footprintsOncePerFrame968:true',
  'npcStateOncePerFrame968:true','noStaleWall968:true',
  'extraButton:false','plotsPerDistrict:10',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true',
  'placementInsideFence967:true','builderBusyLock966:true'])
  assert.ok(reset.includes(k),k);
assert.doesNotMatch(reset,/identityProps960\(/);

/* functional: load the real clean layer with stubs */
let footprintCalls=0;
const idProp={type:'lantern',x:1000,y:1000,size:106,seed:1,r:16};
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:1000,y:1200},S:{houseBuild:null},outsidePlots:[],
  _frame919:1,viewBox:null,perfScale:1,
  x:{save(){},restore(){}},label(){},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},showHouseBuild253(){},
  buildHouseStage253:async()=>{},drawOutside(){},
  solidAt:()=>false,findNear:()=>null,interact(){},
  myPlot:()=>ctx.__mine||null,
  plotPos:()=>({x:2000,y:2000}),
  plotAt:(px,py)=>ctx.__pq&&Math.abs(px-2000)<520&&
    Math.abs(py-2000)<520?ctx.__pq:null,
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>ctx.S.houseBuild,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,plateReady:()=>true,
  loadPlate:()=>({naturalWidth:1440,naturalHeight:1424}),
  Image:class{},envAtlas:{naturalWidth:1792,naturalHeight:512},
  outGatePlate859:{naturalWidth:1388,naturalHeight:1361},
  outLandmarkPlates865:{grain:{},iron:{}},
  outRealPlates866:{root:{}},
};
ctx.window=ctx;
ctx.__outsideDistricts911={
  identity:Array.from({length:10},()=>['','','دروازه']),
  entrance:d=>({x:((d-1)%5)*4096+2030,y:d>5?10260:9740}),
  props:d=>d===1?[idProp]:[],seamProps:[],
  crossings956:[]};
ctx.__constructionFootprints907=()=>{
  footprintCalls++;return[{x:2000,y:1900,r:12}]};
vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset968.frameCollisionMemo968,true);
/* drawn identity footprint solid, centre beside it open */
assert.equal(ctx.solidAt(1000,1000),true);
assert.equal(ctx.solidAt(1100,1000),false);
/* same frame: memo serves the old answer even if the prop moved;
   next frame recomputes — no stale invisible wall */
idProp.x=3000;
assert.equal(ctx.solidAt(1000,1000),true,'frame memo');
ctx._frame919=2;
assert.equal(ctx.solidAt(1000,1000),false,'next frame fresh');
ctx.hero.x=2950;ctx.hero.y=1000;assert.equal(ctx.solidAt(3000,1000),true,'moved drawn prop solid');ctx.hero.x=1000;ctx.hero.y=1000;
/* construction footprint table built once per frame across
   many distinct routing probes; gate path stays open */
ctx.__mine={district:1,plot:1,type:0};
ctx.__pq={district:1,plot:1,x:2000,y:2000,d:100};
ctx.S.houseBuild={district:1,plot:1,type:1,stage:1,
  delivered:{wood:10},complete:false,place:0,readyAt:0};
ctx._frame919=3;footprintCalls=0;
for(let i=0;i<40;i++)
  assert.equal(ctx.solidAt(2000,2060+i),false,'gate path open');
assert.equal(footprintCalls,0,'undrawn legacy footprints never solid v979');
assert.equal(ctx.solidAt(2000,1980),true,'drawn stage body solid');
ctx._frame919=4;
assert.equal(ctx.solidAt(2000,2060),false);
assert.equal(footprintCalls,0,'no invisible footprint table v979');
/* cancel between frames: signature change clears the memo */
ctx.S.houseBuild={district:1,plot:1,type:0,stage:5,
  delivered:{},complete:true,place:0,readyAt:0,
  cancelled963:{type:1,stage:1,at:1}};
assert.equal(ctx.solidAt(2000,1980),false,'no stale wall');
console.log('outside reset clash v968 ok');
