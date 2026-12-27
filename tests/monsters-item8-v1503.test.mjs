import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),
  liv=fs.readFileSync('assets/living-monsters-v227.js','utf8'),
  dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1504'"),'build v1503');
assert(idx.includes('living-monsters-v227.js?v=1504')&&idx.includes('danger-separate-v1161.js?v=1504'),'cache-bust');
// fault 1: boss solid r74 + hero radius keep centres ~90 apart, old
// contact d<84 could never fire -> no boss/miniboss fight ever started.
assert(liv.includes('if(d<140){const z=zoneObj(b.r,b.zi)'),'boss contact reachable');
assert(!liv.includes('if(d<84){const z=zoneObj'),'old unreachable contact gone');
// fault 2: victory hook was a hoisted function declaration capturing
// itself as prev -> recursion swallowed, chest/respawn/gate never ran.
assert(liv.includes('battleVictoryHooks=function(mob,ee)'),'hook is assignment capturing real prev');
assert(!liv.includes('function battleVictoryHooks(mob,ee)'),'no hoisted self-capture declaration');
// fault 3: every zone-only combat gate killed the boss foe / blocked
// boss damage / hid overlay in bossroom (sceneInfo has no bossroom kind).
assert(dan.includes('const combatScene1503='),'combat scene helper');
assert(dan.includes("scene==='bossroom'"),'bossroom is combat scene');
assert((dan.match(/combatScene1503\(\)/g)||[]).length>=4,'all combat gates use helper');
// guardrails: safe scenes still clear foes; aggro scan stays zone-only;
// boss never leash-deletes, never attacks idle/panelled hero.
assert(dan.includes('if(!combatScene1503()){ /* safe scene'),'safe scene clear kept');
assert(dan.includes("if(!i||i.kind!=='zone'||typeof livingByScene==='undefined')return;"),'aggro scan zone-only kept');
assert(dan.includes("if(f.kind==='boss'&&(idle1255()||calm1255()))return;"),'boss pauses idle/panel');
assert(dan.includes("f.kind!=='boss'&&(homeD>900"),'boss exempt from leash delete');
assert((dan.match(/f\.kind==='boss'\?26:0/g)||[]).length===2,'melee body-edge reach manual+auto');
console.log('monsters-item8-v1503 PASS boss rooms fightable, chest/gate hook live');
