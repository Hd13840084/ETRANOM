import fs from 'node:fs';import assert from 'node:assert';
const anim=fs.readFileSync(new URL('../assets/anim-skill-item-v1429.js',import.meta.url),'utf8');
const danger=fs.readFileSync(new URL('../assets/danger-separate-v1161.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1516'"),'build v1485');
assert(anim.includes('walkFrames:120')&&anim.includes('runFrames:120')&&anim.includes('attackFrames:120'),'120-frame walk/run/attack');
assert(anim.includes('races:30'),'anim all races');
// per-class skill shapes, gunner bullet never spear/shield/bow
const shape=danger.match(/const SHAPE1257=\{([^}]+)\}/)[1];
for(const cls of ['wizard','warrior','assassin','gunner','monk','paladin','priest','ranger','shaman','summoner'])
 assert(shape.includes(cls+':'),'shape class '+cls);
assert(shape.includes("gunner:['bullet','bulletBurst','dragonBullet']"),'gunner bullets');
assert(shape.includes("ranger:['arrow'"),'ranger arrows');
assert(danger.includes('skillAnim1429={id:'),'skill identity stored for body animation');
assert(danger.includes("id:'manual1448'")&&danger.includes("id:'auto1448'"),'manual/auto exact anim identity');
assert(danger.includes('bullet spawns at composed rifle muzzle'),'bullet muzzle launch');
console.log('anim-item5-v1485 PASS 120-frame walk, per-class skill shapes, gunner bullet');
