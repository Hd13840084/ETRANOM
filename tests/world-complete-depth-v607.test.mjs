import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),env=fs.readFileSync('assets/env-props-v235.js','utf8'),liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(idx,/etranom-build\" content=\"2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=623'),'stale cache');
assert.match(env,/v604 boss rooms get sparse themed depth entities/);
assert.match(env,/v605 interior prop footprints/);
assert.match(liv,/v606 dead v227 flat-photo region renderer deleted/);
assert.ok(!liv.includes('drawPlateView(photo,cam,sz.w,sz.h'),'flat region photo renderer remains');
assert.match(liv,/v607 world completeness counts/);assert.match(liv,/dangerAreas:.*\*5/);assert.match(liv,/outsidePlots:1000/);
console.log('guest-errands-v7\d\d ok');
