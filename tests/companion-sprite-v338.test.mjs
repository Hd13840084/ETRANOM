import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('companion-sprite-v338'));assert(!idx.includes('?v=337'));
assert(idx.includes('body:[1,2,0]'));assert(idx.includes('body:[8,1,5]'));assert(idx.includes('body:[1,2,6]'));
assert(idx.includes('companionSprite(id)'));assert(idx.includes('drawMonsterFull(cd,compPos.x,compPos.y,72'));
assert(!idx.includes('drawFrame(npcAnim,c.frame'));assert(idx.includes('__companionSprite338'));
console.log('companion sprite v338 ok');
