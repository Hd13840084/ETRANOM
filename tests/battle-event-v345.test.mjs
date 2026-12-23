import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/ash-missions-v216.js','utf8'),a=fs.readFileSync('assets/ach-prof-v221.js','utf8');
assert(/v34\d/.test(idx));
assert(idx.includes("event(mob&&mob.training?'arena':'battle',mob&&!mob.training?1+(mob.packMates?mob.packMates.length:0):1)"));
assert(m.includes("['battle','پیروزی در نبرد'"));assert(m.includes('S.missions.prog.battle=Math.max'));
assert(a.includes('c.wins+=1+(mob&&mob.packMates?mob.packMates.length:0)'));
assert(!idx.includes('?v=344'));
console.log('battle event v345 ok');
