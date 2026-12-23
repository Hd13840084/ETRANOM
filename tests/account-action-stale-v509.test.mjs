import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
for(const x of ['account-action-stale-v509','v502 server-action replies belong to the account','v502 stale trade state dropped','v502 stale echo state dropped'])assert(idx.includes(x),x);
assert(!idx.includes('?v=501'),'stale script cache');
const checks={
'assets/guild-halls-v209.js':['v503 stale guild-hall state dropped','v503 stale guild-hall action dropped'],
'assets/ash-home-v210.js':['v503 stale ash-home state dropped','v490/v503 ash-home action identity'],
'assets/world-boss-v212.js':['v504 stale world-boss reply dropped'],
'assets/mail-mount-story-v222.js':['stale mail rows dropped','v505 stale mail-send state dropped','v505 stale mail-claim state dropped'],
'assets/outside-city-v217.js':['v506 stale outside reply dropped'],
'assets/house-integrity-v255.js':['v507 stale house reply dropped','v507 stale delivery dropped','v507 stale stage dropped'],
'assets/house-coin-cost-v256.js':['v507 stale plan dropped'],
'assets/market-house-proof-v292.js':['v508 stale plot repair dropped','v508 stale claim dropped','v508 stale market action never starts'],
'assets/market-house-race-v293.js':['v508 stale empty-plot repair dropped'],
'assets/admin-v224.js':['v509 stale admin cache dropped','accountCurrent502(p.uid)']};
for(const [p,xs] of Object.entries(checks)){const t=read(p);for(const x of xs)assert(t.includes(x),p+' '+x)}
console.log('account-action-stale-v509 ok');
