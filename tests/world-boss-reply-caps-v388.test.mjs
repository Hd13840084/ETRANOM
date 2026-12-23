import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v388'/.test(idx));
const wb=fs.readFileSync('assets/world-boss-v212.js','utf8');
for(const x of ['v388 world-boss reply caps','wbCap(r.coins,999999999)','wbCap(r.soul,999999)',
'wbCap(r.xp,1000000)','Math.min(3,wbCap(r.phase,3)||1)','slice(0,20)'])assert(wb.includes(x),x);
assert(!wb.includes('S.coins+=r.coins'),'claim reward capped before adding');
const gh=fs.readFileSync('assets/guild-halls-v209.js','utf8');
assert(gh.includes('v388 defense reply caps')&&gh.includes('cap(r.lost,55)'));
console.log('world-boss-reply-caps-v388 ok');
