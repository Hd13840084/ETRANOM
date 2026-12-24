import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const inter=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
assert(idx.includes('2026-12-24-unified-physical-v847'));
assert(idx.includes('rootwood-ground-empty-v820.webp'));
assert(idx.includes("n.y,148,")&&idx.includes("c.y,72,"));
assert(!idx.includes("'grain-granary','grain-farmhouse'"));
assert(inter.includes('layoutCache721'));
console.log('live-faults-v845 ok');
