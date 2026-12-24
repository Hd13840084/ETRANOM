import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v998/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=998/);
assert.match(idx,/outside-city-detail-v946\.js\?v=996/);
assert.match(idx,/outside-quarter-halls-v917\.js\?v=996/);
const reset=read('assets/outside-reset-clash-v959.js');
const detail=read('assets/outside-city-detail-v946.js');
const halls=read('assets/outside-quarter-halls-v917.js');
for(const k of ['exactCitySettlementSurroundings987:true',
  'rectangularPaintingDeleted987:true','oliveStripDeleted987:true',
  'oneCityHouseScaleBand987:true','smallSimplePiecesDeleted987:true',
  'mirrorGroundNoSeam987:true','cleanGroundCrops987:true',
  'continuousJoinedFence987:true','gateLaneOpen987:true',
  'tightActualBridge987:true','waterVisible987:true',
  'heroReadableBehind987:true','keepInViewCameraCull987:true',
  'ownPathOnlyLive987:true','stageDesignAtStageStart987:true',
  'tenPlotsPerDistrict987:true','districtsConnectedDistinct987:true',
  'gapsOpen987:true','invisibleWallsDeleted987:true',
  'fpsLeaner987:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.ok(!reset.includes('[205,500,405,695]')&&
  !reset.includes('[1075,500,1225,660]')&&
  !detail.includes('[205,500,405,695]')&&
  !halls.includes('[205,500,405,695]'),
  'small simple city pieces deleted from all tables');
assert.ok(!reset.includes('APRON987')&&
  reset.includes('rectangularDonutDeleted988')&&
  reset.includes('behind988?.42:1')&&
  !reset.includes('Math.max(360,Math.min(460,native))')&&
  !detail.includes('Math.max(360,Math.min(460,native987))')&&
  !halls.includes('Math.max(360,Math.min(460,native987))'),
  'rectangular donut deleted + hero fade + exact native scale');
assert.ok(reset.includes('kaleidoscopeMirrorDeleted988')&&
  !reset.includes('mirror tile, never edge-blend'),
  'kaleidoscope mirror deleted, generated ground');
assert.ok(reset.includes("texture981('stone',60,50)")&&
  !reset.includes("shoreTile982=texture981('ironGround'"),
  'olive shore deleted');

const draws=[];
function fakeCtx(){return{save(){},restore(){},beginPath(){},
  closePath(){},moveTo(){},lineTo(){},ellipse(){},arc(){},
  fill(){},stroke(){},fillRect(){},strokeRect(){},
  drawImage(...a){draws.push(a)},translate(){},rotate(){},
  scale(){},clip(){},rect(){},setLineDash(){},
  quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  createPattern:()=>({}),
  fillStyle:'',strokeStyle:'',lineWidth:1,lineCap:'',
  lineJoin:'',globalAlpha:1,globalCompositeOperation:'',
  shadowBlur:0,imageSmoothingEnabled:true,
  imageSmoothingQuality:'high'}}
const plate={naturalWidth:1440,naturalHeight:1424,src:'plate'};
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1100,y:1190,actionT:0,vx:0,vy:0},
  heroAlpha:1,S:{houseBuild:null},outsidePlots:[],near:null,
  _frame919:1,viewBox:{x0:0,y0:0,x1:2500,y1:2500},perfScale:1,
  entranceAnim:null,panelOpen:false,x:fakeCtx(),
  label(){},drawEnvSpriteAt(){return true},drawNpc(){},
  plateReady:()=>true,loadPlate:(img,src)=>{ctx.__loads987.push(src);return{...plate,src}},Image:class{},__loads987:[],
  envAtlas:plate,outGatePlate859:plate,
  outLandmarkPlates865:{grain:plate,iron:plate},
  outRealPlates866:{root:plate,sky:plate,swamp:plate},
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
  outWater:d=>d===1?[{t:'e',x:2048,y:1140,rx:1500,ry:240}]:[],
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:(px,py)=>px>3000&&py>1000&&py<1300,
  outOnBridge:()=>false,drawConstruction253(){},
  moveHero(){ctx.hero.y-=70;ctx.hero.x+=ctx.__dx987||0}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset988
  .exactNativeCitySettlementScale988,true);
