import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-hall-gathering-east-v924.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-north-v925/);
assert.match(idx,/outside-hall-gathering-south-v923\.js\?v=923"><\/script><script defer src="assets\/outside-hall-gathering-east-v924\.js\?v=924"><\/script>/);
assert.match(mod,/eastSeatedNeighbours:100/);
assert.match(mod,/gatheringBenches:100/);
assert.match(mod,/entranceCorridorOpen:true/);
assert.match(mod,/pathsAroundBenchesOpen:true/);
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
const api=ctx.window.__outsideHallGathering924;
assert.equal(api.halls,50);
assert.equal(api.eastSeatedNeighbours,100);
assert.equal(api.gatheringBenches,100);
for(let d=1;d<=10;d++)for(let q=1;q<=5;q++){
  const a=halls[(d-1)*5+q-1];
  const seated=api.seated(d,q),benches=api.benches(d,q);
  assert.equal(seated.length,2);
  for(const s of seated){
    assert.equal(api.solid(s.x,s.y,d,q),true);
    assert.ok(s.x-a.ring.x>=220);
    assert.ok(s.y-a.baseY>=100&&s.y-a.baseY<=200);
    assert.ok(s.name.length>0);
  }
  assert.equal(benches.length,2);for(const b of benches)assert.equal(api.solid(b.x,b.y,d,q),true);
  assert.equal(api.solid(a.ring.x,a.ring.y,d,q),false);
  assert.equal(api.solid(a.ring.x+150,a.baseY+150,d,q),false);
  assert.equal(api.solid(a.ring.x+232,a.baseY+150,d,q),false);
  assert.equal(api.solid(a.ring.x+300,a.baseY+150,d,q),false);
}
/* east seated neighbour interaction opens its own real panel */
const s=api.seated(7,5)[1];
ctx.hero.x=s.x;ctx.hero.y=s.y+70;
const near=ctx.findNear();
assert.equal(near.type,'outsideHallGathering924');
ctx.interact();
assert.match(panel,/حلقه گردهمایی تالار 7-5/);
assert.match(panel,/گرفته‌شده/);
assert.match(panel,/ثبت قطعه‌ها/);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hall-gathering-east-v924 ok: 50 hall gatherings x 2 east seated neighbours + identity benches, corridor/paths open, no button/SQL');
