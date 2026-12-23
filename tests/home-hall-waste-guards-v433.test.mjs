import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),prof=read('assets/ach-prof-v221.js'),mis=read('assets/ash-missions-v216.js'),home=read('assets/ash-home-v210.js'),hall=read('assets/guild-halls-v209.js');
// v430 profession: vigor not spent when profession maxed and output capped/full
assert.match(prof,/v430 profession waste guard/);
assert.match(prof,/pr\.lv>=ACH_CAPS374\.profLv/);
assert.match(prof,/herb:\(S\.pot\|\|0\)>=9999/);
assert.match(prof,/fish:S\.hp>=maxHp\(\)&&S\.mp>=maxMp\(\)/);
assert.match(prof,/smith:\(S\.atkBonus\|\|0\)>=5000/);
// v431 one-time claims not consumed at caps
assert.match(prof,/v431 achievement claim waste guard/);
assert.match(mis,/v431 mission claim waste guard/);
assert.match(mis,/S\.lv>=100&&\(S\.coins\|\|0\)>=999999999/);
// v432 ash home daily/feed not wasted
assert.match(home,/v432 ash-home waste guards/);
assert.match(home,/function gardenAshHome\(\)\{if\(\(S\.skin\|\|0\)>=999999&&\(S\.pot\|\|0\)>=9999\)/);
assert.match(home,/async function restAshHome\(\)\{if\(S\.hp>=maxHp\(\)&&S\.mp>=maxMp\(\)&&S\.lv>=100\)/);
assert.match(home,/function feedAshHomeNamed\(\)\{if\(S\.ashHome&&\(S\.ashHome\.ember\|\|0\)>=1000000\)/);
// v433 guild hall contribution/train/upgrade not wasted at caps
assert.match(hall,/v433 guild-hall waste guards/);
assert.match(hall,/treasuryCoins\|\|0\)>=999999999&&\(_h\.soulLink\|\|0\)>=1000000/);
assert.match(hall,/function trainEchoSoldiers[\s\S]*?soldiers\|\|0\)>=5\+\(S\.guildHall\.echo\|\|0\)\*5/);
assert.match(hall,/function contributeGuildNamed\(\)[\s\S]*?soulLink\|\|0\)>=1000000/);
assert.match(idx,/soul-cursed-tower-v437|home-hall-waste-guards-v433/);
console.log('home-hall-waste-guards-v433 ok');
