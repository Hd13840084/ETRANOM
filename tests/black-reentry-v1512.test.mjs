import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
assert.match(idx,/2026-12-27-etranom-v1515/);
assert.match(main,/BUILD='2026-12-27-etranom-v1515'/);
assert.match(sw,/etranom-assets-v1515/);
assert.match(idx,/settlement-interiors-v721\.js\?v=1515/);
// no unconditional 16-plate settlement preload; LRU cap 4 with src release
assert.doesNotMatch(settle,/Object\.keys\(ROOM16\)\.forEach/);
assert.match(settle,/NO unconditional preload/);
assert.match(settle,/plateOrder1512\.length>4/);
assert.match(settle,/plateCache863\[_old1512\]\.src=''/);
// A* null-path computation time-gated, grid survives failure
assert.match(main,/if\(performance\.now\(\)-\(moveTarget\._pat1508\|\|0\)>400\)\{ \/\* v1512 null-path/);
assert.doesNotMatch(main,/_k1510 in window\.__grid1508/);
// pointermove throttled + light reachability cap
assert.match(main,/__holdMove1512\|\|0\)<90/);
assert.match(main,/_tests1510>=\(light1512\?2:12\)/);
console.log('black-reentry-v1512 ok');
