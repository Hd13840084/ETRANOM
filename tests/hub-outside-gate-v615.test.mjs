import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert.equal(idx.match(/etranom-build" content="([^"]+)"/)[1],idx.match(/const BUILD='([^']+)'/)[1]);
assert.match(idx,/screenshot-hud-loading-v623/);assert.ok(!idx.includes('?v=615'));
for(const m of [/v612 outside return-gate/,/v613 hub zone-gate/,/v614 settlement gate/])assert.match(env,m);
console.log('screenshot-hud-loading-v623 ok');
