import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const deep=fs.readFileSync('assets/deep-content-v220.js','utf8');
const story=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
const js=fs.readFileSync('assets/dungeon-identity-v305.js','utf8');
assert.match(idx,/2026-12-23-battle-sprite-row-v307/);
assert.match(idx,/assets\/dungeon-identity-v305\.js\?v=307/);
for(const name of ['معبد صدای گمشده','قلعه آهن سرد','کشتی چشم طوفان','کوره آینه سوخته',
 'قلب تاریکی نورانی','قلب ساعت شهر','قلب مذاب زمین','قلب یخ ابدی','قلب شکاف آسمان'])
 assert.ok(deep.includes(name),'missing dungeon '+name);
for(const old of ['قلب مه','مقبره شن','ژرفای کریستال','رگ گدازه','آرامگاه بی‌نام','کشتی طوفان','قلعه ابر شکسته'])
 assert.ok(!deep.includes(old),'old dungeon remains '+old);
assert.ok(deep.includes("REGIONS[r-1].name"),'dungeon panel must name its region');
assert.ok(story.includes('فصل ۱۰: شکاف آسمان و تاج خاکستر'));
assert.ok(js.includes('richCityDesignApplied:false'));
console.log('dungeon-identity-v305 ok: dungeons aligned to regions');
