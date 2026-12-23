import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),ach=fs.readFileSync('assets/ach-prof-v221.js','utf8');
assert(/v360|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(ach.includes('namedDistinctCount')&&ach.includes("'named5'")&&ach.includes("'named15'")&&ach.includes("'named30'"));
assert(ach.includes('h.trophies')&&ach.includes("k.startsWith('named:')"));
console.log('named-collection-v360 ok');
