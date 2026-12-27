import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1515'"),'build v1509');
assert(idx.includes('danger-separate-v1161.js?v=1515'),'cache-bust');
// full archipelago shape: exactly 6 regions x 4 areas of layouts,
// so every skyGo target and boss room the traversal uses exists.
const entries=[...dan.matchAll(/\{r:(\d),a:(\d),title:/g)].map(m=>m[1]+'-'+m[2]);
assert(entries.length===24&&new Set(entries).size===24,'24 sky layouts');
for(let r=1;r<=6;r++)for(let a=1;a<=4;a++)
  assert(entries.includes(r+'-'+a),'layout r'+r+'a'+a);
// six distinct region top-loots (boss kill grants exactly one each).
const loots=[...dan.matchAll(/loot:'([^']+)'\}/g)].map(m=>m[1]);
assert(loots.length===6&&new Set(loots).size===6,'6 distinct sky loots');
// gate: next region locked until previous boss recorded.
assert(dan.includes("if(r>1&&!q.bosses.includes(r-1)&&!q.visited.includes(r))"),'skyGo boss gate');
// boss victory records boss + loot once.
assert(dan.includes('if(mob.sky.boss&&!q.bosses.includes(mob.sky.r))'),'boss record hook');
assert(dan.includes('q.skyLoot.push(R.loot)'),'skyLoot grant');
// Sky City safe, every other sky area a combat scene (v1505 root fix).
assert(dan.includes("!((q.region||1)===1&&(q.area||1)===1)"),'Sky City stays safe');
// persistence: save sanitizer keeps bosses/visited/skyLoot/region/area,
// so a reload in the sky restores the whole traversal state.
assert(main.includes('bosses:Array.isArray(q.bosses)'),'bosses persist');
assert(main.includes('visited:Array.isArray(q.visited)'),'visited persist');
assert(main.includes('skyLoot:Array.isArray(q.skyLoot)'),'skyLoot persist');
console.log('sky-item10-v1509 PASS 6x4 layouts, boss gate, loot, persist shape');
