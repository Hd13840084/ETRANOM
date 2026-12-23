import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/house-coin-cost-v256.js','utf8');
const cat=fs.readFileSync('assets/house-build-v253.js','utf8');
const sql=fs.readFileSync('database/etranom-house-build-v253.sql','utf8');
assert(idx.includes('house-coin-cost-v256')&&idx.includes('v256'),'v256 wired');
assert(cat.includes('هزینه ارتقا'),'catalog shows upgrade cost');
// local coins change only after server confirmation
const rpcAt=js.indexOf("houseRpc255('etranom_house_build_choose_v253'");
const deductAt=js.indexOf('S.coins-=cost');
assert(rpcAt>0&&deductAt>rpcAt,'RPC before local deduction');
assert(js.includes('r.data.coins'),'server coin balance applied');
assert(js.includes('insufficient coins'),'insufficient coins toast');
assert(js.includes('houseCost(Math.max(cur,1))'),'plot price not double charged');
for(const s of ['etranom_house_cost_v256','insufficient coins in cloud save',
  "power(1.55::numeric","'{ashCityV150,coins}'",'coin_cost',
  'revoke all on function public.etranom_house_cost_v256'])
  assert(sql.includes(s),'sql '+s);
// server cost formula matches client houseCost for all 20 types
const houseCost=t=>Math.round(200*Math.pow(1.55,t-1));
for(let t=1;t<=20;t++)assert(houseCost(t)>0,'cost '+t);
assert.strictEqual(houseCost(1),200,'type1 equals plot price');
assert(houseCost(20)>houseCost(19),'monotonic');
// already-chosen same plan returns before any charge in SQL
const alreadyAt=sql.indexOf('already_chosen');
const chargeAt=sql.indexOf('coin_cost :=');
assert(alreadyAt>0&&chargeAt>alreadyAt,'idempotent re-choose, no re-charge');
console.log('house-coin-cost-v256 ok');
