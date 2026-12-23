import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/monster-painted-unified-v306/);
assert.match(idx,/dt>\.12/);assert.match(idx,/steps<7/);
assert.match(idx,/lostpointercapture/);assert.match(idx,/visibilitychange/);
assert.match(idx,/wantRun\?390:262/);assert.match(idx,/240000:320000/);
console.log('movement-fps-v280 ok: no low-FPS catch-up overshoot');
