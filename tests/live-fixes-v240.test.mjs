import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/live-fixes-v240.js','utf8');
const v239=fs.readFileSync('assets/painted-buildings-monsters-v239.js','utf8');
const v232=fs.readFileSync('assets/buildings-multipart-v232.js','utf8');
assert(idx.includes("BUILD='2026-12-23-live-fixes-v240'"));
assert(idx.includes('live-fixes-v240.js?v=240'));
assert(js.includes('py>b.y-150&&py<b.y+56')); /* roof/body solid */
assert(js.includes('bench:52,log:56')); /* bench/log footprint */
assert(js.includes('segDist(px,py')); /* wall edge */
assert(js.includes('[820,1300]')); /* visible monster pack */
assert(!v239.includes('GroundPatch')); /* v269 grey patches deleted */
assert(v239.includes('roof fades, body stays opaque'));
assert(!v232.includes('stone foundation sunk')); /* grey band removed */
assert(!v232.includes('b.icon||')); /* simple sign removed */
console.log('live-fixes-v240 ok');
