import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8');
const a=fs.readFileSync('assets/source-chain-v830.js','utf8');
const pack=fs.readFileSync('assets/source-pack-v828.js','utf8');
new Function(a);new Function(pack);
for(const m of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1]);
assert(/2026-12-24-[^']*-v(83[7-9]|84\d|8[5-9]\d|9\d\d)/.test(s)); /* v841+ build stamps */
assert(s.includes('assets/source-chain-v830.js?v=837'));
assert(s.includes("if(p==='quests')showQuests()"),'same quest panel');
assert(!s.includes('rich-city-v291')||s.includes('richCityV291Applied:false'));
const base='content/packs/region_one_master_v2/';
const quests=JSON.parse(fs.readFileSync(base+'quests/quests.json','utf8')).filter(q=>q.kind==='main_chain');
assert.strictEqual(quests.length,6);
for(const q of quests){assert(a.includes(q.id),q.id);assert(a.includes(q.name),q.name);
 assert(a.includes('gold:'+q.rewards.gold)&&a.includes('xp:'+q.rewards.xp),q.id+' reward');
 for(const it of q.objectives[1].items)assert(a.includes("['"+it.material_id+"',"+it.quantity+']'),it.material_id)}
const dungeons=JSON.parse(fs.readFileSync(base+'dungeons/dungeons.json','utf8'));
assert.strictEqual(dungeons.length,2);
for(const d of dungeons){assert(a.includes(d.id)&&a.includes(d.name)&&a.includes(d.boss.name),d.id);
 assert(a.includes('treasure:['+d.events_after_wave.treasure_chance_percent.join(',')+']'),d.id+' treasure');
 assert(a.includes('trap:['+d.events_after_wave.trap_chance_percent.join(',')+']'),d.id+' trap')}
const ruins=JSON.parse(fs.readFileSync(base+'ruins/ruins.json','utf8'))[0];
assert.strictEqual(ruins.stages.length,5);
for(const st of ruins.stages)assert(a.includes("['"+st.guaranteed_material_id+"','"+st.bonus_material_id+"']"),'ruins '+st.stage);
const tower=JSON.parse(fs.readFileSync(base+'tower/tower.json','utf8'));
assert.strictEqual(tower.floor_count,20);assert.strictEqual(tower.key.drop_chance_percent,12);
assert(a.includes('gold:['+tower.floors.map(f=>f.reward.gold).join(',')+']'),'tower gold');
assert(a.includes('xp:['+tower.floors.map(f=>f.reward.xp).join(',')+']'),'tower xp');
for(const f of tower.floors.filter(f=>f.boss_recipe_drop_chance_percent>0))
 assert(a.includes(f.floor+':'+f.boss_recipe_drop_chance_percent),'tower recipe floor '+f.floor);
const recipes=JSON.parse(fs.readFileSync(base+'recipes/recipes.json','utf8'));
const byType=t=>recipes.filter(r=>r.drop_source_type===t).length;
assert.deepStrictEqual([byType('monster'),byType('dungeon_treasure'),byType('dungeon_boss'),byType('tower_boss')],[204,20,20,16]);
for(const k of['unlockSourceRecipe828','sourceRecipeKnown828','sourceDerivedSnapshot828','recipeLocks:true','equippedSnapshot:true','دستور قفل است'])
 assert(pack.includes(k),k);
for(const k of['acceptSourceQuest830','turnSourceQuest830','sourceDungeonStart830','sourceRuins830','sourceTower830','mainQuests:6','extraButton:false'])
 assert(a.includes(k),k);
assert(s.includes('sourceQuest:{step:0')&&s.includes('sourceDeep:{run:null'));
console.log('source-chain-v837 ok');
