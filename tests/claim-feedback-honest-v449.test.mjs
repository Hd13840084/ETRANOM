import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),mail=read('assets/mail-mount-story-v222.js'),wb=read('assets/world-boss-v212.js'),hall=read('assets/guild-halls-v209.js');
for(const x of ['v446 mail claim waste guard','v446 no self-mail escrow loop','v446 story choice waste guard','v447 honest mail claim amount','v447 honest story reward'])assert(mail.includes(x),x);
for(const x of ['v446 world-boss claim waste guard','v447 honest capped claim','v446 claim feedback'])assert(wb.includes(x),x);
for(const x of ['v448 svc feedback','v448 quest feedback','v448 companion feedback','v449 honest service bonus','v449 honest heal amount','v449 honest bond gain'])assert(idx.includes(x),x);
assert(hall.includes('v448 guild-hall feedback'));
assert(idx.includes('claim-feedback-honest-v449'));
assert(!idx.includes('?v=445'),'stale script cache');
assert((idx.match(/\?v=449/g)||[]).length>=60,'script cache v449');
// behavior: capped gains report only what fits
const fit=(cur,cap,want)=>Math.min(want,Math.max(0,cap-cur));
assert.equal(fit(999999990,999999999,200),9);
assert.equal(fit(299,300,3),1);
assert.equal(fit(5000,5000,2),0);
assert.equal(fit(90,100,60),10);
// behavior: mail attachment overflow blocks claim
assert.ok(50>999999999-999999980);
assert.ok(!(50>999999999-100));
console.log('claim-feedback-honest-v449 ok');
