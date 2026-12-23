import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/sync-coalesce-v296\.js\?v=301/);
assert.ok(!idx.includes('?v=296'),'stale v295 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/sync-coalesce-v296.js','utf8');
let wear=0,companion=0,mission=0;
const sandbox={console,setTimeout,clearTimeout,window:{},
  wearSync:()=>{wear++},
  companionSync:()=>{companion++},
  missionSync:()=>{mission++}};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* A burst of battle-round wear syncs collapses to one call. */
for(let i=0;i<20;i++)sandbox.wearSync();
sandbox.companionSync();sandbox.companionSync();
sandbox.missionSync();
assert.equal(wear,0,'wear sync fired during the burst');
await new Promise(r=>setTimeout(r,8600));
assert.equal(wear,1,'wear burst was not coalesced to one RPC');
assert.equal(companion,1,'companion burst was not coalesced');
assert.equal(mission,1,'mission sync did not fire once');

assert.equal(sandbox.window.__syncCoalesce296.newSql,false);
assert.equal(sandbox.window.__syncCoalesce296.richCityDesignApplied,false);
console.log('sync-coalesce-v296 ok: wear/companion/mission bursts collapse to one trailing RPC');
