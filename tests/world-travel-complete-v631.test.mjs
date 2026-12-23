import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/world-identity-minimap-v639/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(idx,/v624 outside\/bossroom place label never crashes/);
assert.ok(!idx.includes("SETTLEMENTS[scene].name);}"),'outside hud crash remains');
assert.match(idx,/v625 invalid travel never strands hero/);
assert.match(idx,/grainfield\|rootwood\|ironhollow/);
assert.match(liv,/bossRooms:60,outsideDistricts:10/);assert.match(liv,/__worldComplete631/);
console.log('world-identity-minimap-v639 ok');
