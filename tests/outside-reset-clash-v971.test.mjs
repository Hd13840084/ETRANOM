import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v978/);
assert.match(idx,/outside-reset-clash-v959\.js\?v=978/);
const reset=read('assets/outside-reset-clash-v959.js');
for(const k of ['drawnTargetsRestored971:true',
  'hallEntranceTarget971:true','workshopTarget971:true',
  'ownHouseTarget971:true',
  'undrawnLegacyTargetsDeleted971:true','extraButton:false',
  'builderDoneNotice970:true','plotsPerDistrict:10',
  'districtsConnectedOnFoot:true','districtDistinct:true',
  'interHouseGapsOpen:true','invisibleWallsDeleted:true',
  'fiveStageVisualBuild:true','stageTimer:true'])
  assert.ok(reset.includes(k),k);

const acted=[];
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:1000,y:1200,actionT:0},S:{houseBuild:null},
  outsidePlots:[],near:null,_frame919:1,viewBox:null,
  perfScale:1,x:{save(){},restore(){}},label(){},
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
  buildHouseStage253:async()=>{},drawOutside(){},
  solidAt:()=>false,
  findNear:()=>ctx.__prevNear||null,
  interact:()=>acted.push(ctx.near&&ctx.near.type),
  myPlot:()=>null,
  plotPos:()=>({x:2000,y:2000}),
  plotAt:()=>ctx.__plotAt||null,
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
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
assert.equal(ctx.window.__outsideReset971.drawnTargetsRestored971,true);

/* v972 supersedes the v971 allowlist with a direct clean
   search: drawn targets are covered in the v972 functional
   test; here the restored-target markers stay and an undrawn
   legacy target can no longer shadow plot/gate. */
ctx.__prevNear={type:'outsideHallGathering922',x:1000,y:1200};
ctx.__plotAt={district:1,plot:3,x:1000,y:1200,d:40};
assert.equal(ctx.findNear().type,'plot','plot direct');
ctx.interact();
assert.equal(acted.at(-1),'plot','plot interact delegates');
ctx.__plotAt=null;ctx._frame919++;
ctx.hero.x=ctx.OUT_W/2;ctx.hero.y=ctx.OUT_H-420;
assert.equal(ctx.findNear().type,'outsideGate','gate direct');
console.log('outside reset clash v971 ok');
