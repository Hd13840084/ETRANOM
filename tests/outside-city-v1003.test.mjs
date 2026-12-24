import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1003/);
assert.match(idx,/outside-city-v996\.js\?v=1003/);
for(const k of ['drawnBodyTruth1003:true','cachedGroundJoin1003:true',
  'softUpperFade1003:true','fallbackFenceSolid1003:true',
  'noInvisibleBody1003:true','noInvisibleBridge1003:true',
  'newHouseTypes1000:20','newHouseStages1000:5',
  'cityBuildingsOutside1000:false','fewReadyBuildings1000:true',
  'playerBuildsRest1000:true','plotsPerDistrict996:10',
  'stageDesignAtStageStart996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ready={new:true,env:true,bridge:true,tex:true};
const draws=[];
const ctx={console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:1000,y:900,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},outsidePlots:[],fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024,src:'env'},
  plateReady:img=>!!img&&(img.src==='env'?ready.env:
    img.src&&img.src.includes('bridge')?ready.bridge:
    img.src&&img.src.includes('new-houses')?ready.new:ready.tex),
  loadPlate:(img,src)=>{img.src=src;return img},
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
/* cached exact ground join + soft upper fade, hero behind */
ctx.hero.x=1000;ctx.hero.y=900;
assert.equal(api.drawHouse(1,1000,1000),true);
assert.equal(api.groundJoinCache.size,1,'ground join cached');
assert.equal(api.fadeCache.size,1,'soft fade cached');
const firstDraws=draws.length;
assert.equal(api.drawHouse(1,1000,1000),true);
assert.equal(api.groundJoinCache.size,1,'ground join reused');
assert.equal(api.fadeCache.size,1,'soft fade reused');
assert.ok(draws.length>firstDraws,'cached pieces still draw');
/* all approved pieces still draw */
ctx.hero.x=100;ctx.hero.y=100;
for(let t=1;t<=20;t++)for(let s=0;s<5;s++)
  assert.equal(api.drawHouse(t,3000,3000,s,.5),true,
    'stage '+t+'/'+s);
/* drawn-body truth: no invisible hall/workshop/plot body */
const hall=api.hall(8,4);
assert.equal(api.solid(hall.x-120,hall.baseY-50),true,
  'drawn hall solid');
assert.equal(api.solid(20480/2+820-120,8108-1080-50),true,
  'drawn workshop solid');
const plot=canonical(8)[0],pos=api.plotPos(8,plot);
ctx.outsidePlots=[{district:8,plot,house_type:1,hero_name:'x'}];
assert.equal(api.solid(pos.x-90,pos.y-14),true,
  'drawn plot house solid');
ready.new=false;
assert.equal(api.solid(hall.x-120,hall.baseY-50),false,
  'undrawn hall not invisible wall');
assert.equal(api.solid(20480/2+820-120,8108-1080-50),false,
  'undrawn workshop not invisible wall');
assert.equal(api.solid(pos.x-90,pos.y-14),false,
  'undrawn plot house not invisible wall');
ready.new=true;
/* fallback fence is drawn, therefore solid; env props only when drawn */
ctx.outsidePlots=[];
assert.equal(api.solid(pos.x-400,pos.y),true,'fence solid');
ready.env=false;
assert.equal(api.solid(pos.x-400,pos.y),true,
  'fallback fence solid where drawn');
const yard=api.yardProps(3,canonical(3)[0],
  api.plotPos(3,canonical(3)[0]),false);
const solidProp=yard.find(p=>p.r>0);
assert.ok(solidProp,'district yard has solid prop');
assert.equal(api.solid(solidProp.x,solidProp.y),false,
  'undrawn env prop not invisible wall');
ready.env=true;
assert.equal(api.solid(solidProp.x,solidProp.y),true,
  'drawn env prop solid');
/* bridge deck/rails only when bridge body drawn */
assert.equal(api.onBridge(2048,2325),true,'drawn deck open');
assert.equal(api.inWater(2048,2325),false,'deck crosses water');
assert.equal(api.solid(2048+112,2325),true,'drawn rail solid');
ready.bridge=false;
assert.equal(api.onBridge(2048,2325),false,'no invisible deck');
assert.equal(api.inWater(2048,2325),true,'canal closed undrawn');
assert.equal(api.solid(2048+112,2325),true,
  'canal itself remains closed');
console.log('outside-city-v1003 ok');
