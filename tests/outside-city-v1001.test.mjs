import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1001/);
assert.match(idx,/outside-new-houses-v1000\.js\?v=1000/);
assert.match(idx,/outside-city-v996\.js\?v=1001/);
for(const k of ['liveFaultsFixed1001:true','cityScale1001:.8',
  'diamondBaseFoundation1001:true','footprintCollision1001:true',
  'upperFadeOnly1001:true','surveyedEmptyPlot1001:true',
  'groundedFence1001:true','orderedDistrictDecor1001:true',
  'bridgeSign1001:true','fpsFrameCut1001:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'cityBuildingsOutside1000:false','fewReadyBuildings1000:true',
  'playerBuildsRest1000:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const draws=[];
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:10240,y:7248,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024},plateReady:()=>true,
  loadPlate:(img)=>img,
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      typeof p==='string'?()=>{}:undefined,set:()=>true})}),
    getElementById:()=>null},
  x:new Proxy({},{get:(t,p)=>p==='drawImage'?
    (...a)=>draws.push(a):typeof p==='string'?()=>{}:undefined,
    set:()=>true}),
  drawEnvSpriteAt:()=>{},window:{}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
/* city-coordinated scale: no 500px+ pasted bodies */
for(let t=1;t<=20;t++){
  draws.length=0;
  assert.equal(api.drawHouse(t,1000,1000),true);
  const body=draws.at(-1);
  assert.ok(body[7]<=470,'type '+t+' width '+body[7]);
}
/* every stage still draws its own approved piece */
for(let t=1;t<=20;t++)for(let s=0;s<5;s++){
  draws.length=0;
  assert.equal(api.drawHouse(t,1000,1000,s,.5),true);
  assert.ok(draws.length>=2,'stage '+t+'/'+s);
}
/* footprint collision: body base solid, behind-building open,
   entrance notch open (hero never stopped on roof/facade) */
const hall=api.hall(1,1);
assert.equal(api.solid(hall.x+100,hall.baseY-40),true,'base solid');
assert.equal(api.solid(hall.x,hall.baseY-180),false,'behind open');
assert.equal(api.solid(hall.ring.x,hall.baseY-20),false,'entrance open');
/* bridge centre open, water beside closed, fence joined/gate open */
assert.equal(api.onBridge(2048,2325),true);
assert.equal(api.inWater(2048+105,2325),true);
assert.equal(api.solid(2048,2325),false);
const pos=api.plotPos(8,canonical(8)[0]);
assert.equal(api.solid(pos.x-400,pos.y),true,'fence side solid');
assert.equal(api.solid(pos.x,pos.y+250),false,'fence gate open');
/* ordered symmetric district decor, distinct per district */
const props=api.props(1,1);
assert.ok(props.length>=30,'rich decor');
const garden=props.filter(p=>Math.abs(p.x-2048)>700);
assert.ok(garden.length>=16,'garden rows');
const set1=new Set(api.props(1,1).map(p=>p.type));
const set3=new Set(api.props(3,1).map(p=>p.type));
assert.ok([...set1].some(t=>!set3.has(t)),'district decor distinct');
console.log('outside-city-v1001 ok');
