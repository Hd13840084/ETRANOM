import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1506'"),'build v1505');
assert(idx.includes('danger-separate-v1161.js?v=1506'),'cache-bust');
// fault: sky danger areas were not combat scenes -> tick cleared the foe
// on the first frame, overlay detached, sky mobs/bosses un-fightable.
assert(dan.includes("if(scene==='sky'){const q="),'sky in combat scene helper');
assert(dan.includes("!((q.region||1)===1&&(q.area||1)===1)"),'Sky City stays safe');
assert(dan.includes('const _zone=combatScene1503();'),'overlay gate uses helper');
// foe is the drawn sky body itself, persistent, respawns at home.
assert(dan.includes('skyEnt:m'),'interact passes drawn body');
assert(dan.includes("kind='sky'"),'sky foe kind');
assert(dan.includes('mobCache1505'),'persistent sky mobs');
assert(dan.includes('f.ent.deadUntil=Date.now()+90000'),'kill hides until respawn');
assert(dan.includes('bossFoe1505'),'sky boss leash/idle guard');
console.log('sky-item10-v1505 PASS sky danger combat live, Sky City safe');
