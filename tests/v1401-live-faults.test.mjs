import assert from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';

const idx = readFileSync('index.html', 'utf8');
const city = readFileSync('assets/city-interiors-v848.js', 'utf8');
const settle = readFileSync('assets/settlement-interiors-v721.js', 'utf8');
const danger = readFileSync('assets/danger-separate-v1161.js', 'utf8');
const sw = readFileSync('sw.js', 'utf8');

// build + cache busting
assert(idx.includes("BUILD='2026-12-26-etranom-v1401'"));
assert(idx.includes("register('sw.js?v=1401'"));
assert(sw.includes("etranom-assets-v1401"));
assert(sw.includes('npc-ash-v1370.webp?v=1378'), 'NPC sheet precached');
assert(sw.includes('world-kit-v1401.webp?v=1401'), 'kit precached');

// NPC atomicity: no old 19x160 fallback in any interior/city NPC path
for (const [name, src] of [['index', idx], ['city', city], ['settle', settle]])
  assert(!src.includes('cols:19,cell:160'), name + ' old NPC fallback remains');
assert(idx.includes('__npcSheets1401'), 'shared NPC sheets');
assert(danger.includes('__npcSheets1401'), 'danger shares decoded sheets');
assert(!idx.includes('Math.abs(nx)/132'), 'constant walk phase remains');
assert(!danger.includes('Math.abs(nx)/132'), 'constant walk phase remains');
assert(settle.includes('if(body)label'), 'settlement label gated on body');

// brown strip / FPS backdrop: direct plate, mirrored margins, no flat/ext
assert(!city.includes('__ext1386'), 'ext backdrop remains');
assert(!city.includes("x.fillStyle='#2a1c12'"), 'flat margin fill remains');
assert(city.includes('mirrored real pixels'), 'mirrored margins');

// collision: doorway lane only + bottom bands solid + props on open floor
assert(!city.includes('py>1510&&Math.abs(px-L.exit[0])<96'), 'wide bypass remains');
assert(city.includes('py>1408&&(px<430||px>978)'), 'bottom bands solid');
assert(!city.includes("1212,1510"), 'prop on east structure remains');
assert(!city.includes("196,1240"), 'prop inside furniture remains');

// clean atlas + unified CELL rects
assert(existsSync('assets/world-kit-v1401.webp'));
for (const p of ['assets/world-ash-v1392.js', 'assets/world-settlements-v1398.js',
  'assets/world-region1-v1399.js', 'assets/world-region1-areas-v1400.js',
  'assets/city-interiors-v848.js']) {
  const src = readFileSync(p, 'utf8');
  assert(src.includes('world-kit-v1401.webp?v=1401'), p + ' atlas ref');
  assert(!src.includes('[940,812'), p + ' empty CELL rect remains');
}
console.log('v1401 live-faults test passed');
