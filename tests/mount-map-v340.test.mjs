import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),m=fs.readFileSync('assets/mail-mount-story-v222.js','utf8');
assert(/-v34[0-9]/.test(idx));
assert(m.includes('function drawMount()'));assert(m.includes('drawMonsterFull(d,mountPos.x'));
assert(m.includes("+' کرایه‌ای'"));assert(m.includes('__mountMap340'));
console.log('mount map v340 ok');
