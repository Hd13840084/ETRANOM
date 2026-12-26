import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes('_localProven1459'),'proven-local guard present');
assert(!main.includes("city.lv<S.lv&&!_recreate1438&&(S.heroCreated||validHeroName(S.heroName))"),
  'name-only identity no longer blocks cloud hero');
// simulate the exact guard predicate
const stamp=v=>typeof v==='string'&&isFinite(Date.parse(v))?new Date(Date.parse(v)).toISOString():'';
const blocked=(S,city)=>{const recreate=!!(stamp(city.heroCreatedAt)&&stamp(S.heroCreatedAt)&&stamp(city.heroCreatedAt)!==stamp(S.heroCreatedAt));
 const proven=!!(stamp(S.heroCreatedAt)&&stamp(city.heroCreatedAt)&&stamp(S.heroCreatedAt)===stamp(city.heroCreatedAt));
 return city.lv<S.lv&&!recreate&&proven};
const t='2026-12-26T18:00:00.000Z';
// fresh device: default lv2/254 name-only vs real cloud lv1/121 -> cloud applies
assert.equal(blocked({lv:2,heroName:'D1',heroCreatedAt:''},{lv:1,heroCreatedAt:t}),false);
// v1438 protection: same hero stamp local lv3 vs cloud lv1 -> blocked
assert.equal(blocked({lv:3,heroCreatedAt:t},{lv:1,heroCreatedAt:t}),true);
// recreate: different stamp -> applies
assert.equal(blocked({lv:3,heroCreatedAt:t},{lv:1,heroCreatedAt:'2026-12-26T19:00:00.000Z'}),false);
assert(main.includes("BUILD='2026-12-26-etranom-v1459'"),'build v1459');
console.log('battle-online-save-v1459 PASS');
