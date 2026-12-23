import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/cloud-save-queue-v298\.js\?v=301/);
assert.ok(!idx.includes('?v=298'),'stale v298 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/cloud-save-queue-v298.js','utf8');
let saves=0,maxConcurrent=0,concurrent=0,timerCleared=0;
const sandbox={console,setTimeout,clearTimeout:()=>{timerCleared++},window:{},
  cloudSaveTimer:123,
  saveCloudNow:async()=>{
    concurrent++;maxConcurrent=Math.max(maxConcurrent,concurrent);
    await new Promise(r=>setTimeout(r,20));
    saves++;concurrent--;
  }};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Five requests during one running save collapse into one trailing
   save; no two saves ever run together; every caller resolves. */
const calls=[sandbox.saveCloudNow(),sandbox.saveCloudNow(),
  sandbox.saveCloudNow(),sandbox.saveCloudNow(),sandbox.saveCloudNow()];
assert.equal(timerCleared,1,'manual save did not clear autosave timer');
await Promise.all(calls);
assert.equal(saves,2,'concurrent requests did not coalesce to one trailing save');
assert.equal(maxConcurrent,1,'cloud saves ran concurrently');

/* A later request saves again normally. */
await sandbox.saveCloudNow();
assert.equal(saves,3,'later save did not run');

assert.equal(sandbox.window.__cloudSaveQueue298.serialized,true);
assert.equal(sandbox.window.__cloudSaveQueue298.trailingSaveCoalesced,true);
assert.equal(sandbox.window.__cloudSaveQueue298.newSql,false);
assert.equal(sandbox.window.__cloudSaveQueue298.richCityDesignApplied,false);
console.log('cloud-save-queue-v298 ok: serialized, one trailing save, timer cleared');
