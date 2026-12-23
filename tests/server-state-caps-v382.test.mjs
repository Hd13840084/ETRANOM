import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v382'/.test(idx));
for(const x of ['v382 server-state caps: market reply','restoreExtraState({loot:st.loot})','v382 server-state caps: echo reply','cap(st.echoRating,10000)'])assert(idx.includes(x),x);
assert(!idx.includes('S.coins=st.coins'),'no raw server coins');
assert(!idx.includes('S.loot=st.loot'),'no raw server loot');
console.log('server-state-caps-v382 ok');
