import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert(idx.includes('pack-loot-respawn-v347'));assert(idx.includes('mob.packMateDefs'));assert(liv.includes('packMateIds:mates.map'));assert(liv.includes('mob.packMateIds||[]'));
console.log('pack-loot-respawn-v347 ok');
