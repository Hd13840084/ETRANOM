import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),l=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert(idx.includes('battle-event-v345'));
assert(idx.includes('enemy.derived.maxHp*(1+.6*_packN)'));
assert(idx.includes('1+.5*(mob&&mob.packMates?mob.packMates.length:0)'));
assert(!l.includes("mobIcon:'🐺'"));assert(!l.includes("'🐺 '+fa"));
assert(l.includes('جان و حمله گله بیشتر است'));
console.log('pack battle v343 ok');
