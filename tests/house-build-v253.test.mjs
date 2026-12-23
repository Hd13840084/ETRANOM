import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/house-build-v253.js','utf8');
const sql=fs.readFileSync('database/etranom-house-build-v253.sql','utf8');
assert(idx.includes('house-build-v253')&&idx.includes('v253'),'v253 wired');
for(const s of ['deliverHouseMats253','buildHouseStage253','showCarpenter',
  'etranom_house_build_choose_v253','etranom_house_build_deliver_v253',
  'etranom_house_build_finish_v253','تحویل تدریجی','مرحله'])
  assert(js.includes(s),'client '+s);
assert(!js.includes('S.plot={district:d,plot:p,type:1}'),'claim must not grant finished cabin');
assert(js.includes('type:0'),'claimed plot starts unbuilt');
for(const s of ['etranom_house_builds_v253','etranom_house_deliveries_v253',
  'finish current build first','wrong stage','security definer',
  'grant execute','revoke all'])
  assert(sql.includes(s),'sql '+s);
console.log('house-build-v253 ok');
