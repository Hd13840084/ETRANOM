import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v387'/.test(idx));
const a=fs.readFileSync('assets/admin-v224.js','utf8');
for(const x of ['v387 confirm actions','adminPending','adminGrantPending','adminBanPending',
'Math.min(1000000,parseInt','slice(0,50)'])assert(a.includes(x),x);
assert(!a.includes("hero.replace(/'/g,'')"),'hero name never inside onclick');
assert(!a.includes("reason.replace(/'/g,'')"),'reason never inside onclick');
console.log('admin-confirm-safe-v387 ok');
