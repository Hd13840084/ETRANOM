import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('training-sprite-v335'));assert(!idx.includes('?v=334'));
assert(idx.includes('trainingClass:cls,classSprite:cls'));
assert(idx.includes('__trainingSprite335'));
assert(idx.includes("idle:17,attack:27,hurt:20,dead:36"));
console.log('training sprite v335 ok');
