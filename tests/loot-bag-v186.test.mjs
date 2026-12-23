import fs from 'node:fs';import assert from 'node:assert';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-exit-return-v191'"),'build v186');
// extract and run the real loot code with stubs
const start=html.indexOf('const REGION_LOOT='),end=html.indexOf('function battlePanel(){');
assert.ok(start>0&&end>start,'loot block present');
let S={loot:{},pot:0,coins:0};
const fa=n=>String(n),toast=()=>{},hud=()=>{},save=()=>{},closePanel=()=>{};
eval(html.slice(start,end)+';globalThis.__loot={REGION_LOOT,rollLoot,lootHtml,sellLoot}');
const {REGION_LOOT,rollLoot,lootHtml,sellLoot}=globalThis.__loot;
assert.equal(REGION_LOOT.length,10,'10 region materials');
// miniboss always drops 3 of its region material
let lines=rollLoot({region:1},{rank:'miniboss'},{stats:{luk:0}});
assert.ok(S.loot.r1===3,'miniboss qty 3, got '+S.loot.r1);
assert.ok(lines.some(l=>l.includes('زغال روح')),'report line names material');
// training (no mob) drops nothing
const before=JSON.stringify(S.loot);
assert.equal(rollLoot(null,{rank:'training'},{stats:{luk:99}}).length,0,'no mob no loot');
assert.equal(JSON.stringify(S.loot),before,'loot unchanged');
// sell-all converts materials to coins, keeps soul shards
S.loot={r1:2,r10:1,shard:2};S.coins=100;
sellLoot();
assert.equal(S.coins,100+2*8+160,'sell total');
assert.equal(S.loot.shard,2,'shard kept');
assert.equal(lootHtml().total,0,'bag empty after sell');
// persistence hooks
for(const t of ['S.loot=o.loot','S.loot=city.loot','loot:{},quests','فروش همه مواد','غنیمت'])
  assert.ok(html.includes(t),'hook: '+t);
console.log('loot-bag-v186 ok: 10 materials, rank drops, sell-all, shard kept, persistence hooks');
