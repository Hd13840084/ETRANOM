import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-gathering-v922.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-north-v925/);
assert.match(idx,/outside-hall-neighbours-v921\.js\?v=921"><\/script><script defer src="assets\/outside-hall-gathering-v922\.js\?v=922"><\/script>/);
assert.match(mod,/seatedNeighbours:100/);
assert.match(mod,/bannerPoles:100/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/extraButton:false/);
assert.match(mod,/newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
new Function(mod);
let panel='';
const halls=[];
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++)
  halls.push({district:d,quarter:q,name:'تالار '+d+'-'+q,
    service:'خدمت '+d+'-'+q,x:d*4000+q*100,baseY:q*1760,
    ring:{x:d*4000+q*100,y:q*1760+47},accent:'#ffd75e'});
const ctx={
  window:{},console,scene:'outside',entranceAnim:null,T:1,
  hero:{x:0,y:0,actionT:0},near:null,
  fa:n=>String(n),dist:(a,b,c,d)=>Math.hypot(a-c,b-d),ease:t=>t,
  IT:'<div>',closeBtn:'</div>',OUT_W:20480,OUT_H:20000,
  DISTRICTS:Array.from({length:10},(_,i)=>['منطقه '+(i+1)]),
  districtRect:d=>({x:((d-1)%5)*4096,y:d<=5?0:10000}),
  outsidePlots:[{district:7,plot:81,house_type:3},
    {district:7,plot:82,house_type:0}],
  myPlot:()=>({district:8,plot:95}),
  openPanel:h=>{panel=h},label:()=>{},
  solidAt:()=>false,findNear:()=>null,interact:()=>null,
};
ctx.window.__outsideQuarterHalls917={
  halls,hall:(d,q)=>halls[(d-1)*5+q-1]};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const api=ctx.window.__outsideHallGathering922;
assert.equal(api.halls,50);
assert.equal(api.seatedNeighbours,100);
assert.equal(api.bannerPoles,100);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1];
  const seated=api.seated(d,q),banners=api.banners(d,q);
  assert.equal(seated.length,2);
  assert.equal(banners.length,2);
  for(const s of seated){
    assert.equal(api.solid(s.x,s.y,d,q),true);
    assert.ok(a.ring.x-s.x>=140);
    assert.ok(s.name.length>0);
  }
  for(const b of banners){
    assert.equal(api.solid(b.x,b.y,d,q),true);
    assert.ok(Math.abs(b.x-a.ring.x)>=180);
  }
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x,a.baseY+150,d,q),false);
}
/* seated neighbour interaction opens its own real panel */
const s=api.seated(7,5)[1];
ctx.hero.x=s.x;ctx.hero.y=s.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallGathering922');
ctx.interact();
assert.match(panel,/گردهمایی تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/ثبت قطعه‌ها/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-gathering-v922 ok: 50 hall gatherings x 2 seated neighbours + 2 banner poles, corridor open, no button/SQL');
