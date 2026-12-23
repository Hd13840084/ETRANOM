import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),f=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
assert(idx.includes('rental-mount-identity-v342'));assert(!idx.includes('?v=340'));
assert(!idx.includes("mob.mobIcon+' '+mob.mob"));assert(!idx.includes("battle.mob.mobIcon+' نبرد'"));
assert(f.includes("label(e.x,e.y-60,e.def.name"));assert(!f.includes("label(e.x,e.y-60,'🐺'"));
console.log('battle identity v341 ok');
