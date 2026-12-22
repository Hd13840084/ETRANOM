import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const json = p => JSON.parse(read(p));
const imageExt = new Set(['.png','.webp','.jpg','.jpeg','.svg','.gif','.bmp','.avif','.ico','.tif','.tiff']);
const allowed = new Set([
  'assets/classes/apocalypse_harbinger_portrait.webp','assets/classes/arcane_mage_portrait.webp',
  'assets/classes/chaos_warrior_portrait.webp','assets/classes/elementalist_portrait.webp',
  'assets/classes/iron_bastion_portrait.webp','assets/classes/necromancer_portrait.webp',
  'assets/classes/sword_ascetic_portrait.webp','assets/classes/warlock_portrait.webp'
]);
function walk(dir, out=[]) { for (const e of fs.readdirSync(dir,{withFileTypes:true})) { const p=path.join(dir,e.name); if(e.isDirectory()) walk(p,out); else out.push(p); } return out; }
const imageFiles = walk(root).filter(p => imageExt.has(path.extname(p).toLowerCase())).map(p => path.relative(root,p).split(path.sep).join('/')).sort();
assert.deepEqual(new Set(imageFiles), allowed, 'only eight class portraits may remain');
assert.equal(imageFiles.length,8);
const index = read('index.html');
assert.ok(index.indexOf('class-portrait-only-policy-v2203.js') < index.indexOf('<script type="module">'), 'visual firewall must load before app module');
const policy=read('systems/visuals/class-portrait-only-policy-v2203.js');
for(const f of allowed) assert.ok(policy.includes(path.basename(f)));
assert.ok(policy.includes('CanvasRenderingContext2D'));
const bindings=read('systems/characters/character-portrait-bindings-v2135.js');
assert.ok(!bindings.includes('v2063-fullbody'));
assert.ok(bindings.includes('portraitCoverageComplete'));
const classes=json('content/classes/classes.json');
assert.equal(classes.classes.length,10);
assert.equal(classes.classes.reduce((n,c)=>n+c.specialization_ids.length,0),40);
const specs=json('content/specializations/specializations.json');
assert.equal(specs.specializations.length,40);
const regions=json('content/packs/region_one_master_v2/regions/regions.json');
const monsters=json('content/packs/region_one_master_v2/monsters/monsters.json');
const materials=json('content/packs/region_one_master_v2/materials/materials.json');
const quests=json('content/packs/region_one_master_v2/quests/quests.json');
const recipes=json('content/packs/region_one_master_v2/recipes/recipes.json');
const tower=json('content/packs/region_one_master_v2/tower/tower.json');
assert.equal(regions.length,6);
assert.equal(monsters.length,36);
assert.equal(materials.length,42);
assert.equal(quests.length,12);
assert.equal(recipes.length,260);
assert.equal(tower.floor_count,20);
assert.ok(monsters.every(m => !m.portrait));
assert.ok(json('assets/monsters/manifest.json').monsters.every(m => !m.image));
assert.ok(!json('content/ancient_tower_manifest.json').portraits);
const progression=json('content/progression/character-progression-v1979.json');
assert.equal(progression.levelCap,100);
assert.equal(progression.deathPenalty.currentLevelXpPercent,3);
assert.equal(progression.deathPenalty.carriedGoldPercent,1);
for (const p of [
  'systems/online/player-identity.js','systems/online/world-presence.js','systems/online/global-chat.js',
  'systems/online/private-chat.js','systems/party/party.js','systems/pvp/pvp-ui.js',
  'database','supabase'
]) assert.ok(fs.existsSync(path.join(root,p)), `core system missing: ${p}`);
const purgeReport=read('V2203_CLASS_PORTRAITS_ONLY_PURGE_REPORT_FA.md');
assert.ok(purgeReport.includes('۲٬۰۹۰') || purgeReport.includes('2090'));
console.log('ETRANOM V2203: all focused class-portrait-only and gameplay-preservation checks passed.');
console.log(JSON.stringify({retainedPortraits:imageFiles.length, classes:classes.classes.length, specializations:specs.specializations.length, regionOneZones:regions.length, monsters:monsters.length, materials:materials.length, quests:quests.length, recipes:recipes.length, towerFloors:tower.floor_count}));
