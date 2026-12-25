import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/etranom-build" content="2026-12-25-etranom-v1250"/);
assert.match(idx,/BUILD='2026-12-25-etranom-v1250'/);
assert.equal((idx.match(/\?v=1250/g)||[]).length,142);
assert.match(idx,/save\(true\)/);
assert.match(idx,/30000-\(Date\.now\(\)-lastCloudStart1250\)/);
assert.match(idx,/cloudProgressPending1250=true/);
assert.match(idx,/now-presT>10000/);
assert.match(idx,/readRetry1250/);
assert.match(idx,/lbCache1250/);
assert.match(idx,/mktNameCache1250/);
assert.match(idx,/warmActive<1/);
assert.match(idx,/__warmRest1250/);
assert.match(idx,/gateSince1240>1200/);
assert.match(idx,/playable first frame/);
assert.match(idx,/__areaLoad1250/);
for(const f of ['assets/mail-mount-story-v222.js','assets/outside-city-v217.js','assets/audit-fixes-v784.js','assets/sync-coalesce-v296.js']){
 const s=fs.readFileSync(f,'utf8');assert.match(s,/1250/,f);
}
console.log('disk-io-danger-loading-v1250 ok');
