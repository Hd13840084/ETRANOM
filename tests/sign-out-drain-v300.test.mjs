import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/sign-out-drain-v300\.js\?v=301/);
assert.ok(!idx.includes('?v=300'),'stale v300 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/sign-out-drain-v300.js','utf8');
const order=[];
let rpcRelease,resetRelease;
const sandbox={console,setTimeout,clearTimeout,window:{},
  cloudSaveTimer:123,
  saveCloudNow:async()=>{order.push('save')},
  scheduleCloudSave:()=>{order.push('schedule')},
  wearSync:()=>{order.push('wear')},
  mktRpc:()=>new Promise(r=>{
    order.push('mkt-start');
    rpcRelease=()=>{order.push('mkt-end');r({})};
  }),
  doResetSave:()=>new Promise(r=>{
    order.push('delete-start');
    resetRelease=()=>{order.push('delete-end');r()};
  }),
  signOutAccount:async()=>{
    await sandbox.saveCloudNow();
    order.push('signout');
  }};
sandbox.window.__syncFlush297={
  flush:()=>order.push('flush-mirrors'),
  drain:async()=>{order.push('drain-syncs')}};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* A server action already in flight must settle, pending mirrors
   must flush and a final save must land before sign-out runs.
   New server actions and autosave scheduling during sign-out are
   dropped, not queued. */
const rpcP=sandbox.mktRpc();
const outP=sandbox.signOutAccount();
await new Promise(r=>setTimeout(r,10));
assert.ok(!order.includes('signout'),
  'sign-out ran while a server action was still in flight');
assert.equal(await sandbox.mktRpc(),null,
  'server action started during sign-out');
sandbox.scheduleCloudSave();
assert.ok(!order.includes('schedule'),
  'autosave scheduled during sign-out');
rpcRelease();
await Promise.all([rpcP,outP]);
assert.deepEqual(order,[
  'mkt-start','flush-mirrors','drain-syncs','mkt-end',
  'save','flush-mirrors','drain-syncs','save','signout']);

/* After the final save the hard block drops later writes until
   the reload, including mirror syncs. */
const after=order.length;
await sandbox.saveCloudNow();
sandbox.wearSync();
assert.equal(await sandbox.mktRpc(),null);
assert.equal(order.length,after,'write escaped the sign-out hard block');

/* Sign-out during a fresh-start delete must not flush mirrors
   (that could resurrect deleted rows); it delegates to the
   original, whose own mutual exclusion refuses it. */
const order2=[];
const sandbox2={console,setTimeout,clearTimeout,window:{},
  cloudSaveTimer:null,
  saveCloudNow:async()=>{order2.push('save')},
  scheduleCloudSave:()=>{order2.push('schedule')},
  doResetSave:()=>new Promise(r=>{
    order2.push('delete-start');
    resetRelease=()=>{order2.push('delete-end');r()};
  }),
  signOutAccount:async()=>{order2.push('signout-refused')}};
sandbox2.window.__syncFlush297={
  flush:()=>order2.push('flush-mirrors'),
  drain:async()=>{order2.push('drain-syncs')}};
sandbox2.globalThis=sandbox2;
vm.createContext(sandbox2);
vm.runInContext(src,sandbox2);
const resetP=sandbox2.doResetSave();
await sandbox2.signOutAccount();
assert.deepEqual(order2,['delete-start','signout-refused'],
  'sign-out flushed mirrors during fresh-start delete');
resetRelease();
await resetP;

assert.equal(sandbox.window.__signOutDrain300.flushesPendingMirrors,true);
assert.equal(sandbox.window.__signOutDrain300.drainsInFlightWrites,true);
assert.equal(sandbox.window.__signOutDrain300.finalSaveBeforeSignOut,true);
assert.equal(sandbox.window.__signOutDrain300.newSql,false);
assert.equal(sandbox.window.__signOutDrain300.richCityDesignApplied,false);
console.log('sign-out-drain-v300 ok: flush+drain+final save before sign-out, hard block after');
