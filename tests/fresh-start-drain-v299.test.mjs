import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/fresh-start-drain-v299\.js\?v=301/);
assert.ok(!idx.includes('?v=298'),'stale v298 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/fresh-start-drain-v299.js','utf8');
const order=[];
let saveRelease,resetMode='success';
const sandbox={console,setTimeout,clearTimeout,window:{},
  cloudSaveTimer:123,
  saveCloudNow:()=>new Promise(r=>{
    order.push('save-start');
    saveRelease=()=>{order.push('save-end');r()};
  }),
  scheduleCloudSave:()=>{order.push('schedule')},
  wearSync:()=>{order.push('wear')},
  mktRpc:async()=>{order.push('mkt');return{}},
  doResetSave:async()=>{
    order.push('delete');
    if(resetMode==='success')sandbox.window.__etranomFreshStart=true;
    else sandbox.window.__etranomFreshStart=false;
  },
  signOutAccount:async()=>{order.push('signout')}};
sandbox.window.__syncFlush297={
  cancel:()=>order.push('cancel-pending'),
  drain:async()=>{order.push('drain-syncs')}};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* A save already in flight must settle before the delete runs, and
   writes attempted during the delete are dropped, not queued. */
const saveP=sandbox.saveCloudNow();
const resetP=sandbox.doResetSave();
await new Promise(r=>setTimeout(r,10));
assert.ok(!order.includes('delete'),
  'delete ran while a cloud save was still in flight');
await sandbox.saveCloudNow();
sandbox.wearSync();
sandbox.scheduleCloudSave();
assert.equal(await sandbox.mktRpc(),null,
  'server action started during fresh-start delete');
saveRelease();
await Promise.all([saveP,resetP]);
assert.deepEqual(order.slice(0,4),
  ['save-start','cancel-pending','drain-syncs','save-end']);
assert.equal(order.at(-1),'delete');
assert.ok(!order.includes('wear'),'mirror sync ran during delete');
assert.ok(!order.includes('schedule'),'autosave scheduled during delete');
assert.ok(!order.includes('mkt'),'market RPC ran during delete');

/* After a successful delete writes stay blocked until reload. */
await sandbox.saveCloudNow();
assert.equal(order.filter(x=>x==='save-start').length,1,
  'write unblocked after successful fresh start');

/* A failed delete lifts the block so play can continue. */
sandbox.window.__etranomFreshStart=false;
resetMode='fail';
/* simulate the failure path on a fresh context state by resetting
   through a second delete attempt after manual unblock check: the
   wrapper only unblocks when the flag is clear at finally time. */
const order2=order.length;
await sandbox.doResetSave();
assert.equal(order.at(-1),'delete');
sandbox.saveCloudNow();
assert.ok(order.slice(order2).includes('save-start'),
  'writes stayed blocked after a failed delete');
saveRelease();

assert.equal(sandbox.window.__freshStartDrain299.drainsInFlightWrites,true);
assert.equal(sandbox.window.__freshStartDrain299.cancelsPendingSyncs,true);
assert.equal(sandbox.window.__freshStartDrain299.newSql,false);
assert.equal(sandbox.window.__freshStartDrain299.richCityDesignApplied,false);
console.log('fresh-start-drain-v299 ok: drain before delete, writes blocked, failure unblocks');
