import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v995/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=995/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['cleanInteractSearch972:true',
  'legacyInteractChainBypassed972:true',
  'drawnTargetNeverShadowed972:true',
  'nearCachePerFrame972:true',
  'solidNeverCameraCulled972:true',
  'gatePillarsExact972:true','yardFootprintsExact972:true',
  'plazaFootprintsExact972:true',
  'bridgeWaterfallSolid972:true','extraButton:false',
  'plotsPerDistrict:10','districtsConnectedOnFoot:true',
  'districtDistinct:true','interHouseGapsOpen:true',
  'invisibleWallsDeleted:true','fiveStageVisualBuild:true',
  'stageTimer:true'])
  assert.ok(reset.includes(k),k);

const acted=[];
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:1000,y:940,actionT:0},S:{houseBuild:null},
  outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:15000,y0:15000,x1:16000,y1:16000},
  perfScale:1,entranceAnim:null,
  x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},fillRect(){},strokeRect(){}},
  label(){},drawEnvSpriteAt(){},drawNpc(){},plateReady:()=>true,
  loadPlate:()=>({naturalWidth:1440,naturalHeight:1424}),Image:class{},
  envAtlas:{},outGatePlate859:{},outLandmarkPlates865:{grain:{},iron:{}},
  outRealPlates866:{root:{}},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},panelOpen:false,
  setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'<h2>ساخت</h2>',
    querySelector:()=>null})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},
  deliverHouseMats253:async()=>{},
  showHouseBuild253(){},
  buildHouseStage253:async()=>{},
  drawOutside(){ctx.__legacyDrawn=(ctx.__legacyDrawn||0)+1},
  solidAt:()=>false,
  findNear:()=>{ctx.__legacyNear=(ctx.__legacyNear||0)+1;
    return{type:'outsideHallGathering922',x:ctx.hero.x,
      y:ctx.hero.y,label:'legacy shadow'}},
  interact:()=>acted.push(ctx.near&&ctx.near.type),
  myPlot:()=>ctx.__myPlot||null,
  plotPos:()=>({x:2000,y:2000}),
  plotAt:()=>ctx.__plotAt||null,
  placeNpcs:()=>{ctx.__npcScans=(ctx.__npcScans||0)+1;
    return ctx.__npcs||[]},
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
};
ctx.window=ctx;
ctx.__outsideDistricts911={
  identity:Array.from({length:10},()=>['','','دروازه']),
  entrance:d=>({x:((d-1)%5)*4096+2030,y:d>5?10260:9740}),
  props:()=>[{type:'lantern',x:1050,y:950,size:80,seed:1,r:15}],
  seamProps:[],crossings956:[]};
ctx.__outsideQuarterHalls917={
  hall:(d,q)=>({district:d,quarter:q,x:1000,
    baseY:900+(q-1)*1760,ring:{x:1000,y:940+(q-1)*1760},
    w:240,h:260,name:'تالار '+d+'-'+q,spec:['city',0]}),
  props:()=>[{type:'lantern',x:1080,y:900,size:80,seed:2,r:15}]};
const quarters946=Array.from({length:50},(_,i)=>({
  neighbours:i===0?[{home:900,homeY:1250,person:'همسایه'}]:[],
  courts:i===0?[{type:'flower',x:1000,y:1000,size:60,seed:3,r:0}]:[],
  garden:[]}));
ctx.__outsideCityDetail946={
  quarters946,
  building:(d,q,side)=>({district:d,quarter:q,side,
    x:side<0?850:1250,baseY:1500+(q-1)*1760,
    ring:{x:side<0?850:1250,y:1540+(q-1)*1760},
    w:220,h:240,name:'خانه تزئینی',spec:['city',0]})};
vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset972.cleanInteractSearch972,true);

function nearAt(x,y){
  ctx.hero.x=x;ctx.hero.y=y;ctx._frame919++;
  return ctx.findNear();
}
/* drawn clean targets are found directly; the undrawn legacy
   chain is never consulted outside, so it cannot shadow them */
ctx.__myPlot=null;ctx.__npcs=[];ctx.__plotAt=null;
assert.equal(nearAt(1000,940).type,'outsideHallEnter919','hall ring');
ctx.__npcs=[{b:{id:'outside-carpenter',npc:'دارا',infoOnly:true},
  scene:'outside',x:11000,y:18954}];
