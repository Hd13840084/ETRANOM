import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/server-action-lock-v294\.js\?v=301/);
assert.ok(!idx.includes('?v=296'),'stale v295 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/server-action-lock-v294.js','utf8');
let saves=0,houseCalls=0,deliverCalls=0,releaseRpc,releaseDeliver;
const sandbox={console,setTimeout,window:{},mktBusy:false,
  toast(){},
  saveCloudNow:async()=>{saves++;return 'saved'},
  houseRpc255:async()=>{houseCalls++;
    await new Promise(r=>{releaseRpc=r});return{ok:true}},
  outsideRpc:async()=>({ok:true}),
  chooseHouseType253:async()=>{return 'chosen'},
  chooseHouseType:null,
  deliverHouseMats253:async()=>{deliverCalls++;
    await new Promise(r=>{releaseDeliver=r});return 'delivered'},
  buildHouseStage253:async()=>{return 'built'},
  buildHouseStage:null};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Autosave during a house RPC waits, then saves fresh state once. */
const rpc=sandbox.houseRpc255('etranom_house_build_deliver_v253',{});
const save1=sandbox.saveCloudNow();
const save2=sandbox.saveCloudNow();
await new Promise(r=>setTimeout(r,250));
assert.equal(saves,0,'cloud save raced a running house RPC');
releaseRpc();
assert.equal((await rpc).ok,true);
assert.equal(await save1,'saved');
assert.equal(await save2,'saved');
assert.equal(saves,1,'waiting saves were not deduplicated');

/* Autosave during a market trade waits for mktBusy to clear. */
sandbox.mktBusy=true;
const save3=sandbox.saveCloudNow();
await new Promise(r=>setTimeout(r,250));
assert.equal(saves,1,'cloud save raced a running market trade');
sandbox.mktBusy=false;
assert.equal(await save3,'saved');
assert.equal(saves,2);

/* House double tap: only one deliver sequence runs. */
const first=sandbox.deliverHouseMats253(2,9);
const second=sandbox.deliverHouseMats253(2,9);
assert.equal(await second,undefined);
assert.equal(deliverCalls,1,'deliver double tap ran two sequences');
releaseDeliver();
assert.equal(await first,'delivered');
assert.equal(await sandbox.chooseHouseType253(2,9,1),'chosen',
  'house guard did not reset');

assert.equal(sandbox.window.__serverActionLock294.newSql,false);
assert.equal(sandbox.window.__serverActionLock294.richCityDesignApplied,false);
console.log('server-action-lock-v294 ok: save waits for market/house RPC, house double-tap guard');
