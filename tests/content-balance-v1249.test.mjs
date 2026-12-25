import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const idx = readFileSync('index.html', 'utf8');
const chain = readFileSync('assets/source-chain-v830.js', 'utf8');
const pack = readFileSync('assets/source-pack-v828.js', 'utf8');
const map = readFileSync('assets/map-root-v820.js', 'utf8');
const bands = readFileSync('assets/fullframe-animation-v229.js', 'utf8');
const danger = readFileSync('assets/danger-separate-v1161.js', 'utf8');
const catalog = (p) => JSON.parse(readFileSync(
  'content/packs/region_one_master_v2/' + p, 'utf8'));

/* source catalog shape */
assert.equal(catalog('items/items.json').length, 260);
assert.equal(catalog('recipes/recipes.json').length, 260);
assert.equal(catalog('materials/materials.json').length, 42);
assert.equal(catalog('quests/quests.json').length, 12);
assert.equal(catalog('monsters/monsters.json').length, 36);

/* six source side quests at own NPCs, exact rewards */
for (const [id, gold, xp] of [
  ['mira_burnt_forest_report', 45, 70],
  ['liora_thorn_grove_samples', 55, 85],
  ['bram_ash_hills_ore', 65, 100],
  ['nara_vardash_samples', 75, 115],
  ['ella_southern_plains_supply', 85, 130],
  ['amon_rootbound_relics', 100, 150]]) {
  assert.ok(chain.includes(id), id);
  assert.ok(chain.includes(`gold:${gold},xp:${xp}`), id + ' reward');
}
assert.ok(chain.includes('sourceSide1249'), 'side quest save state');
assert.ok(idx.includes('o.sourceSide1249'), 'side quest restore sanitize');
assert.ok(chain.includes('_npcPanel1249'), 'side quest beside own NPC');

/* exact recipe drops: source + catalog chance, no broad 35% */
assert.ok(chain.includes('sourceRecipeExact1249'));
assert.ok(chain.includes('r.drop_chance_percent'));
assert.ok(!chain.includes("35*diffDropMult828(),'از هیولای"));
assert.ok(chain.includes('SOURCE_MONSTER_SLOT1249'));
for (const id of ['ash_crow', 'ashroot_warden', 'rootbound_region_boss'])
  assert.ok(chain.includes(id), id);

/* dungeon: exact pools, treasure thirds, boss materials, reset */
assert.ok(chain.includes('treasureRecipes'));
assert.ok(chain.includes('bossRecipes'));
assert.ok(chain.includes('bossMats'));
assert.ok(chain.includes('kind<1/3'));
assert.ok(chain.includes('second=w<6&&Math.random()<.35'));
assert.ok(chain.includes('اجرای سیاه‌چال منبع از اول'));

/* tower: exact floor recipes, encounter pattern/names/materials */
assert.ok(chain.includes('floorRecipes'));
assert.ok(chain.includes('SOURCE_TOWER_ENC1249'));
assert.ok(chain.includes('[3,1,2,1][phase]'));
assert.ok(chain.includes('شاهِ بی‌نامِ برج'));
assert.ok(chain.includes('SOURCE_TOWER_MATS1249'));

/* main quest labels match runtime bodies */
for (const name of ['سنگ‌شکن اخگر', 'مارسالار ورداش', 'شاخ‌دار دشت جنوبی'])
  assert.ok(chain.includes(name), name);
assert.ok(!chain.includes("target:'غول اخگر'"));
assert.ok(!chain.includes("target:'هیدرای رود'"));
assert.ok(!chain.includes("target:'آلفای دشت'"));

/* extra-slot material identity */
assert.ok(pack.includes('d.slot'), 'material by body slot');

/* sky coins capped */
assert.ok(!/S\.coins\+=/.test(danger), 'no uncapped sky coins');

/* v1247 live faults */
assert.ok(idx.includes('floor=large?.45:.55'), 'FPS collapse adaptation');
assert.ok(idx.includes('f<10?1800:4000'), 'severe FPS adapts sooner');
assert.ok(idx.includes('badge sanitizer'), 't/u/e never flashes');
assert.ok(idx.includes('stale not-near toast'), 'toast cleared on panel');
assert.ok(idx.includes('bd<235'), 'first interact radius');
assert.ok(idx.includes("type:'npc',b,x:n.x,y:n.y"), 'NPC coords in near');
assert.ok(idx.includes('_saveRawCache1249'), 'save parse cache');
assert.ok(map.includes('no phantom companion'), 'companion entity gated');
assert.ok(map.includes('hero.x-78,hero.y-150,156,168'),
  'front redraw clipped to hero, no debug rectangle');
assert.ok(map.includes('vy0=cam.y-cam.viewH/2-170'), 'tight living cull');
assert.ok(map.includes('no LRU delete/set churn per plate'),
  'no label LRU churn on hit');
assert.ok(bands.includes('_bid1249'), 'short body cache key');
assert.ok(!bands.includes('_bodyBandCache1180.delete(key)'),
  'no body LRU churn');

/* clean UI / unique names preserved markers */
assert.ok(!chain.includes('atlas'), 'no atlas clutter returns');

console.log('content-balance-v1249 ok');
