import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const col=fs.readFileSync('assets/collision-precise-v274.js','utf8');
assert(idx.includes('2026-12-24-unified-physical-v847'));
assert(col.includes('pieces843')&&col.includes("q[5]==='tent'")&&col.includes("q[5]==='tall'"));
assert(!col.includes('[.13,760,46]'),'invisible interior circles gone');
console.log('collision-truth-v843 ok');
