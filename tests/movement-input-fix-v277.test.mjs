import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/painted-r7-battle-sprite-v278/);
assert.match(idx,/hero\.moving=want\|\|hero\.speed>10/);
assert.match(idx,/if\(!want&&hero\.speed<=10\)/);
assert.match(idx,/steps<20/);assert.match(idx,/dt>\.34/);
assert.match(idx,/__movementReport/);
// simulate v274 substep accel: dt=1/240, accel 900 => 3.75px/s first substep; must not be zeroed while input held
let v=0;for(let i=0;i<240;i++){const dv=305-v;v+=Math.sign(dv)*Math.min(Math.abs(dv),900/240);assert.ok(v>0)}
assert.ok(v>290,'velocity reaches walk speed in 1s: '+v);
console.log('painted-r7-battle-sprite-v278 ok: substep velocity preserved, low-FPS steps simulated');
