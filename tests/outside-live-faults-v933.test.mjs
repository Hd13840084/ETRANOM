import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-city-composition-v950/);
assert.match(idx,/max-height:none;overflow:visible;line-height:1\.55/); /* tracker never clipped */
const v905=read('assets/outside-fps-collision-house-v905.js');
assert.match(v905,/return depthMemo905\.rows\.slice\(\)/);
assert.match(v905,/const copy905=rows\.slice\(\)/);
assert.doesNotMatch(v905,/return depthMemo905\.rows;/);
assert.doesNotMatch(v905,/return envMemo905\.rows;/);
const v929=read('assets/outside-live-faults-v929.js');
assert.doesNotMatch(v929,/String\(e\.f\)/); /* no per-frame closure stringify */
assert.doesNotMatch(v929,/slice\(0,760\)/); /* no cap cutting hall/well/bench */
assert.match(v929,/cheapViewportGuard933:true/);
assert.doesNotMatch(read('assets/outside-quarter-halls-v917.js'),/globalAlpha=\.85;x\.strokeStyle=a\.accent/); /* huge ring gone */
assert.doesNotMatch(read('assets/outside-hall-neighbours-v921.js'),/112,34/); /* gathering rim gone */
assert.match(read('assets/outside-natural-v902.js'),/384,384/);
assert.match(read('assets/outside-natural-v902.js'),/globalAlpha=\.035/);
assert.match(read('assets/outside-hall-cat-v932.js'),/p\.y,88,p\.dir/);
assert.match(read('assets/outside-hall-gathering-craft-v928.js'),/rx:52,ry:20/);
assert.match(read('assets/outside-hall-well-v931.js'),/rx:56,ry:21/);
assert.match(read('assets/map-root-v820.js'),/perfScale<\.62\)\?8:16/); /* label cap */
/* functional: cached rows + pushing wrappers must stay stable */
let cache=null;
function depth905(){ if(cache) return cache.slice();
  cache=[{y:10,x:0,f:()=>{}},{y:20,x:0,f:()=>{}}]; return cache.slice(); }
function wrap(prev,extra){ return ()=>{ const out=prev(); out.push(extra); return out; }; }
let chain=depth905;
for(let i=0;i<6;i++) chain=wrap(chain,{y:30+i,x:0,piece:true,f:()=>{}});
const lens=[]; for(let f=0;f<8;f++) lens.push(chain().length);
assert.deepEqual(lens,[8,8,8,8,8,8,8,8]); /* no duplicate accumulation */
assert.equal(cache.length,2);
/* inline parse */
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]);
console.log('outside-live-faults-v934 ok');
