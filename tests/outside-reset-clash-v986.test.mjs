import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v986/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=986/);
assert.match(idx,/outside-city-detail-v946\.js\?v=983/);
assert.match(idx,/outside-quarter-halls-v917\.js\?v=983/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['exactCitySettlementScale983:true',
  'fixedWidthUpscaleDeleted983:true','citySizePlotFence983:true',
  'exactGroundTextureScale983:true',
  'flatDistrictTintDeleted983:true','polygonApronMask983:true',
  'stage2ActualPieceSkeleton983:true',
  'stageDesignAtStageStart983:true','tenPlotsPerDistrict983:true',
  'districtsConnectedDistinct983:true','gapsOpen983:true',
  'invisibleWallsDeleted983:true','emptyGroundApron982:true',
  'stageHouseLeakDeleted982:true','cityScaleHouses982:true',
  'nativeTextureScale982:true',
  'simpleBridgeShoreYardDeleted982:true',
  'completeHouseOneBlit982:true',
  'stageDesignAtStageStart982:true','tenPlotsPerDistrict982:true',
  'districtsConnectedDistinct982:true','gapsOpen982:true',
  'invisibleWallsDeleted982:true',
  'exactCitySettlementComposite981:true',
  'sameSourceGroundApron981:true','matteEdgeDeleted981:true',
  'actualTextureMap981:true','simplePaintingDeleted981:true',
  'groundPhasePaths981:true','ringDoorPathInteractOne981:true',
  'visibleRaisedBridge981:true','waterFenceSwept981:true',
  'realEnvFence981:true','interactNotSticky981:true',
  'stageDesignAtStageStart981:true','tenPlotsPerDistrict981:true',
  'districtsConnectedDistinct981:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
for(const k of ['apronEdgeFeather984:true',
  'textureOrigUntilEmpty984:true','bridgeParapetRails984:true',
  'continuousFence984:true','drawnOnlyCollision984:true',
  'patternFill984:true','cleanSetCellCache984:true',
  'connectedEntrancePaths984:true'])
  assert.ok(reset.includes(k),k);
assert.ok(reset.includes('groundPathL984')&&
  reset.includes('bridgeRailCanvas984')&&
  reset.includes('fenceReady984()&&fenceSolid959')&&
  reset.includes('onBridge984')&&
  !reset.includes('Math.floor(Date.now()/160)'),
  'v984 bridge/fence/path/FPS roots');
assert.ok(!reset.includes('entrancePath980'),
  'no depth-entity path can paint over a roof');
assert.ok(!reset.includes("strokeStyle='#d8bd8e'"),
  'simple painted door path deleted');
assert.ok(reset.includes('ash-city-ground-empty-v820.webp')&&
  reset.includes('grainfield-ground-empty-v820.webp')&&
  reset.includes('rootwood-ground-empty-v820.webp')&&
  reset.includes('ironhollow-ground-empty-v820.webp')&&
  reset.includes('rectangular apron')&&reset.includes('piece986')&&!reset.includes('real surroundings donut')&&!reset.includes('drawImage(empty982')&&
  !reset.includes("fillStyle='#8a6f4a'")&&
  !reset.includes("fillStyle='#dcc492'")&&
  !reset.includes('rgba(214,178,110,.16)'),
  'empty-ground apron, simple bridge/shore/yard deleted');
assert.ok(!reset.includes('APRON981=72')&&reset.includes('actual Rootwood')&&
  reset.includes('drawGroundPaths981')&&
  reset.includes("texture981('water'")&&
  reset.includes("texture981('stone'"),
  'same-source apron + ground paths + actual textures');
assert.ok(reset.includes('envAtlas')&&
  reset.includes('outInWater(px,py)'),
  'real env fence + swept water');

const draws=[];
function fakeCtx(){return{save(){},restore(){},beginPath(){},
  closePath(){},moveTo(){},lineTo(){},ellipse(){},arc(){},
  fill(){},stroke(){},fillRect(){},strokeRect(){},
  drawImage(...a){draws.push(a)},translate(){},rotate(){},
  scale(){},clip(){},rect(){},setLineDash(){},
  quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
  putImageData(){},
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
  plateReady:()=>true,loadPlate:(img,src)=>{ctx.__loads982.push(src);return{...plate,src}},Image:class{},__loads982:[],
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
  moveHero(){ctx.hero.y-=70;ctx.hero.x+=ctx.__dx981||0}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset983
  .exactCitySettlementScale983,true);
/* each stage design only at its own start; completed = apron+piece */
for(let st=0;st<5;st++){
  draws.length=0;
  ctx.window.__drawActualHouse980(1,1000,1036,st,0);
  assert.ok(draws.length>=1,'stage '+(st+1)+' design');
}
draws.length=0;
ctx.window.__drawActualHouse980(20,1000,1036,5,1);
draws.length=0; /* cache warm: frame draw only */
ctx.window.__drawActualHouse980(20,1000,1036,5,1);
assert.equal(draws.length,1,'complete house piece only one blit');
assert.ok(!ctx.__loads982.some(v=>(v||'').includes('ground-empty')),
  'flat empty blob plate never loaded');
const geo982=ctx.window.__houseGeom980(1);
assert.ok(Math.abs(geo982.w-400*2048/1440)<.01&&
  Math.abs(geo982.h-370*2027/1424)<.01,
  'exact Rootwood scale '+geo982.w+'x'+geo982.h);
const geoCity983=ctx.window.__houseGeom980(19);
assert.ok(Math.abs(geoCity983.w-150*2048/1388)<.01,
  'small city piece not fixed-width upscaled '+geoCity983.w);
/* swept fence stopped, gate open */
ctx.hero.x=1100;ctx.hero.y=1240;ctx.__dx981=0;
ctx.moveHero(.05);
assert.equal(ctx.hero.y,1240,'fence cannot be crossed');
ctx.hero.x=1000;ctx.hero.y=1240;
ctx.moveHero(.05);
assert.equal(ctx.hero.y,1170,'gate centre open');
/* swept water: step into water stopped, bridge-side land open */
ctx.hero.x=2950;ctx.hero.y=1190;ctx.__dx981=120;
ctx.moveHero(.05);
assert.equal(ctx.hero.x,2950,'water cannot be entered');
assert.equal(ctx.hero.y,1190,'water step fully stopped');
/* v984 bridge deck walkable over water shape */
ctx.outOnBridge=(px,py)=>px>3000&&py>1000&&py<1300;
ctx.hero.x=2950;ctx.hero.y=1190;ctx.__dx981=120;
ctx.moveHero(.05);
assert.equal(ctx.hero.x,3070,'bridge crossing open');
for(const k of ['flatEmptyBlobDeleted985:true',
  'realSurroundingsDonut985:true','stageHouseLeakDeleted985:true',
  'actualPlateTextureOnly985:true','emptyPlateNotLoaded985:true',
  'exactCitySettlementHouses985:true',
  'stageDesignAtStageStart985:true','tenPlotsPerDistrict985:true',
  'districtsConnectedDistinct985:true','gapsOpen985:true',
  'invisibleWallsDeleted985:true'])
  assert.ok(reset.includes(k),k);
assert.equal(ctx.window.__outsideReset985.flatEmptyBlobDeleted985,true);
console.log('outside reset clash v986 ok');
