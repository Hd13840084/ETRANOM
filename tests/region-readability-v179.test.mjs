import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-monster-body-place-pill-v180'"), 'build v180 (v179 features kept)');
// one monster-point source shared by interact scan and drawing, on the walking path
assert.ok(html.includes('const MOB_POINTS=[[1024,980],[620,1260],[1428,1260]]'), 'mob points on path');
assert.equal(html.split('MOB_POINTS.forEach').length - 1, 2, 'draw + interact share MOB_POINTS');
assert.ok(!html.includes('[[1024,760],[560,1080],[1488,1080]]'), 'old far mob points gone');
// no permanent big label over the hero in regions; place + level range live in the HUD
assert.ok(!html.includes('label(hero.x,hero.y-190'), 'no label covering hero');
assert.ok(html.includes("v179 place+levels in HUD"), 'place and levels in minimap HUD');
assert.ok(html.includes('v179 golden marker'), 'golden hero marker in regions');
// monsters big, ringed and always named with rank + level
assert.ok(html.includes('v179 big named monster'), 'big named monster');
assert.ok(html.includes("rgba(255,90,90,.75)"), 'red monster ring');
assert.ok(html.includes('my-108'), 'monster nameplate above monster');
// smaller gate markers, label only when near
assert.ok(html.includes('v179 smaller gate marker'), 'smaller gate marker');
console.log('region-readability-v179 ok: hero marker, big named monsters on path, HUD place/levels, smaller gate labels');
