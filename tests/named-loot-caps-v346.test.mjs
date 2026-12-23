import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),bal=fs.readFileSync('assets/balance-security-v226.js','utf8');
assert(/v34\d/.test(idx));assert(bal.includes("k==='named'"));assert(bal.includes('delete S.loot.named[n]'));
assert(!bal.includes('for(const k of Object.keys(S.loot))\nS.loot[k]=clamp'));
console.log('named-loot-caps-v346 ok');
