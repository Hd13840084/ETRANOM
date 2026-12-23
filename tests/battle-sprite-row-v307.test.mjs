import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.ok(idx.includes("row=d.zi===5&&d.region<=3?[0,1,2,3,5,6,7,8,4,9][d.slot]:d.slot"));
assert.ok(idx.includes("row/(rows-1)*100"));
assert.ok(!idx.includes("d.slot/(rows-1)*100"));
console.log('live-faults-v309 ok: battle sprite matches world monster row');
