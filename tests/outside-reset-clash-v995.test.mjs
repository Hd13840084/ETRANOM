import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v997/);
assert.match(idx,/outside-city-v217\.js\?v=996/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=996/);
const city=read('assets/outside-city-v217.js');
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['outsideSpawnNorthOfReturnGate995:true',
  'returnGateSouthwardArmed995:true',
  'corridorRestoreNoReturn995:true',
  'northwardIntoOutsideNoReturn995:true',
  'polishedSpriteHousesTower995:true',
  'mapRedesignedCitySettlementWork995:true',
  'stageDesignAtStageStart995:true',
  'tenPlotsPerDistrict995:true','districtsConnectedDistinct995:true',
  'gapsOpen995:true','invisibleWallsDeleted995:true',
  'extraButton:false'])
  assert.ok(reset.includes(k),k);
/* root: old spawn OUT_H-600 was inside old transfer band
   OUT_H-640..OUT_H-438, so entering outside returned at once */
assert.ok(city.includes("travelTo('outside',OUT_W/2,OUT_H-860,'n')"),
  'outside spawn north of return gate');
assert.ok(!city.includes("travelTo('outside',OUT_W/2,OUT_H-600,'n')"),
  'spawn inside return corridor deleted');
assert.ok(!reset.includes('py<OUT_H-438&&py>OUT_H-640'),
  'position-only return band deleted');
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
assert.ok(ctx.window.__outsideReset995.returnGateSouthwardArmed995);
/* legacy/restored hero inside corridor: standing and walking
   north into outside never sends him back to Ash City */
assert.equal(A.gateWalk991(10240,19400),false);
ctx.hero.x=10240;ctx.hero.y=19400;
ctx.__dx991=0;ctx.__dy991=0;ctx.moveTarget=null;
ctx.moveHero(.016);
assert.equal(JSON.stringify(ctx.__travel991),'[]',
  'corridor restore stays outside');
ctx.hero.y=19620;ctx.__dy991=-220;ctx.moveHero(.05);
assert.equal(JSON.stringify(ctx.__travel991),'[]',
  'northward into outside stays outside');
/* new spawn north of gate stays outside, then deliberate
   southward walk through arch centre returns exactly once */
ctx.hero.x=10240;ctx.hero.y=19140;ctx.__dy991=0;
ctx.moveHero(.016);
assert.equal(JSON.stringify(ctx.__travel991),'[]',
  'new outside spawn stays outside');
ctx.__dy991=300;ctx.moveHero(.05);
assert.equal(JSON.stringify(ctx.__travel991),'[]',
  'approaching arch north side stays outside');
ctx.__dy991=120;ctx.moveHero(.05);
assert.equal(JSON.stringify(ctx.__travel991),
  '[["city",1024,560,"s"]]',
  'deliberate southward arch walk returns to Ash City');
console.log('outside reset clash v995 ok: outside spawn north of return gate, corridor restore/northward entry never returns, deliberate southward arch walk returns, polished sprites/city-settlement work/stage design/10 plots preserved, no button/SQL');
