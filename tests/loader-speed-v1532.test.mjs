import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(idx.includes('executed1511+(window.__entered1272?24:96)'));
assert(idx.includes('!window.__entered1272?0:'));
assert(main.includes("BUILD='2026-12-27-etranom-v1535'"));
console.log('loader-speed-v1533 PASS');
