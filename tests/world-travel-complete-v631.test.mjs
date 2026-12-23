import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(idx,/_validScene624/);
assert.ok(!idx.includes("SETTLEMENTS[scene].name);}"),'outside hud crash remains');
assert.match(idx,/v625 invalid travel never strands hero/);
assert.match(idx,/grainfield\|rootwood\|ironhollow/);
assert.match(liv,/bossRooms:60,outsideDistricts:10/);assert.match(liv,/__worldComplete631/);
console.log('guest-errands-v7\d\d ok');
