import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v997/);
for(const f of ['outside-natural-v902','outside-natural-v903'])
  assert.ok(!idx.includes(f+'.js'),'deleted in v996');
assert.match(idx,/outside-hall-interiors-v919\.js\?v=996/);
assert.match(idx,/outside-quarter-halls-v917\.js\?v=996/);
assert.match(idx,/outside-city-detail-v946\.js\?v=996/);
assert.match(idx,/outside-rich-v223\.js\?v=997/);
assert.ok(!idx.includes('outside-live-faults-v937.js'),'deleted in v996');
assert.match(idx,/outside-reset-clash-v959\.js\?v=996/);
const rich=read('assets/outside-rich-v223.js');
const natural=read('assets/outside-natural-v902.js');
const fence=read('assets/outside-natural-v903.js');
const halls=read('assets/outside-quarter-halls-v917.js');
const detail=read('assets/outside-city-detail-v946.js');
const reset=read('assets/outside-reset-clash-v959.js');
/* green blank phase isolation + readable fade + base depth */
assert.match(rich,/phase975\('ground'/);
assert.match(rich,/phase975\('assemble'/);
assert.match(rich,/globalAlpha=\.72/);
assert.match(rich,/OUT_H\/2\+178/);
assert.match(rich,/sy\+140/);
/* disconnected path fallback + street apron */
assert.match(natural,/street apron/);
assert.match(natural,/q\.y\+474/);
/* incomplete fence fallback + denser posts */
assert.match(fence,/invisible fence/);
assert.match(fence,/len\/64/);
/* hall/decorative city scale */
assert.match(halls,/2048\/1440/);
assert.match(detail,/2048\/1388/);
for(const k of ['hallBodyVisible975:true','towerWorkshopKeep975:true',
  'boundsCull975:true','fenceSegmentCollision975:true',
  'hallInteriorFps975:true','minimapExitReset975:true',
  'extraButton:false'])
  assert.ok(reset.includes(k),k);

let miniDraws=0,prevSolidCalls=0,prevNearCalls=0;
const drawn=[];
const hall={district:1,quarter:1,name:'تالار آزمون',
  x:10240,baseY:17620,w:360,h:340,
  ring:{x:10240,y:17667},spec:['city',[0,0,1,1],.5,360]};
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',curB:null,
  hero:{x:10240,y:18920,actionT:0},S:{houseBuild:null},
  outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:0,y0:0,x1:400,y1:400},
  perfScale:.5,entranceAnim:null,panelOpen:false,
  x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},
    stroke(){},fillRect(){drawn.push('fillRect')},
    strokeRect(){},moveTo(){},lineTo(){},closePath(){},arc(){}},
  label(){drawn.push('label')},
  drawEnvSpriteAt(){drawn.push('env')},drawNpc(){},
  plateReady:()=>true,loadPlate:()=>({naturalWidth:1440,naturalHeight:1424}),Image:class{},envAtlas:{},outGatePlate859:{},outLandmarkPlates865:{grain:{},iron:{}},outRealPlates866:{root:{}},
  __jobTowerImg844:'tower.webp',
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},
  setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'<h2>ساخت</h2>',
    querySelector:()=>null})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},
  deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],
  drawOutside(){ctx.__legacyDrawn=(ctx.__legacyDrawn||0)+1},
  solidAt(){prevSolidCalls++;return false},
  findNear(){prevNearCalls++;return null},
  interact(){},drawMini(){miniDraws++},
  drawInterior(){},
  myPlot:()=>null,
  plotPos:()=>({x:2000,y:2000}),
  plotAt:(px,py)=>({district:1,plot:1,x:2000,y:2000,
    d:Math.hypot(px-2000,py-2000)}),
  placeNpcs:()=>[],
  npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
  __outsideQuarterHalls917:{
    hall:(d,q)=>d===8&&q===5?hall:
      {...hall,district:d,quarter:q,x:9000+d*100+q,
       baseY:9000,ring:{x:9000,y:9047}},
    props:()=>[]},
  __outsideCityDetail946:{
    building:(d,q,side)=>({x:10240+side*60+q*10,
      baseY:18800+q*10,w:300,h:300,
      ring:{x:10240+side*60,y:18842},name:'خانه تزئینی',
      spec:['city',[0,0,1,1],.5,300]}),
    quarters946:Array.from({length:50},
      ()=>({courts:[],garden:[],neighbours:[]}))},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset975.hallBodyVisible975,true);
/* v987 keep = never quota-dropped in view; camera bounds
   still cull off-screen for FPS. View includes hall/tower/workshop. */
ctx.viewBox={x0:8500,y0:17500,x1:12000,y1:20000};
ctx.drawOutside({});ctx.__ents975=ctx.window.__outsideCleanEnts979;
assert.equal(miniDraws,1,'minimap reset immediate on outside entry');
const ents=ctx.__ents975;
assert.ok(ents.some(e=>e.x===hall.x&&e.y===hall.baseY&&e.keep974),
  'hall kept on approach');
assert.ok(ents.some(e=>e.x===9440&&e.y===18920&&e.keep974),
  'tower never quota-dropped');
assert.ok(ents.some(e=>e.x===11060&&e.y===18920&&e.keep974),
  'workshop never quota-dropped');
/* plate not ready: hall entity still draws a real body */
const hallEnt=ents.find(e=>e.x===hall.x&&e.y===hall.baseY);
drawn.length=0;hallEnt.f();
assert.ok(!drawn.includes('ring'),
  'v980 no empty ring while actual hall piece loads');
/* fence segment collision: side solid, gate centre open */
ctx.hero.x=2000;ctx.hero.y=2400;ctx._frame919++;
assert.equal(ctx.solidAt(1585,2000),true,'fence side solid');
assert.equal(ctx.solidAt(2000,2250),false,'gate centre open');
assert.equal(ctx.solidAt(1800,2250),true,'front fence solid');
/* hall interior: direct solid/near, legacy chain bypassed */
ctx.scene='in';
ctx.curB={outsideHall919:true,district:1,quarter:1,
  name:'تالار آزمون',npc:'نگهبان آزمون'};
ctx.__outsideHallInteriors919={
  layout:()=>({keeper:[704,700],guest:[500,1300],exit:[704,1668]}),
  solid:(px,py)=>px<92||py>1710,
  guest:()=>({name:'همسایه آزمون'}),
  guestPos:()=>({x:500,y:1300})};
ctx.__outsideHallLife920={
  solid:(px,py)=>Math.hypot(px-245,py-1335)<36,
  stationsFor:()=>[{id:'registry',icon:'📜',name:'ثبت',
    x:245,y:1335}],
  resident:()=>({name:'ساکن آزمون'}),
  residentPos:()=>({x:980,y:1180})};
const solidBefore=prevSolidCalls,nearBefore=prevNearCalls;
ctx.hero.x=704;ctx.hero.y=760;
assert.equal(ctx.solidAt(704,760),false);
assert.equal(ctx.solidAt(245,1335),true,'station solid');
assert.equal(prevSolidCalls,solidBefore,'legacy solid bypassed');
assert.equal(ctx.findNear().type,'outsideHallKeeper919');
ctx.hero.y=1660;
assert.equal(ctx.findNear().type,'exit','exit wins at door');
assert.equal(prevNearCalls,nearBefore,'legacy near bypassed');
console.log('outside reset clash v975 ok');
