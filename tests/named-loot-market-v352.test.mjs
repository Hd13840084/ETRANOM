import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const sql=fs.readFileSync('database/etranom-named-loot-market-v352.sql','utf8');
assert(/named-loot-market-v352|ash-home-storage-v353/.test(idx));
assert(idx.includes("'named:'+n"));assert(idx.includes("k.startsWith('named:')"));
assert(idx.includes('__namedMarket352'));
assert(sql.includes("p_item like 'named:%'"));
assert(sql.includes("'loot','named',substr(p_key, 7)"));
assert(sql.includes("'خاکستر ستاره'")); // v326 identity names kept
assert(!sql.includes("'shard' then")); // soul shard stays untradable
console.log('named-loot-market-v352 ok');
