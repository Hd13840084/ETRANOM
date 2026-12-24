import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const col=fs.readFileSync('assets/collision-precise-v274.js','utf8');
assert(/2026-12-24-[a-z0-9-]+-v8[0-9][0-9]/.test(idx));
assert(col.includes('pieces843')&&col.includes("q[5]==='tent'")&&col.includes("q[5]==='tall'"));
assert(!col.includes('[.13,760,46]'),'invisible interior circles gone');
console.log('collision-truth-v843 ok');
