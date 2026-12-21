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
console.log('content-integration ok',summary);
