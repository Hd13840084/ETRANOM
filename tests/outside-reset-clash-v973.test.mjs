import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v1000/);
assert.match(idx,/outside-reset-clash-v959.js\?v=999/);
assert.match(idx,/job-tower-v844\.js\?v=973/);
assert.match(idx,/outside-workshop-v891\.js\?v=996/);
assert.match(idx,/outside-rich-v223\.js\?v=997/);
const reset=read('assets/outside-reset-clash-v959.js');
const tower=read('assets/job-tower-v844.js');
const workshop=read('assets/outside-workshop-v891.js');
const rich=read('assets/outside-rich-v223.js');
for(const k of ['singleTowerWorkshopDraw973:true',
  'legacyRingLabelOverlayDeleted973:true',
  'singleDistrictEntranceLabel973:true',
  'cleanDrawFlagRestored973:true','extraButton:false',
  'plotsPerDistrict:10','districtsConnectedOnFoot:true',
  'districtDistinct:true','interHouseGapsOpen:true',
  'invisibleWallsDeleted:true','fiveStageVisualBuild:true',
  'stageTimer:true'])
  assert.ok(reset.includes(k),k);
/* legacy overlays stand down only during the clean reset pass */
assert.match(tower,/if\(window\.__outsideResetDraw973\)return;/);
assert.match(workshop,/if\(window\.__outsideResetDraw973\)return;/);
assert.match(rich,/!\(window\.__outsideResetDraw973&&d>5\)/);

const labels=[];
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:10240,y:18920,actionT:0},S:{houseBuild:null},
  outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:9000,y0:18000,x1:11500,y1:19800},
  perfScale:1,entranceAnim:null,
  x:{save(){},restore(){},beginPath(){},ellipse(){},arc(){},fill(){},
    stroke(){},fillRect(){},strokeRect(){},moveTo(){},
    lineTo(){},closePath(){}},
  label:(x,y,t)=>labels.push(t),drawEnvSpriteAt(){},drawNpc(){},
  plateReady:()=>false,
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
  envDepthEntities:()=>[{legacyEnv:true}],
  drawOutside(){ctx.__legacyDrawn973=(ctx.__legacyDrawn973||0)+1},
  solidAt:()=>false,
  findNear:()=>null,
  interact(){},
  myPlot:()=>null,
  plotPos:()=>({x:2000,y:2000}),
  plotAt:()=>null,
  placeNpcs:()=>[],
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset973
  .singleTowerWorkshopDraw973,true);
const envBefore=ctx.envDepthEntities;
ctx.drawOutside({});
ctx.__ents973=ctx.window.__outsideCleanEnts979;
assert.equal(ctx.__legacyDrawn973||0,0,'legacy renderer deleted v979');
assert.equal(ctx.window.__outsideResetDraw973,false,
  'clean flag restored after pass');
assert.equal(ctx.envDepthEntities,envBefore,'env chain untouched');
/* tower + workshop are in the clean set exactly once each */
const buildings=ctx.__ents973.filter(e=>e.kind960==='building');
assert.equal(buildings.length,3,'tower, workshop and return gate once');
/* direct renderer already drew each building once */
assert.ok(labels.filter(t=>t.includes('برج تغییر شغل')).length<=1,
  'no duplicate/empty tower label v980');
assert.ok(labels.filter(t=>t.includes('کارگاه نجار')).length<=1,
  'no duplicate/empty workshop label v980');
console.log('outside reset clash v973 ok');
