import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/settlement-interiors-v721.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(/v86[123]/.test(idx));
assert(s.includes('cell')&&s.includes('never stretched')&&s.includes('PLATE_Y861=352'));
assert(s.includes('preload all sixteen own plates')&&s.includes('shared template/props/counter/rug'));
assert(s.includes("'iron-smelter':{keeper:[.50,.76]")&&s.includes('SCALE861=152'));
assert(!s.includes('0,0,z.w,1760);return;'));
console.log('settlement-interiors-root-v858 ok');
