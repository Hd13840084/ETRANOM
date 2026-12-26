import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
fin=fs.readFileSync('assets/final-draw-v1375.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1379'));
assert(!idx.includes("'<small>'+k+'</small>'"));assert(!dan.includes("'<small>'+s.key+'</small>'"));
assert(!dan.includes('Q/W/E/R'));assert(!dan.includes('غلت (Space)'));
assert(!idx.includes('<span class="motif">'));
assert(idx.includes('.rtSkill small{display:none'));
assert(idx.includes('const aheadN1250=3'));
assert(idx.includes('leg cycle readable')&&idx.includes('arm/shoulder cycle'));
assert(fin.includes('never cream blocks'));
/* stable module cache: most module URLs not version-busted this stage */
const mods=[...idx.matchAll(/data-module1241="([^"]+)"/g)].map(m=>m[1]);
assert(mods.filter(m=>m.includes('?v=1378')).length>200);
console.log('v1379 hud/english/warmup ok',{modules:mods.length});
