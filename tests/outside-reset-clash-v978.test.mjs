import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v978/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=978/);
assert.match(idx,/outside-rich-v223\.js\?v=978/);
const reset=read('assets/outside-reset-clash-v959.js');
const rich=read('assets/outside-rich-v223.js');
const house=read('assets/outside-house-v904.js');
for(const k of ['ghostBuildingDeleted978:true',
  'pathThroughRoofDeleted978:true','ringEntranceOnly978:true',
  'fenceFrontReadable978:true','blueprintCached978:true',
  'leanerFrame978:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.ok(!reset.includes('behind?.42:1'),'no .42 ghost body');
assert.ok(!reset.includes('behind?.48:1'),'no .48 ghost landmark');
assert.ok(!reset.includes('b.ring.x,b.ring.y)<520'),
  'decorative ring no longer floats at 520');
assert.ok(rich.includes('x.globalAlpha=.48'),'front fence readable');
assert.ok(!rich.includes('x.globalAlpha=.18'),'fence not erased');
assert.ok(house.includes('behind?.68:1'),'construction not ghost');

const g={save(){},restore(){},beginPath(){},closePath(){},
  moveTo(){},lineTo(){},ellipse(){},arc(){},fill(){},
  stroke(){},fillRect(){},strokeRect(){},drawImage(){},
  setLineDash(){},fillStyle:'',strokeStyle:'',lineWidth:1,
  globalAlpha:1};
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1000,y:1000,actionT:0},
  S:{houseBuild:null},outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:0,y0:0,x1:2500,y1:2500},perfScale:1,
  entranceAnim:null,panelOpen:false,x:g,label(){},
  drawEnvSpriteAt(){},drawNpc(){},plateReady:()=>true,
  loadPlate:()=>null,Image:class{},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'',
    querySelector:()=>null})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],drawOutside(){},solidAt:()=>false,
  findNear:()=>null,interact(){},drawMini(){},drawInterior(){},
  myPlot:()=>null,plotPos:()=>({x:1000,y:1000}),
  plotAt:()=>null,placeNpcs:()=>[],
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,outInWater:()=>false,
  outOnBridge:()=>false,drawConstruction253(){}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset978.ghostBuildingDeleted978,true);
const alpha=ctx.window.__behindAlpha978;
assert.equal(typeof alpha,'function');
/* hero in front of / beside the building: fully opaque,
   so no path shows through the roof */
ctx.hero.x=1000;ctx.hero.y=1400;
assert.equal(alpha(1000,1300,400,400),1,'in front opaque');
ctx.hero.x=1250;ctx.hero.y=1100;
assert.equal(alpha(1000,1300,400,400),1,'beside opaque');
ctx.hero.x=1000;ctx.hero.y=800;
assert.equal(alpha(1000,1300,400,400),1,'far behind opaque');
/* hero actually occluded by the body: readable .68, not ghost */
ctx.hero.x=1000;ctx.hero.y=1150;
assert.equal(alpha(1000,1300,400,400),.68,'occluded readable');
console.log('outside reset clash v978 ok');
