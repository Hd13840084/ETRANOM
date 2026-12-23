import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('named-loot-value-v348'));assert(idx.includes('function namedLootValue'));assert(idx.includes('function sellNamedLoot'));assert(idx.includes('namedTotal'));assert(idx.includes('sl===9?8:sl===8?5:2'));
console.log('named-loot-value-v348 ok');
