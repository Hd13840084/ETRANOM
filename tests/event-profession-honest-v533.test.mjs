import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
assert(idx.includes('2026-12-24-event-profession-honest-v533'));
assert(idx.includes('assets/event-profession-honest-v533.js?v=533'));
assert(!idx.includes('?v='+'525'),'stale script cache');
const ach=read('assets/ach-prof-v221.js');
for(const x of [
 'v526 event amount reaches ledger and counters',
 'return _achPrevEvent(key,amount)',
 'v527 honest profession level rewards',
 'v528 honest fishing restore',
 'v528 honest scribe xp',
 'v532 forged profession entry cannot break achievements'
])assert(ach.includes(x),x);
const craft=read('assets/difficulty-craft-v218.js');
assert(craft.includes('v404/v529 difficulty guard and feedback'));
assert(craft.includes('v530 craft toast only actual bonuses'));
assert(read('assets/event-profession-honest-v533.js').includes('richCityDesignApplied:false'));
console.log('event-profession-honest-v533 ok');
