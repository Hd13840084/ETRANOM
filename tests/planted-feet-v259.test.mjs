import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/fps-ground-monster-v236.js','utf8');
assert(idx.includes('planted-feet-v259'),'v259 wired');
assert(js.includes('v>.72?0:'),'feet band lift removed');
assert(!js.includes('amp*.34*(v>.72?1'),'old feet lift gone');
console.log('planted-feet-v259 ok');
