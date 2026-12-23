import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('companion-panel-fix-v350'));assert(!idx.includes('feedMat'));
assert(idx.includes('escHtml(feed.short)'));assert(idx.includes('feed?feed.bond:2'));
console.log('companion-panel-fix-v350 ok');
