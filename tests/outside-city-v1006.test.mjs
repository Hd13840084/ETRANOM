import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1006/);
assert.match(idx,/outside-city-v996\.js\?v=1006/);
assert.ok(!idx.includes('outside-sprites-v989'),
  'old Ash City/settlement sprite atlas not loaded outside');
for(const k of ['stageFootprint1006:true',
  'foundationFootprint1006:true',
  'framePostsOpenInterior1006:true',
  'stageGroundJoin1006:true','stageHeroFade1006:true',
  'stageClickTarget1006:true','nearBuildingQuality1006:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'cityBuildingsOutside1000:false','fewReadyBuildings1000:true',
  'playerBuildsRest1000:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:100,y:100,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},outsidePlots:[],fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024,src:'env'},
  plateReady:()=>true,
  loadPlate:(img,src)=>{img.src=src;return img},
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      p==='createLinearGradient'?()=>({addColorStop(){}}):
      typeof p==='string'?()=>{}:undefined,set:()=>true})}),
    getElementById:()=>null},
  x:new Proxy({},{get:(t,p)=>typeof p==='string'?()=>{}:undefined,
    set:()=>true}),
  drawEnvSpriteAt:()=>{},window:{}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(read('assets/outside-new-houses-v1000.js'),ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api);
const meta=ctx.window.__outsideNewHouses1000;
for(let t=1;t<=20;t++){
  const geo=meta.types[t-1],w=Math.round(geo.w*.8);
  const cx=3000,base=3000;
  const ex=cx+(geo.entrance-.5)*w;
  const tops=[1,2,3,4,5].map(s=>api.stageFootprint(t,s).top);
  assert.deepEqual(tops,[54,92,104,112,118],
    'stage footprint grows with the build type '+t);
  /* stage 1: low foundation only, no final-house invisible wall */
  assert.equal(api.stageSolid(cx-w*.3,base-30,t,1,cx,base),true,
    'foundation solid type '+t);
  assert.equal(api.stageSolid(cx,base-80,t,1,cx,base),false,
    'above foundation open type '+t);
  assert.equal(api.stageSolid(ex,base-20,t,1,cx,base),false,
    'foundation entrance open type '+t);
  /* stage 2: drawn posts solid, frame interior open */
  assert.equal(api.stageSolid(cx-w*.36,base-40,t,2,cx,base),true,
    'frame post solid type '+t);
  assert.equal(api.stageSolid(cx,base-40,t,2,cx,base),false,
    'frame interior open type '+t);
  assert.equal(api.stageSolid(cx+w*.24,base-40,t,2,cx,base),false,
    'between frame posts open type '+t);
  /* stage 3: own walls solid below eave footprint, door open */
  assert.equal(api.stageSolid(cx-w*.3,base-50,t,3,cx,base),true,
    'walls solid type '+t);
  assert.equal(api.stageSolid(cx,base-110,t,3,cx,base),false,
    'above wall footprint open type '+t);
  assert.equal(api.stageSolid(ex,base-20,t,3,cx,base),false,
    'wall door open type '+t);
  /* stages 4/5: roof/body then final footprint, door open */
  assert.equal(api.stageSolid(cx-w*.3,base-108,t,4,cx,base),true,
    'roof/body solid type '+t);
  assert.equal(api.stageSolid(cx-w*.3,base-108,t,5,cx,base),true,
    'final body solid type '+t);
  assert.equal(api.stageSolid(ex,base-20,t,5,cx,base),false,
    'final door open type '+t);
  for(let s=0;s<5;s++)
    assert.equal(api.drawHouse(t,cx,base,s,.5),true,
      'draw stage '+t+'/'+s);
}
/* hero behind a construction stage still draws (soft fade path) */
ctx.hero.x=3000;ctx.hero.y=2860;
for(let t=1;t<=20;t++)for(let s=0;s<4;s++)
  assert.equal(api.drawHouse(t,3000,3000,s,.8),true,
    'hero-behind stage draw '+t+'/'+s);
console.log('outside-city-v1006 ok');
