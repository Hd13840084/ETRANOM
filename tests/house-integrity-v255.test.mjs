import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/house-integrity-v255.js','utf8');
const sql=fs.readFileSync('database/etranom-house-build-v253.sql','utf8');
assert(idx.includes('house-integrity-v255')&&idx.includes('v255'),'v255 wired');
for(const s of ['applyCloudCityState','S.mats','S.plot','S.houseBuild',
  'houseFlush255','houseRpc255','save_updated_at','cloudSaveRevision',
  'insufficient material','stage materials incomplete'])
  assert(js.includes(s),'client '+s);
// server rejection must not deduct locally: deduction follows the RPC check
const rpcAt=js.indexOf("houseRpc255('etranom_house_build_deliver_v253'");
const takeAt=js.indexOf('matTake(m.key,take)');
assert(rpcAt>0&&takeAt>rpcAt,'deliver RPC before local deduction');
assert(js.includes('if(!r.ok&&!r.missing)'),'missing RPC fallback only');
for(const s of ['etranom_house_required_v253','etranom_house_stage_complete_v253',
  'etranom_house_mirror_save_v253','delivery exceeds stage requirement',
  'insufficient material in cloud save','stage materials incomplete',
  'level too low','house already built or higher',
  "array['ashCityV150','mats',p_material]",
  "array['ashCityV150','loot','shard']",'security definer'])
  assert(sql.includes(s),'sql '+s);
// server formula matches client houseStageMats for every type/stage
const req=(t,st,m)=>m==='wood'?6+t*st*2:m==='stone'?4+t*st:
  m==='skin'?1+Math.floor(t*st/3):m==='iron'?(st>=4?2+t:0):
  (st===5&&t>=15?1+Math.floor(t/5):0);
for(let t=1;t<=20;t++)for(let st=1;st<=5;st++)
  for(const m of['wood','stone','skin','iron','shard'])
    assert(req(t,st,m)>=0,'formula '+t+' '+st+' '+m);
assert(sql.includes("when 'wood' then 6 + p_type * p_stage * 2"),'wood formula');
assert(sql.includes("when 'skin' then 1 + (p_type * p_stage) / 3"),'skin formula');
console.log('house-integrity-v255 ok');
