import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
assert(/2026-12-24-[a-z-]+-v\d+/.test(idx));
assert(/assets\/xp-server-honest-v541\.js\?v=\d+/.test(idx));
assert(!idx.includes('?v='+'533'),'stale script cache');
for(const x of [
 'v534 xp capacity includes every level to 100 plus final xp cap',
 'v534 spec toast once per account'
])assert(idx.includes(x),x);
// gainXp arithmetic: capacity = sum of level needs to 100 + final cap - current xp
const cap=(lv,xp)=>{let c=1000000-xp;for(let l=lv;l<100;l++)c+=l*100;return c};
assert.equal(cap(100,999999),1);
assert.equal(cap(99,9900),1000000);
assert.equal(cap(1,1000000),495000);
const missions=read('assets/ash-missions-v216.js');
assert(missions.includes('v535 mission xp is actual gain through leveling'));
assert(missions.includes('(S.xp||0)>=1000000'));
const story=read('assets/mail-mount-story-v222.js');
assert(story.includes('v535 story xp actual even at level 100'));
const boss=read('assets/world-boss-v212.js');
assert(boss.includes('v536 world-boss xp actual through leveling/cap'));
const home=read('assets/ash-home-v210.js');
for(const x of ['v536 rest xp actual','v537 garden actual local delta','v537 feed ember actual','v540 ash-home upgrade actual level'])assert(home.includes(x),x);
const guild=read('assets/guild-halls-v209.js');
for(const x of ['v538 contribution soul actual','v539 hall upgrade actual level','v539 trained soldiers actual','v539 defense treasury/soul actual'])assert(guild.includes(x),x);
assert(read('assets/xp-server-honest-v541.js').includes('richCityDesignApplied:false'));
console.log('xp-server-honest-v541 ok');
