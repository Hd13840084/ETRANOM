import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),f=fs.readFileSync('assets/fps-ground-monster-v236.js','utf8');
assert(idx.includes('fps-ground-monster-v236')&&idx.includes('fps-ground-monster-v236.js?v=236'));
assert(f.includes('_bandCache')&&f.includes('ph16'),'band frame cache');
assert(f.includes('monsterAtlas(1)'),'region1 atlas preload');
assert(f.includes('_entrancePack'),'visible entrance pack');
assert(f.includes('__fpsReport'));
console.log('fps-ground-monster-v236 ok');
