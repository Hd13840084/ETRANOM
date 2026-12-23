import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-2[34]-[^']+-v\d+'/.test(idx));
const src=fs.readFileSync('assets/ach-prof-v221.js','utf8');
assert(src.includes('last+gain*360000'));
assert(!src.includes('S.profVigorAt=now;return S.prof}'));
// simulate: vigor 0, panel opened every 5 minutes must still regen
let vigor=0,at=0;
const step=now=>{const gain=Math.floor(Math.max(0,now-at)/360000);
 vigor=Math.min(100,vigor+gain);at=vigor>=100?now:at+gain*360000};
step(300000);assert.equal(vigor,0);assert.equal(at,0);
step(600000);assert.equal(vigor,1);assert.equal(at,360000);
step(900000);assert.equal(vigor,2);
console.log('prof-vigor-v370 ok');
