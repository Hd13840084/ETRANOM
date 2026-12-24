import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v990/);
assert.match(idx,/outside-city-promenade-v948\.js\?v=959"><\/script><script defer src="assets\/outside-live-faults-v949\.js\?v=958/);
const src=read('assets/outside-live-faults-v949.js');
for(const k of ['globalDetailBudget:true','npcBodiesFirst:true',
  'taggedCameraCull:true','creamEllipseDeleted:true',
  'extraButton:false','newSql:false','richCityV291Applied:false'])
  assert.match(src,new RegExp(k.replace(':','\\s*:\\s*')));
assert.match(read('assets/outside-natural-v902.js'),/globalAlpha=\.02/);
assert.doesNotMatch(read('assets/outside-natural-v902.js'),
  /ellipse\(q\.x,q\.y,235,193/);
assert.match(read('assets/outside-natural-v903.js'),/110,50/);
assert.match(read('assets/outside-natural-v903.js'),/q\.x-118,q\.y-158/);
assert.match(read('assets/outside-city-detail-v946.js'),/prio949:e\.p/);
assert.match(read('assets/outside-city-promenade-v948.js'),/prio949:e\.p/);

const ents=[{y:-1e9,x:0,f:()=>{}}];
for(let i=0;i<50;i++)ents.push({y:i+400,x:i+400,piece:true,prio949:2,f:()=>{}});
for(let i=0;i<50;i++)ents.push({y:i+400,x:i+400,piece:true,prio949:0,f:()=>{}});
for(let i=0;i<10;i++)ents.push({y:i+400,x:i+400,piece:true,prio949:-1,f:()=>{}});
ents.push({y:0,x:5000,piece:true,prio949:-1,f:()=>{}});
const sandbox={console,Math,window:{__depthExtra852:()=>ents.slice()},
  scene:'outside',W:400,H:800,S:{zoom:1},perfScale:1,
  hero:{x:0,y:0},dist:(a,b,c,d)=>Math.hypot(a-c,b-d)};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
const out=sandbox.window.__depthExtra852();
const tagged=out.filter(e=>e.prio949!==undefined);
assert.equal(tagged.length,110,'v950 candidate pool, final frame composed outermost');
assert.equal(tagged.filter(e=>e.prio949===-1).length,10,
  'NPC bodies first, none cut');
assert.equal(tagged.filter(e=>e.prio949===0).length,50,
  'buildings next');
assert.equal(tagged.filter(e=>e.prio949===2).length,50,
  'soft detail reaches v950 composition');
assert.ok(!tagged.some(e=>e.x===5000),'off-camera piece culled');
sandbox.perfScale=.3;
assert.equal(sandbox.window.__depthExtra852()
  .filter(e=>e.prio949!==undefined).length,56,
  'low perf candidate pool tighter');
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
console.log('outside-live-faults-v949 ok');
