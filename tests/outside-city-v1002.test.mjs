import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html'),js=read('assets/outside-city-v996.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v1002/);
assert.match(idx,/outside-new-houses-v1000\.js\?v=1000/);
assert.match(idx,/outside-city-v996\.js\?v=1002/);
for(const k of ['everyPlotYard1002:true','districtYardBeds1002:true',
  'frontFenceSeated1002:true','gatePosts1002:true',
  'duplicatePlotLabelDeleted1002:true',
  'builderThroughConstruction1002:true','newHouseTypes1000:20',
  'newHouseStages1000:5','cityBuildingsOutside1000:false',
  'fewReadyBuildings1000:true','playerBuildsRest1000:true',
  'plotsPerDistrict996:10','stageDesignAtStageStart996:true',
  'extraButton:false','newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
assert.ok(js.includes('g.translate(460,front?-60:430)'),
  'front fence seated on collision line');
assert.ok(!js.includes('setLineDash([18,14])'),
  'dashed survey rectangle deleted');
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
/* every district/plot yard: ordered side beds, entrance+gate clear,
   distinct district planting, exact solid prop collision */
const districtSets=[];
for(let d=1;d<=10;d++){
  const types=new Set();
  for(const p of canonical(d)){
    const pos=api.plotPos(d,p);
    const yard=api.yardProps(d,p,pos,true);
    assert.equal(yard.length,8,'occupied yard '+d+'/'+p);
    for(const pr of yard){
      types.add(pr.type);
      assert.equal(Math.abs(pr.x-pos.x),318,'side bed');
      assert.ok(Math.abs(pr.x-pos.x)>260,'house footprint clear');
      assert.ok(pr.y<pos.y+180,'gate clear');
    }
    const emptyYard=api.yardProps(d,p,pos,false);
    assert.equal(emptyYard.length,6,'empty yard '+d+'/'+p);
    for(const pr of emptyYard)
      if(pr.r>0)assert.equal(api.solid(pr.x,pr.y),true,
        'yard prop solid '+pr.type);
    assert.equal(api.solid(pos.x,pos.y+250),false,'gate open');
    assert.equal(api.solid(pos.x-400,pos.y),true,'fence solid');
  }
  districtSets.push(types);
}
assert.ok([...districtSets[0]].some(t=>!districtSets[2].has(t)),
  'district yard planting distinct');
assert.ok(districtSets[3].has('burnt'),'burnt district identity');
/* all 20 types x 5 stages still draw approved pieces */
for(let t=1;t<=20;t++)for(let s=0;s<5;s++){
  draws.length=0;
  assert.equal(api.drawHouse(t,1000,1000,s,.5),true);
  assert.ok(draws.length>=2,'stage '+t+'/'+s);
}
console.log('outside-city-v1002 ok');
