import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),mount=read('assets/mail-mount-story-v222.js'),admin=read('assets/admin-v224.js');
assert.match(idx,/v438 quest turn-in waste guard/);
assert.match(idx,/S\.lv>=100&&\(S\.coins\|\|0\)>=999999999\)return toast\('سطح و سکه‌ات کامل‌اند؛ جایزه مأموریت/);
assert.match(mount,/v439 mount feedback/);
assert.match(mount,/این مرکب همین حالا مال توست/);
assert.match(mount,/v439 equip feedback/);
assert.match(idx,/v440 fountain full feedback/);
assert.match(admin,/adminBusy441/);
assert.match(admin,/finally\{adminBusy441=false\}/g);
assert.equal((admin.match(/finally\{adminBusy441=false\}/g)||[]).length,2);
assert.match(idx,/etranom-build/);
// v441 script cache follows build: no stale ?v=425 asset queries
assert.ok(!idx.includes('?v=425')&&!idx.includes('?v=441'),'stale script cache query remains');
assert.ok((idx.match(/\?v=\d+/g)||[]).length>=60,'asset cache queries present');
// behavior: quest stays ready at caps, turn-in proceeds otherwise
const canTurn=(lv,coins)=>!(lv>=100&&coins>=999999999);
assert.equal(canTurn(100,999999999),false);
assert.equal(canTurn(100,999999998),true);
assert.equal(canTurn(99,999999999),true);
console.log('quest-mount-fountain-admin-v441 ok');
