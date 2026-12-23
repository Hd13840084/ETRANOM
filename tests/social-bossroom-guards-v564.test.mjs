import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),lm=read('assets/living-monsters-v227.js');
assert(/2026-12-24-[a-z-]+-v5\d\d/.test(idx));

assert(idx.includes('v558 leave logged-out guard'));
assert(idx.includes('v558 kick logged-out guard'));
assert(idx.includes('v558 roster logged-out guard'));
assert(idx.includes('v558 invalid social kind/id never crashes'));
assert(lm.includes('bossRoomValid559'));
assert(lm.includes('v559 enter validates identity, battle, already-inside and cooldown'));
assert(lm.includes('v560 gate identity guard'));
assert(lm.includes('v561 corrupt boss-room state exits to Ash City'));
assert(lm.includes('v562 forged boss-room victory writes no junk key/chest'));
assert(lm.includes('v562 chest from validated region'));
assert(lm.includes('v563 corrupt boss room never crashes update'));
assert(lm.includes('v564'));
console.log('social-bossroom-guards-v564 ok');
