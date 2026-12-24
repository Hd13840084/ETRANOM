import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v996/);
assert.ok(!idx.includes('outside-live-faults-v937.js'),'deleted in v996');
assert.match(idx,/outside-reset-clash-v959\.js\?v=996/);
assert.match(idx,/nearRange976\+24/);
const reset=read('assets/outside-reset-clash-v959.js');
const mini=read('assets/outside-live-faults-v937.js');
const rich=read('assets/outside-rich-v223.js');
assert.match(idx,/outside-rich-v223\.js\?v=996/);
assert.match(rich,/one bad piece cannot clip\/fade/);
assert.match(reset,/naturalBuildings977:true/);
assert.match(reset,/section976/);
for(const k of ['quarterEntranceDrawn976:true',
  'quarterEntranceInteract976:true',
  'quarterEntranceCollision976:true',
  'staleInteractExpiry976:true','extraButton:false'])
  assert.ok(reset.includes(k),k);
for(const k of ['districts976','place976(OUT_W/2-800',
  "place976(OUT_W/2+820","place976(OUT_W/2,OUT_H-420",
  'setLineDash'])
  assert.ok(mini.includes(k),k);

/* clean set: quarter entrance drawn, solid, interactable */
const labels=[],drawn=[];
const ctx={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',curB:null,
  hero:{x:10222,y:18236,actionT:0},S:{houseBuild:null},
  outsidePlots:[],near:null,_frame919:1,
  viewBox:{x0:9000,y0:17000,x1:11500,y1:19500},
  perfScale:1,entranceAnim:null,panelOpen:false,
  x:{save(){},restore(){},beginPath(){},ellipse(){drawn.push('ring')},
    fill(){},stroke(){},fillRect(){drawn.push('fillRect')},strokeRect(){},
    moveTo(){},lineTo(){},closePath(){},arc(){},drawImage(){drawn.push('drawImage')},setLineDash(){}},
  label:(x,y,t)=>labels.push(t),
  drawEnvSpriteAt:(t)=>drawn.push(t),drawNpc(){},
  plateReady:()=>true,
  loadPlate:()=>({naturalWidth:1440,naturalHeight:1424}),Image:class{},
  outRealPlates866:{root:{naturalWidth:1440,naturalHeight:1424},sky:{naturalWidth:1440,naturalHeight:1424},swamp:{naturalWidth:1440,naturalHeight:1424}},
  outLandmarkPlates865:{grain:{naturalWidth:1440,naturalHeight:1424},iron:{naturalWidth:1440,naturalHeight:1424}},
  __jobTowerImg844:'tower.webp',
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  toast(){},save(){},hud(){},
  setInterval:()=>1,clearInterval(){},
  document:{getElementById:()=>({innerHTML:'<h2>ساخت</h2>',
    querySelector:()=>null}),createElement:()=>({width:0,height:0,getContext:()=>({save(){},restore(){},beginPath(){},closePath(){},moveTo(){},lineTo(){},fill(){},fillRect(){},drawImage(){},createRadialGradient:()=>({addColorStop(){}}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){},globalAlpha:1,globalCompositeOperation:''})})},
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  loadOutsidePlots:async()=>{},showCarpenter(){},
  chooseHouseType253:async()=>{},
  deliverHouseMats253:async()=>{},
  showHouseBuild253(){},buildHouseStage253:async()=>{},
  envDepthEntities:()=>[],
  drawOutside(){ctx.__legacyDrawn=(ctx.__legacyDrawn||0)+1},
  solidAt:()=>false,findNear:()=>null,interact(){},
  drawMini(){},drawInterior(){},
  myPlot:()=>null,plotPos:()=>({x:2000,y:2000}),
  plotAt:(px,py)=>({district:1,plot:1,x:2000,y:2000,
    d:Math.hypot(px-2000,py-2000)}),
  placeNpcs:()=>[],npcState:n=>({x:n.home,y:n.homeY,dir:1}),
  houseBuildState253:()=>null,
  houseStageMats:()=>[{key:'wood',n:10}],
  isCanonicalPlot959:()=>true,
  outInWater:()=>false,outOnBridge:()=>false,
  __outsideQuarterHalls917:{
    hall:(d,q)=>({district:d,quarter:q,name:'تالار دور',
      x:9000+d*100+q,baseY:9000,w:360,h:340,
      ring:{x:9000,y:9047},spec:['city',[0,0,1,1],.5,360]}),
    props:()=>[]},
  __outsideCityDetail946:{
    building:(d,q,side)=>({x:9000+side*60+q*10,baseY:9000,
      w:300,h:300,ring:{x:9000,y:9042},name:'خانه دور',
      spec:['city',[0,0,1,1],.5,300]}),
    quarters946:Array.from({length:50},
      ()=>({courts:[],garden:[],neighbours:[]}))},
  __outsideDistricts911:{
    props(){throw new Error('identity fault')},
    entrance:()=>({x:0,y:0}),
    identity:Array.from({length:10},()=>['','','ورودی',''])},
  __outsideDistrictQuarters912:{
    names:Array.from({length:10},(_,d)=>
      Array.from({length:5},(_,q)=>'محله آزمون '+(d+1)+'-'+(q+1))),
    entrance:(d,q)=>({x:((d-1)%5)*4096+2030,
      y:(d>5?10000:0)+1140+(q-1)*1760}),
    props:(d,q)=>{const e=ctx.__outsideDistrictQuarters912
      .entrance(d,q);return[
      {type:'stone',x:e.x-138,y:e.y,size:112,seed:1,r:30},
      {type:'lantern',x:e.x+92,y:e.y+30,size:102,seed:2,r:16}]}},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/outside-sprites-v989.js','utf8'),ctx);
vm.runInContext(reset,ctx);
assert.equal(ctx.window.__outsideReset976
  .quarterEntranceDrawn976,true);
ctx.drawOutside({});ctx.__ents976=ctx.window.__outsideCleanEnts979;
const ents=ctx.__ents976;
const qProps=ents.filter(e=>e.kind960==='prop'&&e.keep974&&
  Math.abs(e.y-18180)<80);
assert.ok(qProps.length>=2,'nearest quarter entrance props kept');
const qLabel=ents.find(e=>e.kind960==='label'&&e.keep974&&
  e.x===10222&&e.y===18236);
assert.ok(qLabel,'quarter entrance ring/label kept');
drawn.length=0;labels.length=0;qLabel.f();
assert.ok(drawn.includes('ring'),'quarter entrance ring drawn');
assert.ok(labels.some(t=>t.includes('محله 5')&&
  t.includes('۲ زمین فعال')),'quarter name drawn');
assert.equal(ctx.solidAt(10222-138,18180),true,
  'drawn entrance stone solid');
assert.equal(ctx.solidAt(10222,18236),false,
  'quarter entrance centre open');
assert.ok(ctx.__outsideCleanFault976>=1,
  'identity section fault isolated');
const towerEnt=ents.find(e=>e.x===9440&&e.y===18920);
const workshopEnt=ents.find(e=>e.x===11060&&e.y===18920);
assert.ok(towerEnt&&workshopEnt,
  'tower/workshop survive identity fault');
drawn.length=0;towerEnt.f();
assert.ok(drawn.includes('drawImage'),
  'actual tower plate drawn v980');
drawn.length=0;workshopEnt.f();
assert.ok(drawn.length>=1,
  'actual workshop piece/path drawn v980');
const near=ctx.findNear();
assert.equal(near.type,'outsideQuarter912');
assert.equal(near.district,8);assert.equal(near.quarter,5);
assert.equal(near.nearRange976,166,'v981 expiry exactly at ring range');

/* minimap: seam districts + tower/workshop/gate + quarter */
const texts=[];
const mctx={
  setTransform(){},fillRect(){},save(){},restore(){},
  beginPath(){},rect(){},clip(){},moveTo(){},lineTo(){},
  stroke(){},setLineDash(){},strokeRect(){},ellipse(){},
  arc(){},fill(){},drawImage(){},
  createLinearGradient:()=>({addColorStop(){}}),
  measureText:t=>({width:String(t).length*10}),
  strokeText(){},fillText:t=>texts.push(String(t))};
const miniCv={width:300,height:232,getContext:()=>mctx};
const m={
  console,OUT_W:20480,OUT_H:20000,scene:'outside',
  hero:{x:4096,y:5000,face:'s'},S:{plot:null},
  outsidePlots:[],innerHeight:800,
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  fa:n=>String(n),
  districtRect:d=>({x:((d-1)%5)*4096,y:d>5?10000:0,w:4096,h:10000}),
  plotPos:(d,p)=>({x:((d-1)%5)*4096+400+p*20,
    y:(d>5?10000:0)+700+p*30}),
  outWater:()=>[],outLandmarkSpot669:()=>[99999,99999],
  drawMini(){},
  __outsideQuarterAt912:(px,py)=>({district:2,quarter:3}),
  __outsideQuarterHalls917:{halls:[
    {district:1,x:3500,baseY:5000},
    {district:2,x:4700,baseY:5000}]},
  __outsideDistricts911:{
    props(){throw new Error('identity fault')},
    entrance:()=>({x:0,y:0}),
    identity:Array.from({length:10},()=>['','','ورودی',''])},
  __outsideDistrictQuarters912:{
    entrance:(d,q)=>({x:((d-1)%5)*4096+2030,
      y:(d>5?10000:0)+1140+(q-1)*1760})},
  document:{
    getElementById:id=>id==='miniCv'?miniCv:
      {classList:{add(){}},style:{}},
    createElement:()=>({width:0,height:0,getContext:()=>mctx})},
};
m.window=m;
vm.createContext(m);
vm.runInContext(mini,m);
m.drawMini();
assert.equal(texts.filter(t=>t==='تالار').length,2,
  'halls from both seam districts on minimap');
for(const t of ['برج','کارگاه','دروازه شهر'])
  assert.ok(texts.includes(t),'minimap marker '+t);
texts.length=0;
m.hero.x=6126;m.hero.y=4660;
m.__outsideQuarterAt912=()=>({district:2,quarter:3});
m.drawMini();
assert.ok(texts.some(t=>t.startsWith('محله ')),
  'nearest quarter entrance tagged on minimap');
console.log('outside reset clash v976 ok');
