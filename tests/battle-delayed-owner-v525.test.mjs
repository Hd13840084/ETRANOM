import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
for(const x of [
 'assets/battle-delayed-owner-v525.js',
 'v534 spec toast once per account, owner-bound, still unchosen',
 'v518/v525 one owner-bound companion level toast with snapshot',
 'v520 honest owl heal/mana',
 'v520 companion shield capped at twice power',
 'v522 equal speed is not faster',
 'v522 honest bread heal',
 'v523 battle names escaped'
])assert(idx.includes(x),x);
assert(!idx.includes('?v=517'),'stale script cache');
const tower=read('assets/job-tower-v219.js');
for(const x of [
 'v518 tower state advances immediately; delayed panel never hijacks battle/panel/account',
 'v518 no delayed tower state mutation',
 'v519 delayed reward toast owner-bound'
])assert(tower.includes(x),x);
assert(!tower.includes('setTimeout(towerWin'),'tower state must not wait');
assert(read('assets/deep-content-v220.js').includes('v519 delayed deep toast owner-bound'));
assert(read('assets/ash-wear-v211.js').includes('v518/v519 wear warning once on crossing, owner-bound'));
assert(read('assets/mail-mount-story-v222.js').includes('v521 mount keeps up at low FPS'));
assert(read('assets/battle-delayed-owner-v525.js').includes('richCityDesignApplied:false'));
console.log('battle-delayed-owner-v525 ok');
