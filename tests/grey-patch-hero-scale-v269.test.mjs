import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/city-polish-v270/);assert.match(idx,/• v270/);
const scripts=[...idx.matchAll(/assets\/[^" ]+\.js\?v=(\d+)/g)];
assert.ok(scripts.length>30);for(const m of scripts)assert.equal(m[1],'270','stale '+m[0]);
for(const f of ['assets/painted-buildings-monsters-v239.js','assets/painted-settlements-r2-v241.js']){
 const s=fs.readFileSync(f,'utf8');assert.doesNotMatch(s,/GroundPatch|_cityPatch|_settlePatch/)}
assert.match(idx,/scene==='in'\?176:168/); /* hero scale harmonized */
assert.match(idx,/@media \(pointer:coarse\)\{\.qb\{width:42px/);
assert.doesNotMatch(idx,/\.52-f\.lift/); /* black-hole shadow gone */
for(const f of ['assets/painted-settlements-r2-v241.js','assets/painted-npc-r3-v242.js','assets/fps-fountain-fix-v264.js'])
 assert.doesNotMatch(fs.readFileSync(f,'utf8'),/rgba\(0,0,0,\.55\)|rgba\(0,0,0,\.16\)/);
console.log('city-polish-v270 ok: patches deleted, hero 168, one soft shadow, coarse-pointer buttons');
