import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const liv=fs.readFileSync(new URL('../assets/living-monsters-v227.js',import.meta.url),'utf8');
// v394 fleeing a boss-room battle is the emergency exit with its 10% fee
assert.match(idx,/const br=battle\.mob&&battle\.mob\.bossRoom/);
assert.match(idx,/if\(br&&typeof exitBossRoom==='function'\)\{exitBossRoom\(true\);return\}/);
// death clears the boss room instead of leaving a stale room behind
assert.match(idx,/death clears boss room/);
// v395 reward caps
assert.match(idx,/S\.coins=Math\.min\(999999999,\(S\.coins\|\|0\)\+reward\)/);
assert.match(liv,/S\.coins=Math\.min\(999999999,\(S\.coins\|\|0\)\+chest\)/);
assert.match(liv,/S\.loot\.shard=Math\.min\(999999/);
assert.match(idx,/BUILD='2026-12-2[34]-[^']+-v\d+'/);

console.log('boss-room-flee-v394 ok');
