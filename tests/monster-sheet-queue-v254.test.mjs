import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/monster-sheet-queue-v254.js','utf8');
assert(idx.includes('monster-sheet-queue-v254')&&idx.includes('v254'));
for(const s of ['_sheetQueue254','55','_drawDistinctBody254','__monsterSheetQueue254','distinctAtlas'])
 assert(js.includes(s),s);
assert(!js.includes('Object.keys(monsterSheets252).some'),'no per-frame key scan');
console.log('monster-sheet-queue-v254 ok');
