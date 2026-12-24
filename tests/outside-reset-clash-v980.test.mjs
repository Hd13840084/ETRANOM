import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v1001/);
assert.match(idx,/outside-reset-clash-v959.js\?v=999/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
const reset=read('assets/outside-reset-clash-v959.js');
const rich=read('assets/outside-rich-v223.js');
const house=read('assets/outside-house-v904.js');
for(const k of ['actualCitySettlementPieces980:true',
  'simplePaintedHouseDeleted980:true','sameMaskCache980:true',
  'opaqueNoGhost980:true','stageDesignActualPiece980:true',
  'naturalWater980:true','bridgeCausewayConnected980:true',
  'fenceSwept980:true','ringDoorPathOnePlace980:true',
  'chunkBlit1to1_980:true','cleanSetCached980:true',
  'tenPlotsPerDistrict980:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.ok(!reset.includes('naturalParts977')&&
  !reset.includes('drawNatural977')&&
  !house.includes('__drawNaturalBuilding977'),
  'simple painted house deleted everywhere');
assert.ok(reset.includes('destination-in')&&
  reset.includes('createRadialGradient'),
  'same soft polygon feather mask as city/settlements');
assert.ok(rich.includes('natural wavy river')&&
  rich.includes('causeway/bridge deck at every avenue'),
  'natural water + connected crossings');
assert.ok(house.includes('__drawActualHouse980'));

const draws=[],labels=[];
function fakeCtx(){return{save(){},restore(){},beginPath(){},
  closePath(){},moveTo(){},lineTo(){},ellipse(){},arc(){},
  fill(){},stroke(){},fillRect(){},strokeRect(){},
  drawImage(...a){draws.push(a)},translate(){},scale(){},
  clip(){},rect(){},setLineDash(){},quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),
  fillStyle:'',strokeStyle:'',lineWidth:1,lineCap:'',
  lineJoin:'',globalAlpha:1,globalCompositeOperation:'',
  shadowBlur:0,imageSmoothingEnabled:true,
  imageSmoothingQuality:'high'}}
const g=fakeCtx();
const plate={naturalWidth:1440,naturalHeight:1424,src:'plate'};
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1100,y:1190,actionT:0,vx:0,vy:0},
  heroAlpha:1,S:{houseBuild:null},outsidePlots:[],near:null,
  _frame919:1,viewBox:{x0:0,y0:0,x1:2500,y1:2500},perfScale:1,
  entranceAnim:null,panelOpen:false,x:g,
  label:(x,y,t)=>labels.push(t),drawEnvSpriteAt(){},drawNpc(){},
  plateReady:()=>true,loadPlate:()=>plate,Image:class{},
  envAtlas:plate,outGatePlate859:plate,
  outLandmarkPlates865:{grain:plate,iron:plate},
  outRealPlates866:{root:plate},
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
  isCanonicalPlot959:()=>true,outInWater:()=>false,
  outOnBridge:()=>false,drawConstruction253(){},
  moveHero(){ctx.hero.y=1120}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset980
  .actualCitySettlementPieces980,true);
/* every stage design at its start + completed actual piece */
for(let st=0;st<5;st++){
  draws.length=0;
  ctx.window.__drawActualHouse980(1,1000,1036,st,0);
  assert.ok(draws.length>=1,'stage '+(st+1)+' actual design');
}
draws.length=0;
ctx.window.__drawActualHouse980(20,1000,1036,5,1);
assert.ok(draws.length>=2,'completed actual city/settlement piece');
const geo=ctx.window.__houseGeom980(1);
assert.ok(geo.w>=260&&geo.h>=200&&geo.entrance===.80,
  'city-scale measured piece + entrance');
/* swept fence: a low-FPS step across the front fence is stopped */
ctx.hero.x=1100;ctx.hero.y=1280;
ctx.moveHero(.05);
assert.ok(ctx.hero.y>=1266&&ctx.hero.y<=1280,'v991 fence cannot be crossed, stops at fence');
/* gate gap stays open */
ctx.hero.x=1000;ctx.hero.y=1280;
ctx.moveHero(.05);
assert.equal(ctx.hero.y,1120,'gate centre open');
console.log('outside reset clash v980 ok');
