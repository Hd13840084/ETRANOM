import assert from 'node:assert';import fs from 'node:fs';
const js=fs.readFileSync('assets/fps-fountain-fix-v264.js','utf8');
assert.match(js,/drawBuildingFallback/);
assert.match(js,/cityB&&!plateReady\(cityBuildingsAtlas\)/);
assert.match(js,/settleB&&!plateReady\(settlementBuildingsAtlas\)/);
assert.match(fs.readFileSync('index.html','utf8'),/cache-city-fix-v268/);
console.log('cache-city-fix-v268 ok');
