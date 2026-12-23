import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const home=fs.readFileSync('assets/ash-home-v210.js','utf8');
assert(/v35[3-9]|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(home.includes('__ashHomeStorage353'));
assert(home.includes('function ashHomeDepositRows'));
assert(home.includes("'named:'+n"));
assert(home.includes('moveAshHomeKey'));assert(home.includes('moveAshHomeDep'));
console.log('ash-home-storage-v353 ok');
