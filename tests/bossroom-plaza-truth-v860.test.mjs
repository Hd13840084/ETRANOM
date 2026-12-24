import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),
env=fs.readFileSync('assets/env-props-v235.js','utf8'),
reg=fs.readFileSync('assets/region-masterpiece-v809.js','utf8'),
out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert(idx.includes('settlement-interiors-geometry-v861'));
assert(env.includes('duplicate env props over boss plate deleted'));
assert(reg.includes('no procedural arena ellipse')&&reg.includes('lair label near only'));
assert(out.includes('570,540,250,210'));
console.log('bossroom-plaza-truth-v860 ok');
