import fs from 'node:fs';import assert from 'node:assert';
const a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
assert(a.includes('cu.height===undefined?1:ix.height'),'unset height = medium');
assert(idx.includes('etranom-v1468')&&idx.includes('anim-skill-item-v1429.js?v=1468'),'version');
console.log('hero-height-default-v1468 PASS');
