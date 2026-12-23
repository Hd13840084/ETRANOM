import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert(!idx.includes('monster-frames-v233'),'dead v233 script removed');
assert(!idx.includes('monster-sheet-queue-v254'),'dead v254 script removed');
assert(!fs.existsSync('assets/monster-frames-v233.js'));
assert(!fs.existsSync('assets/monster-sheet-queue-v254.js'));
const v252=fs.readFileSync('assets/monster-frames-v252.js','utf8');
assert(v252.includes('function monsterCategory'),'category kept for v260');
assert(v252.includes('const _drawMonsterFull252=drawMonsterFull'),
  'v239 distinct-body fallback capture kept for v260');
assert(!v252.includes('monsterSheet252'),'dead v252 sheet renderer removed');
assert(!v252.includes('drawMonsterFull=function'),'dead v252 override removed');
const v260=fs.readFileSync('assets/monster-articulated-v260.js','utf8');
assert(v260.includes('drawMonsterFull=function'),'articulated fallback retained');
assert(v260.includes('_drawMonsterFull252(def'),'v260 fallback chain intact');
assert(!v260.includes('_drawMonsterFull260'),'unused capture removed');
const v306=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
assert(v306.includes('articulatedFallbackRetained:true'));
const scripts=[...idx.matchAll(/assets\/[^"]+\.js\?v=3\d\d/g)].length;
assert.equal(scripts,67,'67 scripts');

console.log('dead-layers-v310 ok: v233/v254/v252-renderer removed, fallback kept, 67 scripts');
