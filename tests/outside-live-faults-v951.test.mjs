import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-connected-v957/);
assert.match(idx,/outside-city-composition-v950\.js\?v=956"><\/script><script defer src="assets\/outside-live-faults-v951\.js\?v=956/);
const src=read('assets/outside-live-faults-v951.js');
for(const k of ['trueGlobalSceneBudget:true',
  'baseNearestCapped:true','waterBasesDropped:true',
  'hallRingWinsInteract:true','forecourtEllipseDeleted:true',
  'fenceCityScale:true','waterLilyCityScale:true',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false'])
  assert.match(src,new RegExp(k.replace(':','\\s*:\\s*')));
assert.doesNotMatch(read('assets/outside-quarter-halls-v917.js'),
  /ellipse\(a\.ring\.x,\(y0\+y1\)\/2,118/);
assert.match(read('assets/outside-natural-v903.js'),/110,50/);
assert.match(read('assets/outside-natural-v903.js'),/i\/n,48\)/);
assert.match(read('assets/outside-natural-v902.js'),
  /globalAlpha=\.02/);

function run(perfScale){
  const ents=[{y:-1e9,x:0,f:()=>{}}];
  for(let i=0;i<200;i++)
    ents.push({y:i+300,x:i+300,f:()=>{}}); /* untagged base, far: v956 near solids exempt */
  for(let i=0;i<48;i++)
    ents.push({y:i+5,x:i+5,piece:true,prio949:-1,f:()=>{}});
  ents.push({y:20,x:9999,piece:true,prio949:0,f:()=>{}});
  const sandbox={console,Math,Date,
    window:{__depthExtra852:()=>ents.slice(),
      __outsideQuarterHalls917:{halls:[
        {district:7,quarter:1,name:'تالار بید رود',
         ring:{x:100,y:100}}]}},
    scene:'outside',perfScale,W:1920,H:959,S:{zoom:1},
    hero:{x:0,y:0},entranceAnim:null,outsidePlots:[],
    dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
    outInWater:(px)=>px>9000,
    findNear:()=>({type:'outsideCityPromenadeHost948'})};
  vm.createContext(sandbox);vm.runInContext(src,sandbox);
  return{sandbox,out:sandbox.window.__depthExtra852()};
}
let r=run(1);
assert.equal(r.out.filter(e=>e.y<-1e8).length,1,
  'ground strip exempt');
assert.equal(r.out.filter(e=>e.prio949===undefined&&e.y>-1e8)
  .length,72,'base chain finally capped, FPS root');
assert.equal(r.out.filter(e=>e.prio949===-1).length,48,
  'tagged NPC bodies kept');
assert.equal(r.out.some(e=>e.x===9999),false,
  'building base on water dropped, never floats');
assert.equal(r.sandbox.window.__outsideLiveFaults951
  .stats951().waterDropped,1);
r=run(.3);
assert.equal(r.out.filter(e=>e.prio949===undefined&&e.y>-1e8)
  .length,36,'low perf base tighter');
const near=r.sandbox.findNear();
assert.equal(near.type,'outsideHallEnter919',
  'hall ring wins existing interact over decorative host');
assert.equal(near.district,7);
assert.match(near.label,/ورود به تالار بید رود/);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
console.log('outside-live-faults-v951 ok');
