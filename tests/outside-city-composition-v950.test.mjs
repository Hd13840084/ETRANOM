import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v976/);
assert.match(idx,/outside-live-faults-v949\.js\?v=958"><\/script><script defer src="assets\/outside-city-composition-v950\.js\?v=958/);
const src=read('assets/outside-city-composition-v950.js');
for(const k of ['balancedCityFrame:true','npcBodiesReserved:true',
  'buildingsReserved:true','solidDetailReserved:true',
  'softDetailReserved:true','nearestBuildingRingOnly:true',
  'nearestBuildingPlateOnly:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.match(src,new RegExp(k.replace(':','\\s*:\\s*')));
assert.match(read('assets/outside-city-detail-v946.js'),
  /__nearestDecor950/);
assert.match(read('assets/outside-city-promenade-v948.js'),
  /__nearestDecor950/);
assert.match(read('assets/outside-natural-v902.js'),
  /globalAlpha=\.02/);
assert.match(read('assets/outside-natural-v902.js'),/384,384/);
assert.match(read('assets/outside-natural-v902.js'),
  /globalAlpha=\.07/);

function run(perfScale,make){
  const ents=[{y:-1e9,x:0,f:()=>{}}];
  make(ents);
  const sandbox={console,Math,
    window:{__depthExtra852:()=>ents.slice()},
    scene:'outside',perfScale,hero:{x:0,y:0},
    dist:(a,b,c,d)=>Math.hypot(a-c,b-d)};
  vm.createContext(sandbox);vm.runInContext(src,sandbox);
  return{sandbox,out:sandbox.window.__depthExtra852()};
}
let r=run(1,ents=>{
  for(const p of[-1,0,1,2])
    for(let i=0;i<50;i++)
      ents.push({y:i+400,x:i+400,piece:true,prio949:p,f:()=>{}});
});
let tagged=r.out.filter(e=>e.prio949!==undefined);
assert.equal(tagged.length,48,'balanced city frame total');
assert.equal(tagged.filter(e=>e.prio949===-1).length,14,
  'NPC bodies reserved, not a label crowd');
assert.equal(tagged.filter(e=>e.prio949===0).length,8,
  'buildings reserved, low volume');
assert.equal(tagged.filter(e=>e.prio949===1).length,6,
  'solid detail reserved');
assert.equal(tagged.filter(e=>e.prio949===2).length,20,
  'soft garden detail rich, gaps open');
assert.equal(JSON.stringify(r.sandbox.window.__nearestDecor950),'null',
  'no building focused beyond 340, near solids kept by v956');

r=run(.3,ents=>{
  for(const p of[-1,0,1,2])
    for(let i=0;i<50;i++)
      ents.push({y:i+400,x:i+400,piece:true,prio949:p,f:()=>{}});
});
tagged=r.out.filter(e=>e.prio949!==undefined);
assert.equal(tagged.length,28,'low perf frame tighter');
assert.equal(tagged.filter(e=>e.prio949===-1).length,10);
assert.equal(tagged.filter(e=>e.prio949===0).length,4);
assert.equal(tagged.filter(e=>e.prio949===1).length,4);
assert.equal(tagged.filter(e=>e.prio949===2).length,10);

r=run(1,ents=>{
  for(let i=0;i<3;i++)
    ents.push({y:i,x:i,piece:true,prio949:-1,f:()=>{}});
  for(let i=0;i<50;i++)
    ents.push({y:i+400,x:i+400,piece:true,prio949:2,f:()=>{}});
});
tagged=r.out.filter(e=>e.prio949!==undefined);
assert.equal(tagged.length,48,'unused share filled, sparse stays rich');
assert.equal(tagged.filter(e=>e.prio949===-1).length,3);
assert.equal(r.sandbox.window.__nearestDecor950,null,
  'no building ring/plate when none near');

for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
console.log('outside-city-composition-v950 ok');
