import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const audio=fs.readFileSync('assets/audio-v225.js','utf8');
assert.match(idx,/etranom-build" content="2026-12-23-[a-z0-9-]+-v3\d\d"/);
assert.ok(!idx.includes('?v=326')&&!idx.includes('?v=327'),'stale cache query');
assert.ok(audio.includes('AUDIO_REGION_SCENES=['));
assert.equal((audio.match(/\{base:\d+,notes:\[/g)||[]).length,10,'10 region scenes');
for(const key of ['grainfield','rootwood','ironhollow','boss'])
 assert.ok(audio.includes(key+':{name:'),'scene '+key);
assert.ok(audio.includes("AUDIO_SCENES['r'+(i+1)]"));
assert.ok(audio.includes('name:REGIONS[i].name'));
assert.ok(audio.includes("return i?'r'+i.r:'region'"));
assert.ok(audio.includes('__regionAudio327'));
assert.ok(audio.includes('هر ۱۰ منطقه خطر'));
console.log('region-audio-identity-v327 ok: 10 regions + 3 settlements + boss own music');
