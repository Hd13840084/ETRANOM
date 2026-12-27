import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('characters-ui-v1583.js?v=1583'));
assert(idx.includes('etranom-v1583'));
const mod=fs.readFileSync('assets/characters-ui-v1583.js','utf8');
assert(mod.includes('fullBody:true')&&mod.includes('circular-separate'));
const gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
assert(gd.includes('DAY_LENGTH_SEC := 1800.0'));
assert(gd.includes('sprites1583'));
assert(gd.includes('pool.z_index'));
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1583.json','utf8'));
assert(man.version==='v1583'&&man.count===man.files.length&&man.count>=400);
for(const u of ['assets/characters-v1583.webp','assets/monsters-v1583.webp','assets/characters-ui-v1583.js'])
 assert(man.files.some(f=>f.u===u),u);
console.log('characters-ui-v1583 PASS',man.count,man.totalBytes);
