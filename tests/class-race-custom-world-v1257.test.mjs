import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
assert.match(idx,/2026-12-26-etranom-v1257/);
assert.equal((idx.match(/\?v=1257/g)||[]).length,142);
assert.match(idx,/raceGrid1257/);assert.match(idx,/race1257:window\.pickedRace1257/);
for(const f of['races-v1257.webp','races-body-v1257.webp','class-skills-a-v1257.webp','class-skills-b-v1257.webp','customization-v1257.webp'])
  assert.ok(fs.statSync(new URL('../assets/'+f,import.meta.url)).size>10000,f);
for(const cls of['wizard','warrior','assassin','gunner','monk','paladin','priest','ranger','shaman','summoner'])
  assert.ok(danger.includes(cls+':['),cls);
assert.match(danger,/totalClassSkills:70/);assert.match(danger,/races:30/);assert.match(danger,/racialSkills:60/);
assert.equal((danger.match(/\['(?:human|highelf|darkelf|dwarf|orc|goblin|troll|vampire|dragonkin|archdemon|angel|fairy|dryad|naga|kitsune|oni|minotaur|lizard|eagle|cat|rabbit|bear|wolf|fox|deer|mushroom|ice|shadow|star|lava)'/g)||[]).length,30);
for(const s of['bullet','arrow','staffOrb','casing','muzzle','bowDraw','staffCharge'])assert.ok(danger.includes(s),s);
assert.match(danger,/q\.statPts\+=lv\*5;q\.skillPts\+=lv\*2/);
assert.match(danger,/upgradeSkill1257/);assert.match(danger,/allocStat1257/);assert.match(danger,/learnSkill1257/);
assert.ok((danger.match(/kind:'عنصری'|kind:'مخفی'|kind:'اکتسابی'/g)||[]).length>=3);
for(const f of['gender','hetero','horns','highlights','beard','mustache','scars','tattoos','markings','wings','tail','aura','outfit','accessories','voice'])
  assert.ok(danger.includes("'"+f+"'"),f);
assert.match(danger,/customLayout:'5d2f3cf2'/);assert.match(danger,/cs-rail/);assert.match(danger,/cs-platform/);assert.match(danger,/cs-gold/);
assert.match(danger,/equipVisual1257/);assert.match(danger,/drawEquip1257/);
for(const slot of['helmet','armor','gloves','boots','cloak','weapon','offhand','amulet'])assert.ok(danger.includes(slot),slot);
assert.match(danger,/zone1257/);assert.match(danger,/gather1257/);assert.match(danger,/bagWeight1257/);
assert.match(danger,/refine1257/);assert.match(danger,/claimTerritory1257/);assert.match(danger,/tokenRecovery:true/);
assert.match(danger,/newSql:false/);
console.log('class-race-custom-world-v1257 OK');
