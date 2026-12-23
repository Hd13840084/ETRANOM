import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),mis=fs.readFileSync('assets/ash-missions-v216.js','utf8'),home=fs.readFileSync('assets/ash-home-v210.js','utf8');
assert(/v361|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(mis.includes("['named','گرفتن غنیمت نام‌دار هیولا',1,'🎁']")&&mis.includes("['trophy'"));
assert(idx.includes("missionEvent('named')"));
assert(home.includes("missionEvent('trophy')"));
console.log('named-missions-v361 ok');
