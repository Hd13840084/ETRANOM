import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v\d+'/.test(idx));
for(const x of ['v380 local identity parity','CLASS_STATS[o.cls]','SPEC_STATS[o.spec][0]===S.cls'])assert(idx.includes(x),x);
assert(!idx.includes("if(typeof o.cls==='string')S.cls=o.cls"),'no raw local cls');
console.log('local-identity-caps-v380 ok');
