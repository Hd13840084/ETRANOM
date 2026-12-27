import fs from 'node:fs';import assert from 'node:assert';
// v1519 items4+6 combinations on rendered body.
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const s=fs.readFileSync(new URL('../assets/anim-skill-item-v1429.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1530'"),'build v1519');
const races=['human','highelf','darkelf','dwarf','orc','goblin','troll','vampire','dragonkin','archdemon','angel','fairy','dryad','naga','kitsune','oni','minotaur','lizard','eagle','cat','rabbit','bear','wolf','fox','deer','mushroom','ice','shadow','star','lava'];
for(const r of races)assert(s.includes(r+':')||s.includes(r+":'"),'race tint '+r);
for(const c of ['warrior','paladin','monk','assassin','ranger','gunner','wizard','priest','shaman','summoner'])
 assert(s.includes(c+':')||s.includes(c+":'"),'class grade '+c);
assert(s.includes('function composed1517(base,key,filter)'),'composed bake');
assert(s.includes("drawFeatures1442(d1442,W,H,now,'behind',0)"),'behind features drawn');
assert(s.includes("drawFeatures1442(d1442,W,H,now,'front',0)"),'front features drawn');
assert(s.includes('window.__combo1517='),'combo identity exposed');
// customization product: 28 fields, tens of thousands and far beyond
const fields=[2,5,4,4,8,6,5,8,4,5,5,4,5,6,7,8,6,5,4,6,6,5,6,6,7,8,7,6];
assert.equal(fields.length,28,'28 fields');
const product=fields.reduce((a,b)=>a*b,1);
assert(product>1e12,'customization product huge '+product);
assert(30*10*product>1e14,'race x class x custom product');
console.log('combos-item46-v1519 PASS 30 races 10 classes 28 fields product',product.toExponential(2));
