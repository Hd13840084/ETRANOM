import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('training-identity-v333'));assert(!idx.includes('?v=332'));
assert(idx.includes('function startTraining'));assert(idx.includes('پژواک تمرینی کای'));
assert(idx.includes('trainingClass:cls'));assert(idx.includes('mob.training?creatureStats'));
assert(idx.includes('if(!mob||mob.training)return out'));assert(idx.includes('mob&&mob.region'));
console.log('training identity v333 ok')
