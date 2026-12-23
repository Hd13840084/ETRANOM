import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8');
const a=fs.readFileSync('assets/source-pack-v828.js','utf8');
const craft=fs.readFileSync('assets/difficulty-craft-v218.js','utf8');
new Function(a);new Function(craft);
assert(s.includes('content="2026-12-24-source-pack-v828"'));
assert(s.includes("BUILD='2026-12-24-source-pack-v828'"));
assert(s.includes('FPS — • v828'));
assert(s.includes('assets/source-pack-v828.js?v=828'));
/* difficulty really changes drops, not only coins/xp */
for(const k of['diffDropMult828','hard/hell material quantity','difficulty potion drop','hard/hell named drop','difficulty shard drop','source materials drop in Region 1'])
 assert(s.includes(k),k);
/* every region material has a forge recipe */
const regions=[...craft.matchAll(/\['[^']+','[^']+',(\d+),/g)].map(m=>+m[1]);
assert.deepStrictEqual([...new Set(regions)].sort((x,y)=>x-y),[1,2,3,4,5,6,7,8,9,10]);
assert(craft.includes('showSourcePack828(0)'),'source pack inside forge');
/* source catalog counts and integrity */
const base='content/packs/region_one_master_v2/';
const items=JSON.parse(fs.readFileSync(base+'items/items.json','utf8'));
const recipes=JSON.parse(fs.readFileSync(base+'recipes/recipes.json','utf8'));
const mats=JSON.parse(fs.readFileSync(base+'materials/materials.json','utf8'));
assert.strictEqual(items.length,260);assert.strictEqual(recipes.length,260);assert.strictEqual(mats.length,42);
const itemIds=new Set(items.map(x=>x.id)),matIds=new Set(mats.map(x=>x.id));
for(const r of recipes){assert(itemIds.has(r.result_item_id),r.id);
 for(const i of r.ingredients)assert(matIds.has(i.material_id),i.material_id)}
/* all 42 materials obtainable from the area/slot drop table */
const dropIds=new Set([...a.matchAll(/'([a-z][a-z0-9_]+)'/g)].map(m=>m[1]).filter(x=>matIds.has(x)));
assert.strictEqual(dropIds.size,42,[...matIds].filter(x=>!dropIds.has(x)).join(','));
/* state sanitize + equipped derived + craft/equip functions exist */
for(const k of['sourcePackState828','sourcePackRoll828','loadSourceCatalog828','sourcePackDerived828','craftSourceItem828','equipSourceItem828','sourceBagHtml828','lazyCatalog:true','extraButton:false'])
 assert(a.includes(k),k);
assert(s.includes('sourcePack:{mats:{},owned:{},equipped:{}}'));
assert(s.includes('equipped source items'));
console.log('source-pack-v828 ok');
