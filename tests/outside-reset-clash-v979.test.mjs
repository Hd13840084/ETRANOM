import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v1002/);
assert.match(idx,/outside-reset-clash-v959.js\?v=999/);
assert.match(idx,/outside-rich-v223\.js\?v=997/);
assert.ok(!idx.includes('outside-house-v904.js'),'deleted in v996');
const reset=read('assets/outside-reset-clash-v959.js');
const rich=read('assets/outside-rich-v223.js');
const house=read('assets/outside-house-v904.js');
for(const k of ['legacyRendererDeleted979:true',
  'directCleanRenderer979:true','plotPathGateToStreet979:true',
  'completeOpaqueFence979:true','livedInYard979:true',
  'waterInMapChunk979:true','labelsGluedNear979:true',
  'constructionGhostDeleted979:true',
  'stageDesignAtStart979:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
assert.ok(reset.includes('stoneSeg991(g,q.x-55,q.y+30,q.x+55,q.y+505'),
  'path runs entrance through gate to street centre');
assert.ok(!reset.includes('try{prevDraw959(cam)}'),
  'legacy outside renderer is not called');
assert.ok(!house.includes('behind?.68:1')&&
  house.includes('v980 stage design from the actual piece, opaque, no ghost'),
  'construction opaque, no ghost v980');
assert.ok(rich.includes('v979 label glued to fountain'));

const rects=[],labels=[];
let legacyCalls=0,heroDrawn=0;
const g={save(){},restore(){},beginPath(){},closePath(){},
  moveTo(){},lineTo(){},ellipse(){},arc(){},fill(){},
  stroke(){},fillRect(x,y,w,h){rects.push([x,y,w,h])},
  strokeRect(){},drawImage(){},translate(){},scale(){},
  clip(){},rect(){},setLineDash(){},quadraticCurveTo(){},
  createRadialGradient:()=>({addColorStop(){}}),
  createLinearGradient:()=>({addColorStop(){}}),fillStyle:'',
  strokeStyle:'',lineWidth:1,lineCap:'',globalAlpha:1,
  globalCompositeOperation:'',shadowBlur:0,
  imageSmoothingEnabled:true,imageSmoothingQuality:'high'};
const ctx={console,OUT_W:20480,OUT_H:20000,scene:'outside',
  curB:null,hero:{x:1000,y:1000,actionT:0},heroAlpha:1,
  S:{houseBuild:null},outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:0,y0:0,x1:2500,y1:2500},perfScale:1,
  entranceAnim:null,panelOpen:false,x:g,
  label:(x,y,t)=>labels.push(t),
  drawEnvSpriteAt(){},drawNpc(){},plateReady:()=>true,
  loadPlate:()=>null,Image:class{},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1),'#3a6d4a']),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'',
    querySelector:()=>null})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],drawOutside(){legacyCalls++},
  drawGround(){},drawRoads(){},drawHeroRing(){},
  drawHero(){heroDrawn++},drawCompanion(){},
  solidAt:()=>false,findNear:()=>null,interact(){},
  drawMini(){},drawInterior(){},myPlot:()=>null,
  plotPos:()=>({x:1000,y:1000}),plotAt:()=>null,
  activePlots959:d=>d===1?[1]:[],
  outWater:d=>d===1?[{t:'e',x:2048,y:1140,rx:1500,ry:240}]:[],
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,outInWater:()=>false,
  outOnBridge:()=>false,drawConstruction253(){}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset979.directCleanRenderer979,true);
ctx.drawOutside({x:1000,y:1000,viewW:1600,viewH:1200});
assert.equal(legacyCalls,0,'legacy renderer bypassed for FPS');
assert.equal(heroDrawn,1,'hero drawn by direct renderer');
assert.ok(!rects.some(r=>r[0]===822&&r[2]===356&&r[3]===336),
  'v982 hard yard tint rectangle deleted; stone path is texture');
assert.ok(labels.some(t=>t.includes('قطعه 1')),
  'sign label glued near plot sign');
assert.ok(!labels.some(t=>t.includes('زمین خالی')),
  'no floating empty-land label');
labels.length=0;
ctx.hero.x=6000;ctx.hero.y=6000;
ctx.viewBox={x0:5200,y0:5400,x1:6800,y1:6600};
ctx.drawOutside({x:6000,y:6000,viewW:1600,viewH:1200});
assert.equal(legacyCalls,0);
assert.ok(!labels.some(t=>t.includes('قطعه')),
  'plot label does not float far from its sign');
console.log('outside reset clash v979 ok');
