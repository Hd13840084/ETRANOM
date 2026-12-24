import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v937\.js\?v=938/);
assert.match(idx,/outside-live-faults-v936\.js\?v=936/);
for(const [f,v] of [['outside-natural-v902',950],
  ['outside-natural-v903',949],['outside-fps-collision-house-v905',943],
  ['outside-quarter-avenues-v915',945],
  ['outside-quarter-streets-v916',945],['outside-live-faults-v934',942]])
  assert.match(idx,new RegExp(f.replace(/-/g,'\\-')+'\\.js\\?v='+v),f);
assert.match(idx,/env-props-v235\.js\?v=945/);
/* clarity: sharp start, budget/floor/cap raised, no .24 blur */
assert.match(idx,/perfScale=\(innerWidth\*innerHeight>1200000\?\.58:\.82\)/);
assert.match(idx,/budget=W\*H>1200000\?1150000:2400000/);
assert.match(idx,/_floor=W\*H>1200000\?\.34:\.55/);
assert.match(idx,/_cap871=W\*H>1200000\?\.9:1/);
assert.ok(!idx.includes('>1200000?.24:.45'),'blur start deleted');
/* NPC bodies: opts accepted in tilt slot */
assert.match(idx,/typeof tilt==='object'&&!opts/);
/* joystick knob physical */
assert.match(idx,/knob\.style\.left='calc\(50% \+ '/);
assert.match(idx,/joyVector303\(\(e\.clientX-cx\)\/rad,\(e\.clientY-cy\)\/rad\)/);
/* ground chunk camera crop + LRU 12 */
const nat=read('assets/outside-natural-v902.js');
assert.match(nat,/chunks902\.size>12/);
assert.match(nat,/viewBox\.x0/);
assert.match(nat,/x\.drawImage\(chunk902\(cx,cy\),\(ix0-cx\)\*1\.5,\(iy0-cy\)\*1\.5/);
/* cached canvas blits all camera-cropped */
const v905=read('assets/outside-fps-collision-house-v905.js');
assert.equal((v905.match(/blitVisible905\(c,(q\.|spot|cx|bx)/g)||[]).length,4,
  'plot/landmark/water/construction cropped');
assert.ok(!/x\.drawImage\(c,(q\.x-280|spot\[0\]-950|cx-96|q\.x-350)/.test(v905),
  'no whole cached blit remains');
/* avenue/street viewBox clip + plaza skip */
for(const f of ['assets/outside-quarter-avenues-v915.js',
  'assets/outside-quarter-streets-v916.js']){
  const s=read(f);
  assert.match(s,/viewBox\?viewBox\.x0:hero\.x-820/,f);
  assert.match(s,/viewBox\?viewBox\.x1:hero\.x\+820/,f);
}
assert.match(read('assets/outside-quarter-avenues-v915.js'),
  /off-camera plaza never fills/);
assert.match(read('assets/outside-quarter-streets-v916.js'),
  /off-camera junction never fills/);
/* continuous fence from real post/rail crops */
const v903=read('assets/outside-natural-v903.js');
assert.match(v903,/fenceRun903\(q\.x-132,q\.y-158,q\.x\+132,q\.y-158\)/);
assert.match(v903,/fenceRail903/);
assert.ok(!v903.includes('fenceCell903'),'diagonal tile fence deleted');
/* hero behind fence readable */
assert.match(read('assets/outside-live-faults-v934.js'),
  /behindFront\?\.08:\.22/);
assert.match(read('assets/env-props-v235.js'),/globalAlpha=\.12/);
/* functional: water entity after ground strips, before bodies;
   local minimap wrapper only outside */
const strip={y:-1e9+11,x:0,f:()=>{}};
const body={y:100,x:0,f:()=>{}};
let waterDrawn=0;
const sandbox={console,Math,scene:'outside',
  hero:{x:5000,y:5000,face:'e'},
  viewBox:{x0:4000,y0:4500,x1:6000,y1:5500},
  drawWater:()=>{waterDrawn++},
  drawMini:()=>'prev',
  DISTRICTS:[['a']],districtRect:()=>({x:0,y:0,w:4096,h:10000}),
  OUT_W:20480,OUT_H:20000};
sandbox.window={__depthExtra852:()=>[strip,body]};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(read('assets/outside-live-faults-v937.js'),sandbox);
const out=sandbox.window.__depthExtra852();
const sorted=[...out].sort((a,b)=>a.y-b.y);
assert.equal(sorted[0],strip,'ground strip first');
assert.equal(sorted[2],body,'living body last');
sorted[1].f();
assert.equal(waterDrawn,1,'water redrawn over strips');
assert.equal(sandbox.window.__outsideLiveFaults937
  .waterOverGroundStrips,true);
assert.equal(sandbox.window.__outsideLiveFaults937
  .localUniformMinimap,true);
assert.equal(sandbox.window.__outsideLiveFaults937.extraButton,false);
assert.equal(sandbox.window.__outsideLiveFaults937.newSql,false);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-live-faults-v937 ok');
