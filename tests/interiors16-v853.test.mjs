import assert from 'node:assert';
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const idx=read('index.html'),s=read('assets/settlement-interiors-v721.js');
assert(/2026-12-24-[a-z0-9-]+-v86[123]/.test(idx));
assert(idx.includes('settlement-interiors-v721.js?v=863'));
const layout=s.slice(s.indexOf('const LAYOUT16='),s.indexOf('const layoutCache721'));
const ids=[...layout.matchAll(/'((?:grain|root|iron)-[a-z]+)':/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,16,ids.join(','));
assert(s.includes('distinct16v853:true'));
assert(s.includes('perBuildingCounterKeeperGuest:true'));
assert(s.includes('GEO16'));
assert(s.includes('wallPiece'));
assert(!s.includes('id.rug,L.rug.x')); /* v863 shared rug fallback deleted */
console.log('interiors16-v853 ok 16 layouts');
