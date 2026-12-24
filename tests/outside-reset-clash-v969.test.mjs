import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v982/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=982/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['builderStartsOnDelivery969:true',
  'partialDeliveryNoTimer969:true',
  'runningTimerNeverRestarted969:true',
  'placementSurvivesUpgrade969:true','extraButton:false',
  'plotsPerDistrict:10','districtsConnectedOnFoot:true',
  'districtDistinct:true','interHouseGapsOpen:true',
  'invisibleWallsDeleted:true','fiveStageVisualBuild:true',
  'stageTimer:true','frameCollisionMemo968:true'])
  assert.ok(reset.includes(k),k);

let toasts=[];
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:1000,y:1200},S:{houseBuild:null},outsidePlots:[],
  _frame919:1,viewBox:null,perfScale:1,
  x:{save(){},restore(){}},label(){},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast:m=>toasts.push(m),save(){},hud(){},
  panelOpen:false,setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'<h2>ساخت</h2>',
    querySelector:()=>null})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async(d,p,t)=>{
    ctx.S.houseBuild={district:d,plot:p,type:t,stage:0,
      delivered:{},complete:false,startedAt:Date.now()+t};
  },
  deliverHouseMats253:async()=>{
    const b=ctx.S.houseBuild;
    b.delivered.wood=Math.min(10,(b.delivered.wood||0)+
      (ctx.__deliverAmount||0));
  },
  showHouseBuild253(){},
  buildHouseStage253:async()=>{},drawOutside(){},
  solidAt:()=>false,findNear:()=>null,interact(){},
  myPlot:()=>ctx.__mine||null,
  plotPos:()=>({x:2000,y:2000}),plotAt:()=>null,
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>ctx.S.houseBuild,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
};
ctx.window=ctx;
ctx.__outsideDistricts911={
  identity:Array.from({length:10},()=>['','','دروازه']),
  entrance:d=>({x:((d-1)%5)*4096+2030,y:d>5?10260:9740}),
  props:()=>[],seamProps:[],crossings956:[]};
vm.createContext(ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset969
  .builderStartsOnDelivery969,true);

ctx.__mine={district:1,plot:1,type:1};
ctx.S.houseBuild={district:1,plot:1,type:1,stage:0,
  delivered:{wood:4},complete:false,place:1,readyAt:0,
  startedAt:1};
/* partial delivery: no timer, builder stays free */
ctx.__deliverAmount=3;
await ctx.deliverHouseMats253(1,1);
assert.equal(ctx.S.houseBuild.delivered.wood,7);
assert.equal(ctx.S.houseBuild.readyAt,0,'partial no timer');
/* final delivery: builder starts immediately, full stage time */
const before=Date.now();
ctx.__deliverAmount=3;
await ctx.deliverHouseMats253(1,1);
assert.equal(ctx.S.houseBuild.delivered.wood,10);
assert.ok(ctx.S.houseBuild.readyAt>=before+59000,
  'timer started on delivery');
assert.ok(ctx.S.houseBuild.readyAt<=Date.now()+61000,
  'stage 1 type 1 timer is 60s');
assert.ok(toasts.some(m=>m.includes('سازنده شروع کرد')));
/* delivering again never restarts the running timer */
const ready=ctx.S.houseBuild.readyAt;
ctx.__deliverAmount=0;
await ctx.deliverHouseMats253(1,1);
assert.equal(ctx.S.houseBuild.readyAt,ready,'timer kept');

/* upgrade plan keeps the east placement chosen on the plot */
ctx.S.houseBuild={district:1,plot:1,type:1,stage:5,
  delivered:{},complete:true,place:1,readyAt:0,startedAt:1};
await ctx.chooseHouseType253(1,1,2);
assert.equal(ctx.S.houseBuild.type,2);
assert.equal(ctx.S.houseBuild.place,1,'placement survives');
assert.equal(ctx.S.houseBuild.readyAt,0);
console.log('outside reset clash v969 ok');
