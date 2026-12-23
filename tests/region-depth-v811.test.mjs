import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
assert(s.includes('content="2026-12-24-region-depth-v811"'));
assert(s.includes("BUILD='2026-12-24-region-depth-v811'"));
assert(s.includes('assets/region-masterpiece-v809.js?v=811'));
assert(j.includes('depthCutGatesTents:true'));
assert(j.includes('depthPiecesHub:9')&&j.includes('depthPiecesZone:7'));
assert(j.includes("x.clip('evenodd')")); /* doorway opening clear */
assert(j.includes('doorwayOpeningClear:true'));
assert(j.includes('heroReadableBehind:true'));
assert(j.includes('drawDepth(regionPlateFor(scene'));
assert(j.includes("drawDepth(regionPlateFor('z'+b.r+'_'+b.zi,'high'),'zone')"));
assert(j.includes('richCityV291Applied:false'));
assert(j.includes('interiorV721Applied:true'));
assert(j.includes('newSql:false')&&j.includes('extraButton:false'));
console.log('region-depth-v811 ok');