assert.equal(nearAt(11000,18954).type,'npc','carpenter body');
ctx.__npcs=[];
assert.equal(nearAt(11060,18954).type,'outsideWorkshop891','workshop');
ctx.__myPlot={district:1,plot:3,type:2};
ctx.__plotAt={district:1,plot:3,x:2000,y:2000,d:42};
assert.equal(nearAt(2000,2042).type,'outsideHouse894','own house');
ctx.__myPlot=null;ctx.__plotAt=null;
assert.equal(nearAt(9406,18934).type,'jobTower844','job tower');
assert.equal(nearAt(900,1250).type,'outsideCityDetailNpc946','neighbour');
assert.equal(nearAt(850,1540).type,
  'outsideCityDetailBuilding946','decorative house');
assert.equal(nearAt(2030,9740).type,'outsideEntrance911','district gate');
ctx.__npcs=[{b:{id:'outside-resident-1',npc:'ساکن',infoOnly:true},
  scene:'outside',x:3000,y:3000}];
assert.equal(nearAt(3000,3000).type,'npc','living resident');
ctx.__npcs=[];
ctx.__plotAt={district:1,plot:3,x:2000,y:2000,d:172};
assert.equal(nearAt(2000,2172).type,'plot','active plot');
ctx.__plotAt=null;
assert.equal(nearAt(10240,19580).type,'outsideGate','return gate');
assert.equal(nearAt(6000,6000),null,'nothing drawn, nothing offered');
assert.equal(ctx.__legacyNear||0,0,'legacy chain bypassed outside');
const actedBefore=acted.length;
ctx.interact();
assert.equal(acted.length,actedBefore,'no dead legacy interact');
/* per-frame cache: repeated handler asks do not rescan */
ctx.hero.x=1000;ctx.hero.y=940;ctx._frame919++;
const scans=ctx.__npcScans||0;
const first=ctx.findNear();first.label='mutated';
assert.equal(ctx.findNear().label,'⬆️ ورود به تالار 1-1','clone kept');
assert.equal(ctx.__npcScans,scans,'same frame served from cache');

/* solid clean entities are never camera-culled in range */
ctx.hero.x=1000;ctx.hero.y=940;ctx._frame919++;
ctx.drawOutside({});ctx.__ents=ctx.window.__outsideCleanEnts979;
const kinds=ctx.__ents.map(e=>e.kind960);
assert.ok(kinds.includes('building'),'hall kept despite viewBox');
assert.ok(kinds.includes('prop'),'identity/hall prop kept');
assert.ok(kinds.includes('npc'),'neighbour kept');
assert.ok(!kinds.includes('soft'),'soft detail still culled for FPS');

/* exact drawn collision: gate pillars, yard, plaza, bridge */
function solid(x,y){ctx._frame919++;return ctx.solidAt(x,y)}
ctx.__myPlot={district:2,plot:3,type:2};
ctx.outsidePlots=[{district:2,plot:3,house_type:2,mine:true}];
ctx.__plotAt={district:2,plot:3,x:2000,y:2000,d:172};
ctx.hero.x=2000;ctx.hero.y=2210;
assert.equal(solid(1680,2080),true,'drawn bench solid');
assert.equal(solid(2330,2086),true,'drawn barrel solid');
assert.equal(solid(1890,2232),true,'drawn gate lantern solid');
assert.equal(solid(2000,2250),false,'gate path centre open');
assert.equal(solid(10240-99,19580),true,'drawn gate pillar solid');
assert.equal(solid(10240,19580),false,'gate centre open');
assert.equal(solid(10240-240,19580),false,'v991 outside gate sprite open');
ctx.hero.x=10240;ctx.hero.y=10300;assert.equal(solid(10240,10054),true,'drawn fountain basin solid');
assert.equal(solid(10240+145,10040),false,'old offset basin edge open');
assert.equal(solid(10240+520+105,10050),true,'drawn stall counter solid');
assert.equal(solid(6290,11140),true,'drawn bridge rail solid');
assert.equal(solid(6144,11140),false,'bridge deck open');
ctx.hero.x=6996;ctx.hero.y=1400;assert.equal(solid(6996,1150),true,'drawn waterfall cliff solid');
assert.equal(solid(7316,1150),false,'path around waterfall open');
console.log('outside reset clash v972 ok');
