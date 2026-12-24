import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/outside-rich-v223.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('outside-plaza-real-pieces-v864')&&idx.includes('FPS — • v864'));
assert(idx.includes('outside-rich-v223.js?v=864'));
assert(s.includes("ash-city-pieces-masterpiece-v792.webp"));
assert(s.includes('OUT_STALL_CROPS864')&&s.includes('drawPlazaStall864'));
assert(s.includes('drawPlazaFountain864'));
assert(s.includes('each stall depth-sorted at own base'));
assert(s.includes('basin of drawn fountain piece only'));
assert(s.includes('drawn stall counter footprint'));
assert(!s.includes('570,540,250,210'),'wrong wall-gate fountain crop deleted');
assert(!s.includes("['#a84a32','#3d6d8a'"),'procedural stall roofs deleted');
assert(s.includes('realCityPieces:true')&&s.includes('extraButton:false'));
console.log('outside-plaza-real-pieces-v864 ok');
