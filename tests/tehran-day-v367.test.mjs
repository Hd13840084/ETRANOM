import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes("BUILD='2026-12-23-tehran-day-v367'"));
const fn=idx.split('\n').find(l=>l.startsWith('function tehranDay'));
const tehranDay=eval('('+fn.replace('function tehranDay','function')+')');
const utcMidnight=Date.UTC(2026,11,23);
assert.equal(tehranDay(utcMidnight-126e5-1),tehranDay(utcMidnight)-1);
assert.equal(tehranDay(utcMidnight-126e5),tehranDay(utcMidnight));
for(const f of ['assets/ash-missions-v216.js','assets/deep-content-v220.js','assets/guild-halls-v209.js']){
 const s=fs.readFileSync(f,'utf8');assert(s.includes('tehranDay'),f);assert(!s.includes('Math.floor(Date.now()/864e5)'),f)}
assert(!idx.includes('Math.floor(Date.now()/864e5)%classes.length'));
const sql=fs.readFileSync('database/etranom-tehran-day-v367.sql','utf8');
for(const f of ['etranom_ash_home_garden_v210','etranom_ash_home_rest_v210','etranom_guild_hall_defense_v209'])assert(sql.includes(f));
assert.equal((sql.match(/Asia\/Tehran/g)||[]).length,4);
console.log('tehran-day-v367 ok');
