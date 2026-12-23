import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const story=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
const prof=fs.readFileSync('assets/ach-prof-v221.js','utf8');
assert.match(idx,/etranom-build" content="2026-12-23-world-identity-v329"/);
assert.ok(!idx.includes('?v=328'),'stale cache query');
assert.ok(idx.includes('__worldIdentity329'));
for(const text of ['منطقه‌های خطر یا بیرون شهر','راه جنوبی به مزرعه‌ها','راه غربی به جنگل','راه شرقی به معدن'])
 assert.ok(idx.includes(text),'gate identity '+text);
assert.ok(!idx.includes('در مرحله بعدی از صفر ساخته می‌شود'));
assert.ok(!idx.includes('آبادی در مرحله بعدی کامل ساخته می‌شود'));
assert.ok(story.includes('فصل ۱: شهر خاکستر و جنگل سوخته'));
assert.ok(story.includes('راز فوّاره و جنگل را می‌جویم'));
assert.ok(prof.includes('شکارچی خاکستر')&&prof.includes('۱۰۰ پیروزی در هر جای اترانوم'));
assert.ok(!prof.includes("'شکارچی جنگل سوخته','۱۰۰ پیروزی'"));
assert.ok(prof.includes('ماهیگیر خاکستر')&&prof.includes('آب‌های اترانوم'));
console.log('world-identity-v329 ok: gates, story chapter 1, achievement and fisher match live world');
