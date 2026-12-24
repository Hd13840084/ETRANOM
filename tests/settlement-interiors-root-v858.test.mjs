import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/settlement-interiors-v721.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('region-pieces-deep-boss-outside-v859'));
assert(s.includes('square plate never stretched')&&s.includes('0,176,z.w,z.w'));
assert(s.includes('preload every own sheet')&&s.includes('shared fallback deleted'));
assert(s.includes("'iron-smelter':[760,1030]")&&s.includes('176/148'));
assert(!s.includes('0,0,z.w,1760);return;'));
console.log('region-pieces-deep-boss-outside-v859 ok');
