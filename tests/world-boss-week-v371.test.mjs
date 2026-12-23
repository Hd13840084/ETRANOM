import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),wb=fs.readFileSync('assets/world-boss-v212.js','utf8'),sql=fs.readFileSync('database/etranom-world-boss-week-v371.sql','utf8');
assert(/BUILD='2026-12-23-[^']+-v37\d'/.test(idx));assert(idx.includes('__worldBossWeek371'));
assert(wb.includes('Math.floor(tehranDay()/7)'));assert(!wb.includes('Date.now()/(7*864e5)'));
assert(wb.includes('نیمه‌شب پنجشنبه به وقت تهران'));assert(wb.includes('wbClaimPrev'));assert(wb.includes('prev_claimable'));
assert(sql.includes('etranom_wb_current_week_v371'));assert(sql.includes('12600'));
assert(sql.includes("raise exception 'invalid titan week'"));
assert(sql.includes('target < cur - 1'));assert(sql.includes('prev_claimable'));
assert(sql.includes('300 + 25 * least(100'));assert(sql.includes('player_profiles'));
assert(sql.includes('for update'));assert(!sql.includes('least(5000'));
assert(!sql.includes('left(coalesce(p_name'));
const tehranDay=now=>Math.floor((now+126e5)/864e5),wbWeek=now=>Math.floor(tehranDay(now)/7);
// Wed 2026-12-23 23:00 Tehran and Thu 00:30 Tehran are different titan weeks
assert.equal(wbWeek(Date.UTC(2026,11,23,19,30)),2972);
assert.equal(wbWeek(Date.UTC(2026,11,23,21,0)),2973);
console.log('world-boss-week-v371 ok');
