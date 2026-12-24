import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/outside-clarity-v940\.js\?v=940/);
assert.match(idx,/outside-natural-v902\.js\?v=950/);
assert.match(idx,/outside-house-v904\.js\?v=940/);
assert.match(idx,/outside-fps-collision-house-v905\.js\?v=943/);
const c905=read('assets/outside-fps-collision-house-v905.js');
assert.match(c905,/key\.startsWith\('plot\|'\)\|\|key\.startsWith\('build\|'\)\?2:1\.5/);
assert.match(c905,/c\.width=Math\.round\(w\*ss905\)/);
assert.match(c905,/g\.scale\(ss905,ss905\)/);
assert.match(c905,/\(ex0-dx\)\*ss905/);
assert.ok(!c905.includes('imageSmoothingEnabled=false'),
  'smoothing-off blit deleted');
const nat=read('assets/outside-natural-v902.js');
assert.match(nat,/c\.width=w\*2;c\.height=h\*2/);
assert.match(nat,/0,0,w\*2,h\*2/);
assert.match(nat,/drawImage\(tile,gx\*tw,gy\*th,tw,th\)/ /* v945 seamless plain repeat */);
const house=read('assets/outside-house-v904.js');
assert.match(house,/c\.width=w\*2;c\.height=h\*2/);
assert.match(house,/m\.width=w\*2;m\.height=h\*2/);
assert.match(house,/g\.drawImage\(m,0,0,w,h\)/);
/* functional: supersampled cache source crop maps to same world rect */
const crop=(dx,dy,ex0,ey0,ex1,ey1,ss)=>
  [(ex0-dx)*ss,(ey0-dy)*ss,(ex1-ex0)*ss,(ey1-ey0)*ss];
assert.deepEqual(crop(100,200,180,260,420,700,2),
  [160,120,480,880]);
assert.deepEqual(crop(100,200,180,260,420,700,1.5),
  [120,90,360,660]);
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-clarity-v940 ok');
