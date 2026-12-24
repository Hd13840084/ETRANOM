import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v974/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=974/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['builderDoneNotice970:true',
  'doneNoticeOncePerStage970:true',
  'doneNoticePanelNotDoubled970:true','extraButton:false',
  'builderStartsOnDelivery969:true','plotsPerDistrict:10',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true',
  'frameCollisionMemo968:true'])
  assert.ok(reset.includes(k),k);

let toasts=[],watcher=null,clockEl=null;
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:1000,y:1200},S:{houseBuild:null},outsidePlots:[],
  _frame919:1,viewBox:null,perfScale:1,
  x:{save(){},restore(){}},label(){},
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast:m=>toasts.push(m),save(){},hud(){},
  panelOpen:false,
  setInterval:(fn,ms)=>{if(ms===1000)watcher=fn;return 1},
  clearInterval(){},
  document:{getElementById:()=>({innerHTML:'<h2>ساخت</h2>',
    querySelector:()=>clockEl})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},
  deliverHouseMats253:async()=>{},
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
assert.equal(ctx.window.__outsideReset970.builderDoneNotice970,true);
assert.equal(typeof watcher,'function','watcher armed');

ctx.__mine={district:1,plot:1,type:1};
/* timer still running: silent */
ctx.S.houseBuild={district:1,plot:1,type:1,stage:0,
  delivered:{wood:10},complete:false,place:0,
  readyAt:Date.now()+60000,startedAt:1};
watcher();
assert.equal(toasts.length,0,'running timer silent');
/* timer lands while panel closed / hero away: one notice */
ctx.S.houseBuild.readyAt=Date.now()-1000;
watcher();watcher();watcher();
assert.equal(toasts.length,1,'done notice exactly once');
assert.ok(toasts[0].includes('سازنده مرحله 1 از ۵'));
assert.ok(toasts[0].includes('آماده ثبت'));
/* next stage timer is a new notice, not swallowed */
ctx.S.houseBuild.stage=1;
ctx.S.houseBuild.readyAt=Date.now()-500;
watcher();
assert.equal(toasts.length,2,'next stage notice');
assert.ok(toasts[1].includes('مرحله 2 از ۵'));
/* open panel with live clock: watcher never doubles v964 */
ctx.S.houseBuild.stage=2;
ctx.S.houseBuild.readyAt=Date.now()-500;
ctx.panelOpen=true;clockEl={};
watcher();
assert.equal(toasts.length,2,'panel tick owns the notice');
ctx.panelOpen=false;clockEl=null;
watcher();
assert.equal(toasts.length,2,'still not doubled after close');
/* finished/cancelled build: silent, key cleared */
ctx.S.houseBuild={district:1,plot:1,type:1,stage:5,
  delivered:{},complete:true,place:0,readyAt:0,startedAt:1};
watcher();
assert.equal(toasts.length,2,'complete build silent');
console.log('outside reset clash v970 ok');
