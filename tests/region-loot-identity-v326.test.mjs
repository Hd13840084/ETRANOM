import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const craft=fs.readFileSync('assets/difficulty-craft-v218.js','utf8');
const sql=fs.readFileSync('database/etranom-region-loot-identity-v326.sql','utf8');
assert.match(idx,/etranom-build" content="2026-12-23-region-loot-identity-v326"/);
assert.match(idx,/const BUILD='2026-12-23-region-loot-identity-v326'/);
assert.ok(!idx.includes('?v=325'),'stale cache query');
const loot=['زغال روح','نی پژواک','آهن سرد','صدف طوفان نمک','خرده‌شیشه آینه',
 'هاگ نورانی','چرخ‌دنده ساعت','سنگ گدازه','بلور یخ ابدی','خاکستر ستاره'];
for(const name of loot){assert.ok(idx.includes(name),'client loot '+name);assert.ok(sql.includes(name),'sql loot '+name)}
for(const old of ['نی مه‌آلود','خز یخی','نیش عقرب شن','تراشه کریستال بنفش',
 'استخوان گورستان','پر ابر','تراشه ابسیدین'])
 assert.ok(!idx.includes(old)&&!sql.includes(old),'old loot remains '+old);
// Save compatibility: keys are positional r1..r10 and prices unchanged.
for(const price of [8,14,22,32,45,60,78,98,125,160])
 assert.ok(idx.includes(','+price+']'),'price '+price);
assert.ok(idx.includes("__regionLoot326"));
for(const recipe of ['چکش آهن سرد','سپر صدف طوفان','تیغه هاگ نورانی','زره یخ ابدی'])
 assert.ok(craft.includes(recipe),'recipe '+recipe);
assert.ok(craft.includes('REGION_LOOT[r[2]-1]'),'craft shows material name');
assert.ok(sql.includes('create or replace function public.etranom_v203_item_name'));
assert.ok(sql.includes('update public.market_listings'));
assert.ok(sql.includes('update public.etranom_auction_listings'));
console.log('region-loot-identity-v326 ok: loot/craft/server names follow regions');
