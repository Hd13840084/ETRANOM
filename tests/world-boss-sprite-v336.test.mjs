import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),wb=fs.readFileSync('assets/world-boss-v212.js','utf8');
assert(idx.includes('__worldBossSprite336'));
assert(wb.includes('livingMonsterDef(b[2],5,9)'));assert(wb.includes("wbSprite(st.dead?'dead'"));
assert(wb.includes('پیکر رؤیایی او'));assert(idx.includes('__worldBossSprite336'));
console.log('world boss sprite v336 ok');
