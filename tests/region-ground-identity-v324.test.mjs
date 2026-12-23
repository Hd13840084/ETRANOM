import assert from 'node:assert/strict';
import fs from 'node:fs';
const rg=fs.readFileSync('assets/region-ground-v251.js','utf8');
const html=fs.readFileSync('index.html','utf8');
const names=['جنگل سوخته','باتلاق پژواک','کوهستان آهن سرد','ساحل طوفان نمک',
 'بیابان شیشه‌ای','جنگل قارچ نورانی','شهر ویران ساعت‌ها','آتشفشان قلب زمین',
 'تالار یخ ابدی','شکاف آسمان و تاج خاکستر'];
for(const n of names)assert.ok(rg.includes("name:'"+n+"'"),'missing ground theme '+n);
for(const old of ['frozen mountain','desert canyon','crystal caves','dead forest','sky islands','obsidian capital'])
 assert.ok(!rg.includes(old),'old ground identity remains: '+old);
assert.match(rg,/g\.fillStyle=th\.ground/,'ground base colour must come from the aligned theme');
assert.match(rg,/__regionGround324/,'region ground report missing');
const buildN=+(html.match(/etranom-build" content="[^"]*-v(\d+)"/)||[])[1];
assert.ok(buildN>=324,'BUILD must be at least v324');
assert.ok(!html.includes('?v=323'),'stale script cache query remains');
console.log('region-ground-identity-v324 ok');
