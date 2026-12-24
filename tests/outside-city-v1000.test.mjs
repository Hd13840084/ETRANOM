import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1002/);
assert.match(idx,/outside-new-houses-v1000\.js\?v=1000/);
assert.match(idx,/outside-city-v996\.js\?v=1002/);
for(const k of ['newBuildingsApproved1000:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'newStagePieces1000:100','cityBuildingsOutside1000:false',
  'fewReadyBuildings1000:true','playerBuildsRest1000:true',
  'districtDecorDetail1000:true',
  'everyPlotPositionNatural1000:true',
  'decorativeHousesPerDistrict996:0',
  'plotsPerDistrict996:10','stageDesignAtStageStart996:true',
  'clashFiveStage996:true','extraButton:false','newSql:false',
  'richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
assert.ok(fs.existsSync('assets/outside-new-houses-v1000.webp'));
assert.ok(fs.statSync('assets/outside-new-houses-v1000.webp').size<2200000);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const draws=[];
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:2048,y:2325,vx:0,vy:0,face:'n'},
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
const meta=ctx.__outsideNewHouses1000;
assert.equal(meta.src,'assets/outside-new-houses-v1000.webp');
assert.equal(Object.keys(meta.rects).length,100,'20x5 pieces');
assert.equal(meta.types.length,20);
for(let t=1;t<=20;t++)for(let s=1;s<=5;s++){
  const r=meta.rects['h'+t+'s'+s];
  assert.ok(r&&r[2]>80&&r[3]>40,'piece '+t+'/'+s);
}
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
assert.equal(api.decorativeHousesPerDistrict996,0);
/* every type, every stage draws its own actual piece */
for(let t=1;t<=20;t++)for(let s=0;s<5;s++){
  draws.length=0;
  assert.equal(api.drawHouse(t,1000,1000,s,.5),true);
  assert.ok(draws.length>=2,'stage design+solid '+t+'/'+s);
}
draws.length=0;
assert.equal(api.drawHouse(20,1000,1000),true);
assert.ok(draws.length>=1,'completed type20');
/* district decorative detail differs by district, no ready houses */
const set1=new Set(api.props(1,1).map(p=>p.type));
const set3=new Set(api.props(3,1).map(p=>p.type));
assert.ok([...set1].some(t=>!set3.has(t)),'district decor distinct');
assert.ok(api.props(1,1).length>=30,'rich district decor');
/* bridge/fence/gate invariants preserved */
assert.equal(api.onBridge(2048,2325),true);
assert.equal(api.inWater(2048+105,2325),true);
assert.equal(api.solid(2048,2325),false);
const pos=api.plotPos(8,canonical(8)[0]);
assert.equal(api.solid(pos.x-400,pos.y),true,'fence side solid');
assert.equal(api.solid(pos.x,pos.y+250),false,'fence gate open');
/* hall body solid, entrance notch open */
const hall=api.hall(1,1);
assert.equal(api.solid(hall.x+120,hall.baseY-40),true,'hall body solid');
assert.equal(api.solid(hall.ring.x,hall.baseY-20),false,
  'hall entrance open');
console.log('outside-city-v1000 ok');
