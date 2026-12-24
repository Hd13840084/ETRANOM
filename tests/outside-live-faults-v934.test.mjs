import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v934\.js\?v=942/);
assert.match(idx,/outside-quarter-avenues-v915\.js\?v=945/);
assert.match(idx,/outside-quarter-streets-v916\.js\?v=945/);
const v915=read('assets/outside-quarter-avenues-v915.js');
assert.doesNotMatch(v915,/ellipse\(cx,cy,rx-12/); /* plaza ring gone */
assert.match(v915,/hero\.x-820/); /* camera-clipped avenue */
const v916=read('assets/outside-quarter-streets-v916.js');
assert.doesNotMatch(v916,/ellipse\(s\.sign\.x,s\.sign\.y,182/);
assert.match(v916,/hero\.x-820/);
assert.match(read('assets/outside-natural-v902.js'),/globalAlpha=\.035/);
assert.match(read('assets/map-root-v820.js'),/perfScale<\.62\)\?8:16/);
/* functional: whole-chain cache, camera cull, live fence fade,
   solid-chain memo */
let rebuilds=0,solidCalls=0,bandAlpha=null;
const near={y:100,x:0,f:()=>{}};
const far={y:100,x:5000,f:()=>{}};
const ground={y:-1e9+7,x:9000,f:()=>{}};
const sandbox={
  console,Date,Math,Set,Map,JSON,
  scene:'outside',hero:{x:0,y:0},S:{zoom:1},outsidePlots:[],
  W:1600,H:900,T:0,
  x:{globalAlpha:1,_s:[],save(){this._s.push(this.globalAlpha)},
    restore(){this.globalAlpha=this._s.pop()}},
  drawRichPlotBand855:(d,p,q,front)=>{bandAlpha=sandbox.x.globalAlpha},
  solidAt:(px,py)=>{solidCalls++;return px>10},
};
sandbox.window={__depthExtra852:()=>{
  rebuilds++;return[near,far,ground,near]}};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(read('assets/outside-live-faults-v934.js'),sandbox);
const first=sandbox.window.__depthExtra852();
assert.equal(first.length,2); /* near + ground, far culled, dup gone */
first.push(far); /* mutating handed-out copy must not poison cache */
const second=sandbox.window.__depthExtra852();
assert.equal(second.length,2);
assert.equal(rebuilds,1); /* same hero cell: chain built once */
sandbox.hero.x=500; /* new cell rebuilds */
sandbox.window.__depthExtra852();
assert.equal(rebuilds,2);
assert.equal(sandbox.solidAt(20,0),true);
assert.equal(sandbox.solidAt(21,0),true); /* same 4px grid+bucket */
assert.equal(solidCalls,1);
sandbox.hero.x=0;sandbox.hero.y=100;
sandbox.drawRichPlotBand855(7,88,{x:0,y:0},true);
assert.equal(bandAlpha,.08); /* live fade, not baked opaque */
sandbox.hero.y=400;
sandbox.drawRichPlotBand855(7,88,{x:0,y:0},true);
assert.equal(bandAlpha,1); /* in front of fence: solid band */
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-live-faults-v934 ok');
