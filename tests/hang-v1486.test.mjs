import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1512'"),'build v1486');
assert(main.includes('_f1432>36:_f1432<26'),'perf-low earlier hysteresis');
assert(main.includes('perfEma1121<40&&perfScale>floor'),'backing adapts EMA<40');
assert(main.includes('f<24&&perfEma1121<34'),'severe window earlier');
assert(main.includes('frame._posFull1243||0)>5000'),'full save 5s moving');
assert(index.includes("!/^(fps|toast|act)$/"),'iconize skips churn nodes');
// badge honesty preserved
assert(main.includes('badgeOlder1482(BUILD,window.__badgeWant1220)'),'badge honest');
console.log('hang-v1486 PASS earlier perf adaptation, iconize churn skip, save cadence');
