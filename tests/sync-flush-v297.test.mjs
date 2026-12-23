import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/sync-coalesce-v296\.js\?v=301/);
assert.ok(!idx.includes('?v=296'),'stale v296 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/sync-coalesce-v296.js','utf8');
let wear=0,deep=0,ach=0,pagehide=null;
const sandbox={console,setTimeout,clearTimeout,window:{},
  addEventListener:(ev,fn)=>{if(ev==='pagehide')pagehide=fn},
  wearSync:()=>{wear++},deepSync:()=>{deep++},achSync:()=>{ach++}};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Victory bursts collapse; nothing fires during the burst. */
for(let i=0;i<30;i++){sandbox.achSync();sandbox.deepSync()}
sandbox.wearSync();sandbox.wearSync();
assert.equal(ach+deep+wear,0,'mirror sync fired during burst');
assert.equal(typeof pagehide,'function','pagehide flush not registered');

/* Closing the tab flushes each pending mirror exactly once. */
pagehide();
assert.equal(ach,1,'ach burst not flushed once');
assert.equal(deep,1,'deep burst not flushed once');
assert.equal(wear,1,'wear burst not flushed once');
pagehide();
assert.equal(ach+deep+wear,3,'second pagehide re-fired mirrors');

assert.equal(sandbox.window.__syncFlush297.deepAchCoalesced,true);
assert.equal(sandbox.window.__syncFlush297.pagehideFlush,true);
assert.equal(sandbox.window.__syncFlush297.newSql,false);
assert.equal(sandbox.window.__syncFlush297.richCityDesignApplied,false);
console.log('sync-flush-v297 ok: deep/ach bursts coalesce, pagehide flushes once');
