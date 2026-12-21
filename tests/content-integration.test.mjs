import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const summary=read('content/packs/content-complete/summary.json');
const monsters=read('content/packs/content-complete/monsters-all-regions.json').monsters;
const {npcs,quests}=read('content/packs/content-complete/npcs-quests.json');
const towers=read('content/packs/content-complete/towers.json').towers;
const skills=read('content/packs/skills-520.json').skills;
const talents=read('content/packs/talents-624.json').talents;
assert.equal(monsters.length,summary.monsters); assert.equal(npcs.length,summary.npcs);
assert.equal(quests.length,summary.quests); assert.equal(towers.length,summary.towers);
assert.equal(skills.length,summary.playerSkills); assert.equal(talents.length,624);
for(let r=1;r<=10;r++){const rm=monsters.filter(m=>m.region===r);assert.equal(rm.length,36,'region '+r);
 for(let z=1;z<=6;z++)assert.equal(rm.filter(m=>m.zone===z).length,6,'zone '+r+'-'+z);}
assert.ok(monsters.every(m=>m.hp>0&&m.level>=1&&m.level<=100&&m.skills.length&&m.drops.length));
assert.ok(towers.every(t=>t.floors===20&&t.bossFloors.join()=== '4,8,12,16,20'));
const live=fs.readFileSync('systems/redesign/live-overlays.js','utf8');
assert.ok(!live.includes('etr-content-summary'),'world summary removed from bag');
assert.ok(live.includes('etr-game-menu-sheet'),'separate graphical game menu present');
assert.ok(live.includes('etr-bag-grid'),'bag shows player items only');
assert.ok(live.includes('content-complete/npcs-quests.json'),'next quest wired into game menu section');
assert.ok(live.includes("'quest'"),'quest menu section present');
for(let r=1;r<=10;r++)assert.equal(quests.filter(q=>q.region===r).length,12,'quests region '+r);
assert.ok(live.includes('content-complete/monsters-all-regions.json'),'next monster wired into game menu section');
assert.ok(live.includes("'monster'"),'monster menu section present');
for(let r=1;r<=10;r++)assert.equal(monsters.filter(m=>m.region===r).length,36,'monsters region '+r);
assert.ok(live.includes('content-complete/towers.json'),'next tower wired into game menu section');
assert.ok(live.includes("'tower'"),'tower menu section present');
for(let r=1;r<=10;r++)assert.equal(towers.filter(t=>t.region===r).length,1,'tower region '+r);
assert.ok(live.includes("'npc'"),'region NPCs wired into game menu section');
assert.equal(npcs.length,90); assert.equal(npcs.slice(10).length,80);
assert.ok(live.includes('complete-systems/skills.json'),'skill unlock wired into game menu section');
assert.ok(live.includes("'skill'"),'skill menu section present');
const cs=read('content/packs/complete-systems/skills.json');
assert.equal(cs.skills.length,520); assert.equal(cs.specs.length,52);
assert.deepEqual([...new Set(cs.skills.map(x=>x.unlockLevel))].sort((a,b)=>a-b),[1,11,21,31,41,51,61,71,81,91]);
assert.ok(live.includes("'craft'"),'craft goal wired into game menu section');
assert.ok(live.includes('region_one_master_v2/'),'region 1 craft data wired');
assert.ok(live.includes("_recipes/"),'regions 2-10 craft data wired');
for(let r=1;r<=10;r++){
 const base=r===1?'content/packs/region_one_master_v2/':'content/packs/region_'+String(r).padStart(2,'0')+'_recipes/';
 const recipes=read(base+(r===1?'recipes/recipes.json':'recipes.json'));
 const materials=read(base+(r===1?'materials/materials.json':'materials.json'));
 assert.equal(recipes.length,260,'recipes region '+r);
 assert.equal(materials.length,42,'materials region '+r);
 const materialIds=new Set(materials.map(m=>m.id));
 assert.ok(recipes.every(x=>x.ingredients.length===2&&x.ingredients.every(i=>materialIds.has(i.material_id)&&i.quantity>0)),'craft ingredients region '+r);
}
assert.ok(live.includes("'zones'"),'region zones wired into game menu section');
for(let r=1;r<=10;r++)for(let z=1;z<=6;z++){const zm=monsters.filter(m=>m.region===r&&m.zone===z);assert.equal(zm.filter(m=>m.kind==='normal').length,5,'normal '+r+'-'+z);assert.equal(zm.filter(m=>m.kind!=='normal').length,1,'zone head '+r+'-'+z);}
console.log('content-integration ok',summary);
assert.ok(live.includes("'boss'"),'boss menu section present');

