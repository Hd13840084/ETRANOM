import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
const js=read('assets/outside-city-v996.js');
const core=read('assets/outside-city-v217.js');
/* Eron order: whole old outside city deleted, redesigned exactly
   like Ash City and the three settlements, even better */
assert.match(idx,/2026-12-24-outside-reset-clash-v1002/);
assert.match(idx,/outside-city-v996.js\?v=1002/);
assert.match(core,/OUT_W=20480,OUT_H=8108/);
for(const v of [895,896,897,898,900,901,902,903,904,905,915,916,
  918,929,934,935,936,937,938,939,940,941,942,943,944,945,947,
  948,949,950,951,952])
  assert.ok(!new RegExp('assets/outside-[^"]*-v'+v+'\\.js')
    .test(idx),'legacy outside v'+v+' deleted');
for(const k of ['oldOutsideDeleted996:true',
  'redesignedLikeCitySettlements996:true',
  'plotsPerDistrict996:10','totalActivePlots996:100',
  'decorativeHousesPerDistrict996:0','halls996:50',
  'districtsConnected996:true','districtsDistinct996:true',
  'gapsOpen996:true','invisibleWallsDeleted996:true',
  'polishedSpriteHousesTower996:true',
  'stageDesignAtStageStart996:true','clashFiveStage996:true',
  'bridge996:true','hallEntry996:true',
  'minimapMarkers996:true','northGateRoute996:true',
  'legacyLayersDeleted996:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.ok(js.includes(k),k);
/* functional layout/collision truth in a VM */
const canonical=d=>{const out=[];
  for(let q=0;q<5;q++){const c1=(d*3+q*7)%10;
    out.push(q*20+c1+1,q*20+10+(c1+5)%10+1)}return out};
const ctx={
  console,Math,Date,Set,Map,WeakMap,Array,Object,JSON,
  OUT_W:20480,OUT_H:8108,scene:'outside',
  hero:{x:10240,y:7248,vx:0,vy:0,face:'n'},
  S:{plot:null,houseBuild:null},
  fa:n=>String(n),
  dist:(x0,y0,x1,y1)=>Math.hypot(x1-x0,y1-y0),
  label:()=>{},toast:()=>{},openPanel:()=>{},
  canonicalPlots959:canonical,
  activePlots959:canonical,
  quarterPlots959:(d,q)=>canonical(d).slice((q-1)*2,q*2),
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  HOUSE_TYPES:Array.from({length:20},(_,i)=>'خانه '+(i+1)),
  envAtlas:{width:1024,height:1024},
  plateReady:()=>true,
  loadPlate:(img)=>img,
  Image:class{constructor(){this.width=512;this.height=512}},
  document:{createElement:()=>({width:0,height:0,
    getContext:()=>new Proxy({},{get:(t,p)=>
      p==='measureText'?()=>({width:10}):
      typeof p==='string'?()=>{}:undefined,
      set:()=>true})}),
    getElementById:()=>null},
  x:new Proxy({},{get:(t,p)=>
    typeof p==='string'?()=>{}:undefined,set:()=>true}),
  window:{},
};
ctx.window=ctx;
vm.createContext(ctx);
vm.runInContext(js,ctx);
const api=ctx.window.__outsideCity996;
assert.ok(api,'api published');
assert.deepEqual([...api.districtSize996],[4096,4054]);
assert.deepEqual([...api.worldSize996],[20480,8108]);
/* exactly 10 plots + 10 distinct decorative houses + 5 halls
   per district, everything inside its district */
for(let d=1;d<=10;d++){
  const r=api.rect(d),plots=canonical(d);
  assert.equal(plots.length,10);
  const types=new Set();
  for(const p of plots){
    const pos=api.plotPos(d,p);
    assert.ok(pos.x>r.x+400&&pos.x<r.x+r.w-400,'plot x in district');
    assert.ok(pos.y>r.y+300&&pos.y<r.y+r.h-300,'plot y in district');
  }
  for(let q=1;q<=5;q++){
    const a=api.hall(d,q);
    assert.ok(a.x>r.x&&a.x<r.x+r.w&&a.baseY>r.y&&
      a.baseY<r.y+r.h,'hall inside district '+d+' q'+q);
    for(const side of[-1,1]){
      const b=api.building(d,q,side);
      types.add(b.type);
      assert.ok(b.x>r.x&&b.x<r.x+r.w&&b.baseY>r.y&&
        b.baseY<r.y+r.h,'house inside district '+d);
    }
  }
  assert.equal(types.size,10,'10 distinct houses district '+d);
}
/* district 8 civic bodies never overlap tower/workshop/gate */
{
  const bodies=[];
  for(let q=1;q<=5;q++){
    bodies.push(api.hall(8,q));
    bodies.push(api.building(8,q,-1),api.building(8,q,1));
  }
  const civic=[{x:9440-30,baseY:7028,w:400},
    {x:11060,baseY:7028,w:450},{x:10240,baseY:7688,w:400}];
  for(const b of bodies)for(const c of civic){
    const overlap=Math.abs(b.x-c.x)<(b.w+c.w)/2-40&&
      Math.abs(b.baseY-c.baseY)<300;
    assert.ok(!overlap,'district8 body clear of civic');
  }
}
/* open seams/gaps, exact fence gate, hall body, canal bridge */
assert.equal(api.solid(4096,810),false,'district seam street open');
assert.equal(api.solid(6144,4054),false,'row seam avenue open');
assert.equal(api.solid(10240,7248),false,'spawn open');
assert.equal(api.solid(6144,6379),false,'canal bridge deck open');
assert.equal(api.solid(6144+420,6379),true,'canal water solid');
assert.equal(api.solid(6144+140,6379),true,'bridge rail solid');
assert.equal(api.onBridge(6144,6379),true);
assert.equal(api.inWater(6144+420,6379),true);
{
  const p=canonical(8)[8],pos=api.plotPos(8,p);
  assert.equal(api.solid(pos.x,pos.y+250),false,'fence gate open');
  assert.equal(api.solid(pos.x-300,pos.y+250),true,
    'drawn fence solid');
  assert.equal(api.solid(pos.x,pos.y-360),true,'back fence solid');
}
{
  const a=api.hall(8,4);
  assert.equal(api.solid(a.x+100,a.baseY-40),true,'hall body solid');
  assert.equal(api.solid(a.ring.x,a.ring.y),false,
    'hall entrance ring open');
  ctx.hero.x=a.ring.x;ctx.hero.y=a.ring.y;
  const near=api.near();
  assert.equal(near.type,'outsideHallEnter919',
    'hall entry reachable from spawn district');
}
{
  ctx.hero.x=10240;ctx.hero.y=7248;
  const near=api.near();
  assert.ok(near,'near target at spawn');
}
console.log('outside-city-v996 ok');
