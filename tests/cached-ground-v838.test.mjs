import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const reg=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
const out=fs.readFileSync('assets/cached-ground-v838.js','utf8');
assert(idx.includes("BUILD='2026-12-24-cached-ground-v838'"));
assert(idx.includes('assets/cached-ground-v838.js?v=838'));
assert(idx.includes('assets/region-masterpiece-v809.js?v=838'));
// region ground cached once, blit 1:1, bounded LRU
assert(reg.includes('groundCache')&&reg.includes('cachedGround(img)'));
assert(reg.includes('while(groundCache.size>3)'));
assert(!reg.includes('ix0/SX'),'no per-frame plate rescale');
// outside chunk cache, water/entities untouched
assert(out.includes('CH=1024')&&out.includes('cache.size>6'));
assert(out.includes('origGround')&&out.includes('origRoads'));
assert(out.includes('waterAnimated:true'));
assert(!out.includes('solidAt'),'collision untouched');
console.log('cached-ground-v838 ok');
