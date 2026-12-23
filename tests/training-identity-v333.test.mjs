import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert(/-v\d+/.test(idx));
assert(idx.includes('function startTraining'));assert(idx.includes('پژواک تمرینی کای'));
assert(idx.includes('trainingClass:cls'));assert(idx.includes('mob.training?creatureStats'));
assert(idx.includes('mob.training||mob.mirror||!mob.region'));assert(idx.includes('mob&&mob.region'));
console.log('training identity v333 ok')
