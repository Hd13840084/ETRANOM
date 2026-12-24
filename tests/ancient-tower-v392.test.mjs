import assert from 'node:assert';
import fs from 'node:fs';
const deep=fs.readFileSync(new URL('../assets/deep-content-v220.js',import.meta.url),'utf8');
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
// v392: tower floor advances only on victory; fleeing retries same floor
assert.match(deep,/floorToFight:true,victoryOnlyAdvance:true/);
assert.doesNotMatch(deep,/d\.towerFloor=Math\.min\(20,d\.towerFloor\+1\)/);
assert.match(deep,/d\.keys--;d\.towerFloor=1/);
assert.match(deep,/const cleared=d\.towerFloor/);
assert.match(deep,/d\.towerFloor=cleared\+1/);
assert.doesNotMatch(deep,/onclick="deepTower\(\)"/); /* v850 one source tower entry */
assert.match(deep,/sourceTower830\(\)/);
// active dungeon run is never silently overwritten
assert.match(deep,/activeRunGuard:true/);
assert.match(deep,/if\(d\.run\)return toast\('⚔️ اول سیاه‌چال فعلی/);
// v393 reward/server caps
assert.match(deep,/S\.coins=Math\.min\(999999999,\(S\.coins\|\|0\)\+coins\)/);
const house=fs.readFileSync(new URL('../assets/house-coin-cost-v256.js',import.meta.url),'utf8');
assert.match(house,/S\.coins=Math\.max\(0,Math\.min\(999999999,Math\.floor\(r\.data\.coins\)\)\)/);
const ach=fs.readFileSync(new URL('../assets/ach-prof-v221.js',import.meta.url),'utf8');
assert.match(ach,/S\.atkBonus=Math\.min\(5000/);
assert.match(idx,/BUILD='2026-12-2[34]-[^']+-v\d+'/);
assert.doesNotMatch(idx,/\?v=39[0-2](?![0-9])/);
console.log('ancient-tower-v392 ok');