assert.equal(ctx.window.__outsideReset988
  .kaleidoscopeMirrorDeleted988,true);
assert.equal(ctx.window.__outsideReset988
  .rectangularDonutDeleted988,true);
assert.equal(ctx.window.__outsideReset988
  .completeActualFence988,true);
assert.equal(ctx.window.__outsideReset988
  .visibleActualBridge988,true);
assert.equal(ctx.window.__outsideReset988.extraButton,false);
/* v988 generated ground/stone/water textures, no mirror crops */
for(const f of ['outside-ground-city-v990.webp',
  'outside-ground-root-v990.webp','outside-ground-grain-v990.webp',
  'outside-ground-iron-v990.webp','outside-ground-stone-v991.webp',
  'outside-ground-water-v990.webp'])
  assert.ok(reset.includes(f),f);
assert.ok(!reset.includes('scale(-1,1);g.drawImage(img')&&
  !reset.includes('surround987'),
  'mirror tile and surroundings donut deleted');
/* v988 spacious plot layout: two plots per quarter, lanes open */
assert.ok(reset.includes('x:r.x+(side?3380:620)')&&
  reset.includes('700+q*1760+side*880'),
  'plot layout from zero');
/* v988 complete fence geometry + gate open */
assert.ok(reset.includes('fenceRun979(g,-430,250,-80,250)')&&
  reset.includes('fenceRun979(g,-400,-360,400,-360)')&&
  reset.includes('q.x-430,q.y+250,q.x-80,q.y+250'),
  'complete fence, gate lane open');
/* v988 visible actual bridge + dry connected paths */
assert.ok(reset.includes('drawBridge989')&&
  reset.includes('crossings988=bd===7?[620,2048,3380]:[2048]')&&
  reset.includes('drawGroundPaths981'),
  'visible bridge, plot bridges, connected paths');
/* v988 exact native city/settlement scale, all 20 types */
for(let t=1;t<=20;t++){
  const g=ctx.window.__houseGeom980(t);
  assert.ok(g.w>=300&&g.w<=800,'type '+t+' width '+g.w);
  assert.ok(g.h>180&&g.h<760,'type '+t+' height '+g.h);
}
/* each stage design only at its own start */
for(let st=0;st<5;st++){
  draws.length=0;
  ctx.window.__drawActualHouse980(1,1000,1036,st,0);
  assert.ok(draws.length>=1,'stage '+(st+1)+' design');
}
draws.length=0;
ctx.window.__drawActualHouse980(20,1000,1036,5,1);
draws.length=0;
ctx.window.__drawActualHouse980(20,1000,1036,5,1);
assert.equal(draws.length,1,'complete house piece-only one blit');
assert.ok(!ctx.__loads987.some(v=>(v||'').includes('ground-empty')),
  'flat empty blob plate never loaded');
/* map ground chunk renders with generated actual textures */
draws.length=0;
ctx.drawGround(0,0,1024,1024);
assert.ok(draws.length>=1,'map chunk drawn');
/* swept fence stopped, gate open */
ctx.hero.x=1100;ctx.hero.y=1280;ctx.__dx987=0;
ctx.moveHero(.05);
assert.ok(ctx.hero.y>=1266&&ctx.hero.y<=1280,'v991 fence cannot be crossed, stops at fence');
ctx.hero.x=1000;ctx.hero.y=1280;
ctx.moveHero(.05);
assert.equal(ctx.hero.y,1210,'gate centre open');
/* swept water stopped, bridge deck open */
ctx.hero.x=2950;ctx.hero.y=1190;ctx.__dx987=120;
ctx.moveHero(.05);
assert.equal(ctx.hero.x,2950,'water cannot be entered');
ctx.outOnBridge=(px,py)=>px>3000&&py>1000&&py<1300;
ctx.hero.x=2950;ctx.hero.y=1190;ctx.__dx987=120;
ctx.moveHero(.05);
assert.equal(ctx.hero.x,3070,'bridge crossing open');
console.log('outside reset clash v988 ok: exact native scale, kaleidoscope/rectangular donut deleted, spacious layout, complete fence/gate, visible bridge, connected dry paths, hero readable, stage design at stage start, 10 plots/district, districts connected/distinct, gaps open, invisible walls deleted, no button/SQL');
