import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/monster-frames-v233.js','utf8');
assert(idx.includes('monster-frames-v233'));
assert(js.includes('F=12')&&js.includes('split-step'),'12 walk frames split-step');
assert(js.includes('attack row'),'attack frames');
assert(js.includes('inset=boss?16:7'),'boss deeper inset');
console.log('monster-frames-v233 ok');
