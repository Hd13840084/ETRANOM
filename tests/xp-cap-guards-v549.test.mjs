import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
assert(idx.includes('2026-12-24-xp-cap-guards-v549'));
assert(idx.includes('assets/xp-cap-guards-v549.js?v=549'));
assert(!idx.includes('?v='+'541'),'stale script cache');
for(const x of [
 'v542 daily guard uses xp cap',
 'v543 mill xp actual',
 'v543 hunt xp/skin actual',
 'v544 quest turn-in waste guard uses xp cap',
 'v547 fountain skin actual and reported'
])assert(idx.includes(x),x);
assert(read('assets/ach-prof-v221.js').includes('v545 scribe guard uses xp cap'));
const deep=read('assets/deep-content-v220.js');
assert(deep.includes('v546 hidden reward waste guard uses xp cap'));
assert(deep.includes('v546 key toast only when a key actually fits'));
const tower=read('assets/job-tower-v219.js');
for(const x of ['v548 mirror actual atk/def','v548 stone toast only when it fits','v549 break-stone atk actual','v549 fuse atk actual'])assert(tower.includes(x),x);
assert(read('assets/xp-cap-guards-v549.js').includes('richCityDesignApplied:false'));
console.log('xp-cap-guards-v549 ok');
