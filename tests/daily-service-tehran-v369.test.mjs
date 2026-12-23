import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v3\d\d'/.test(idx));
assert(!idx.includes('const today=new Date().toDateString()'));
assert(idx.includes("const today='t'+tehranDay()"));
assert(idx.includes('doneToday(S.done.guild)')&&idx.includes('doneToday(S.done.guard)'));
// Tehran midnight boundary: 2026-12-23T20:29Z = 23:59 Tehran, 20:31Z = 00:01 next day
const fn=idx.split('\n').find(l=>l.startsWith('function tehranDay'));
const tehranDay=eval('('+fn.replace('function tehranDay','function')+')');
assert.equal(tehranDay(Date.parse('2026-12-23T20:31:00Z')),tehranDay(Date.parse('2026-12-23T20:29:00Z'))+1);
// legacy stored calendar date migrates to same Tehran day
const legacy='Wed Dec 23 2026';
assert.equal(tehranDay(Date.parse(legacy+' 12:00 UTC')),tehranDay(Date.parse('2026-12-23T12:00:00Z')));
console.log('daily-service-tehran-v369 ok');