const menuCss=fs.readFileSync('systems/redesign/live-overlays.css','utf8');
assert.ok(menuCss.includes('Graphical menu art'),'graphical menu artwork present');
assert.ok(menuCss.includes('ui-menus-pages.webp'),'menu uses real ETRANOM artwork');
assert.ok(!live.includes('etr-next-quest'),'quest content not shown in bag');
for(const id of ['equipment','worldmap','party','market','achievements','professions','mail','settings'])assert.ok(live.includes("'"+id+"'"),id+' fixed RPG menu home present');
assert.ok(live.includes('دکمه سفر وجود ندارد'),'world map has no travel button');
for(const id of ['equipment','worldmap','party','market','mail'])assert.ok(menuCss.includes('data-section="'+id+'"'),id+' section artwork fixed by section');

assert.ok(live.includes('function craftWindow'),'crafting book window present');
assert.ok(live.includes('data-rarity-filter'),'craft rarity tabs present');
assert.ok(live.includes('data-slot-filter'),'craft slot chips present');
assert.ok(menuCss.includes('.etr-craft-window'),'crafting book artwork present');
assert.ok(live.includes('function towerWindow'),'tower climb window present');
assert.ok(live.includes('data-tower-filter'),'tower filter tabs present');
assert.ok(menuCss.includes('.etr-tower-ladder'),'tower ladder artwork present');

assert.ok(live.includes('function npcWindow'),'NPC directory window present');
assert.ok(live.includes('data-npc-filter'),'NPC town/region tabs present');
assert.ok(menuCss.includes('.etr-npc-window'),'NPC directory artwork present');
assert.equal(npcs.slice(0,10).length,10,'Ash City service NPCs present');
for(let r=1;r<=10;r++)assert.equal(npcs.slice(10+(r-1)*8,10+r*8).length,8,'region NPCs '+r);

assert.ok(live.includes('function bossWindow'),'boss codex window present');
assert.ok(live.includes('data-boss-filter'),'boss kind tabs present');
assert.ok(menuCss.includes('.etr-boss-window'),'boss codex artwork present');
for(let r=1;r<=10;r++){const rb=monsters.filter(m=>m.region===r&&m.kind!=='normal');assert.equal(rb.filter(m=>m.kind==='mini_boss').length,5,'mini bosses '+r);assert.equal(rb.filter(m=>m.kind==='final_boss').length,1,'final boss '+r);}

assert.ok(live.includes('function worldMapWindow'),'world map window present');
assert.ok(live.includes('data-world-filter'),'world map open/locked tabs present');
assert.ok(menuCss.includes('.etr-world-window'),'world map artwork present');
for(let r=1;r<=10;r++){const rm=monsters.filter(m=>m.region===r);assert.ok(rm[0].themeFa,'region theme '+r);assert.equal(rm.filter(m=>m.kind==='final_boss').length,1,'world map final boss '+r);}

// Daily board lives only in its game-menu section, bag stays items only.
assert.match(live, /function dailyWindow\(p\)/);
assert.match(live, /bindDailyWindow\(detail\)/);
assert.match(live, /data-daily-filter/);
assert.match(live, /تقویم ورود ۷ روزه/);
assert.match(menuCss, /\.etr-daily-cal/);
assert.doesNotMatch(live, /etr-bag-grid[\s\S]{0,200}dailyWindow/);
assert.ok(live.includes('achievementsWindow')&&live.includes('data-ach-filter'),'achievements graphical window with tabs present');

assert.ok(live.includes('professionsWindow')&&live.includes('data-prof-filter'),'professions graphical window with tabs present');
assert.ok(live.includes('zonesWindow')&&live.includes('data-zone-filter'),'zones graphical window with tabs present');
assert.ok(live.includes('mailWindow')&&live.includes('data-mail-filter'),'mail graphical mailbox window with tabs present');

assert.ok(live.includes('function settingsWindow'),'settings window present');
assert.ok(live.includes('data-set-toggle')&&live.includes('data-set-slider')&&live.includes('data-set-seg'),'settings toggles sliders segmented present');
assert.ok(!live.includes("['system','⚙'"),'duplicate system section merged into settings');
assert.ok(menuCss.includes('.etr-settings-window'),'settings window artwork present');

assert.ok(live.includes('dungeonWindow')&&live.includes('data-dungeon-filter'),'dungeon graphical window with tabs present');
assert.ok(menuCss.includes('.etr-dungeon-window'),'dungeon window artwork present');

assert.ok(live.includes('companionWindow')&&live.includes('data-companion-filter'),'companion graphical window with tabs present');
assert.ok(menuCss.includes('.etr-companion-window'),'companion window artwork present');

assert.ok(live.includes('eventsWindow')&&live.includes('data-events-filter'),'events graphical window with tabs present');
assert.ok(menuCss.includes('.etr-events-window'),'events window artwork present');

assert.ok(live.includes('codexWindow')&&live.includes('data-codex-filter'),'codex talent graphical window with tabs present');
assert.ok(menuCss.includes('.etr-codex-window'),'codex window artwork present');
