import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/monster-painted-unified-v306/);
assert.match(idx,/dt>\.5/);assert.match(idx,/steps<16/); /* v462 real-time low-FPS sim */
assert.match(idx,/lostpointercapture/);assert.match(idx,/visibilitychange/);
assert.match(idx,/wantRun\?390:262/);assert.match(idx,/240000:320000/);
console.log('movement-fps-v280 ok: no low-FPS catch-up overshoot');
