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
assert.ok(live.includes('content-complete/summary.json'),'summary wired into existing bag sheet');
assert.ok(live.includes('content-complete/npcs-quests.json'),'next quest wired into existing bag sheet');
assert.ok(live.includes('etr-next-quest'),'next quest element present');
for(let r=1;r<=10;r++)assert.equal(quests.filter(q=>q.region===r).length,12,'quests region '+r);
assert.ok(live.includes('content-complete/monsters-all-regions.json'),'next monster wired into existing bag sheet');
assert.ok(live.includes('etr-next-monster'),'next monster element present');
for(let r=1;r<=10;r++)assert.equal(monsters.filter(m=>m.region===r).length,36,'monsters region '+r);
assert.ok(live.includes('content-complete/towers.json'),'next tower wired into existing bag sheet');
assert.ok(live.includes('etr-next-tower'),'next tower element present');
for(let r=1;r<=10;r++)assert.equal(towers.filter(t=>t.region===r).length,1,'tower region '+r);
assert.ok(live.includes('etr-region-npcs'),'region NPCs wired into existing bag sheet');
assert.equal(npcs.length,90); assert.equal(npcs.slice(10).length,80);
assert.ok(live.includes('complete-systems/skills.json'),'skill unlock wired into existing bag sheet');
assert.ok(live.includes('etr-skill-unlock'),'skill unlock element present');
const cs=read('content/packs/complete-systems/skills.json');
assert.equal(cs.skills.length,520); assert.equal(cs.specs.length,52);
assert.deepEqual([...new Set(cs.skills.map(x=>x.unlockLevel))].sort((a,b)=>a-b),[1,11,21,31,41,51,61,71,81,91]);
assert.ok(live.includes('etr-craft-goal'),'craft goal wired into existing bag sheet');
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
assert.ok(live.includes('etr-region-zones'),'region zones wired into existing bag sheet');
for(let r=1;r<=10;r++)for(let z=1;z<=6;z++){const zm=monsters.filter(m=>m.region===r&&m.zone===z);assert.equal(zm.filter(m=>m.kind==='normal').length,5,'normal '+r+'-'+z);assert.equal(zm.filter(m=>m.kind!=='normal').length,1,'zone head '+r+'-'+z);}
console.log('content-integration ok',summary);
