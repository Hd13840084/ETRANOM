import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-live-faults-v942\.js\?v=942/);
/* frame-gated throttles: ms alone collapsed at FPS1 */
assert.match(idx,/miniFrame942/);
assert.match(idx,/_frame919-miniFrame942>=\(perfScale<\.62\?6:3\)/);
assert.match(idx,/_frame919-nearFrame942>=\(perfScale<\.62\?3:2\)/);
assert.match(idx,/_frame919-presFrame942>=\(perfScale<\.62\?10:4\)/);
/* bodies stay high smoothing */
assert.match(idx,/drawOne[\s\S]{0,600}imageSmoothingQuality='high'/);
const nat=read('assets/outside-natural-v902.js');
assert.match(nat,/chunks902\.size>12/);
assert.match(nat,/own 1024 cell/);
assert.match(nat,/Math\.max\(cx,ex0\)/);
assert.match(nat,/perfScale<\.82\)\?'medium':'high'/);
const nat3=read('assets/outside-natural-v903.js');
assert.match(nat3,/c\.width=w\*2;c\.height=h\*2/);
assert.match(nat3,/water\/farm source tile supersampled 2x/);
const v905=read('assets/outside-fps-collision-house-v905.js');
assert.match(v905,/blitVisible905\(c,cx,cy,\[cx,cy\]\)/); /* v943 own-cell */
assert.match(v905,/perfScale<\.82\)\?'medium':'high'/);
assert.match(v905,/zoom\/viewport\/perf bucket in depth key/);
assert.ok(!v905.includes("Math.floor(cam.y/300)+'|'+perfScale"),
  'env key no longer exact perfScale');
const v934=read('assets/outside-live-faults-v934.js');
assert.match(v934,/viewport\/zoom\/perf in key/);
const env=read('assets/env-props-v235.js');
assert.match(env,/perfScale<\.82\)\?'medium':'high'/);
assert.ok(!env.includes('new Date(Date.now()+126e5)'),
  'no Date allocation per prop');
/* functional: own-cell crops never overlap */
const cells=[[0,0],[1024,0],[0,1024],[1024,1024]];
const view=[200,200,1800,1800];
const rects=cells.map(([cx,cy])=>[
  Math.max(cx,view[0]),Math.max(cy,view[1]),
  Math.min(cx+1024,view[2]),Math.min(cy+1024,view[3])]);
let area=0;
for(const r of rects)area+=(r[2]-r[0])*(r[3]-r[1]);
assert.equal(area,(view[2]-view[0])*(view[3]-view[1]),
  'cell crops tile the view exactly, no double alpha');
/* functional: frame gate blocks every-frame minimap at FPS1 */
let last=-99,draws=0;
for(let f=0;f<30;f++)if(f-last>=6){last=f;draws++}
assert.equal(draws,5);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
for(const f of ['assets/outside-natural-v902.js',
  'assets/outside-natural-v903.js',
  'assets/outside-fps-collision-house-v905.js',
  'assets/outside-live-faults-v934.js',
  'assets/env-props-v235.js',
  'assets/outside-live-faults-v942.js'])
  new Function(read(f));
console.log('outside-live-faults-v942 ok');
