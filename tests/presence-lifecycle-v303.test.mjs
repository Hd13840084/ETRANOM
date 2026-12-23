import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-presence-lifecycle-v303/);
assert.match(idx,/assets\/presence-lifecycle-v303\.js\?v=303/);
assert.ok(!idx.includes('?v=302'),'stale v302 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/presence-lifecycle-v303.js','utf8');
const order=[];
const intervals=new Map();
let nextInterval=1;
let innerStart=async()=>{};
const sandbox={console,setTimeout,clearTimeout,window:{},
  setInterval:(fn,ms)=>{const id=nextInterval++;
    intervals.set(id,{fn,ms});return id},
  clearInterval:id=>intervals.delete(id),
  toast:m=>order.push('toast:'+m),
  currentUser:{id:'u1'},
  presenceChannel:{id:'chan1'},
  remotePlayers:new Map([['x',{}]]),
  supabase:{removeChannel:async ch=>order.push('remove:'+ch.id)},
  trackPresence:async()=>order.push('track'),
  sendChat:async()=>order.push('chat'),
  grpSend:async()=>order.push('group'),
  startPresence:()=>innerStart(),
  doResetSave:async()=>order.push('delete-failed'),
  signOutAccount:async()=>order.push('signout')};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);
const heartbeats=()=>[...intervals.values()].filter(i=>i.ms===30000);

/* Before presence starts, realtime sends are blocked. */
assert.equal(await sandbox.sendChat(),null);
assert.equal(await sandbox.grpSend('party','invite','x'),null);
assert.equal(await sandbox.trackPresence(true),null);
assert.ok(order.some(o=>o.startsWith('toast:')),
  'blocked chat must tell the player');
assert.ok(!order.includes('chat')&&!order.includes('group'));

/* Concurrent starts coalesce into one inner start, one heartbeat. */
let starts=0,releaseStart;
innerStart=()=>{starts++;sandbox.presenceChannel={id:'chan'+starts};
  return new Promise(r=>{releaseStart=()=>{
    sandbox.setInterval(()=>{},30000);r()}})};
const p1=sandbox.startPresence();
const p2=sandbox.startPresence();
assert.equal(p1,p2,'concurrent starts were not coalesced');
releaseStart();
await p1;
assert.equal(starts,1,'inner startPresence ran more than once');
assert.equal(heartbeats().length,1,'expected exactly one heartbeat');
await sandbox.sendChat();
assert.ok(order.includes('chat'),'chat blocked while presence active');

/* Re-entry replaces the heartbeat instead of stacking a second one. */
innerStart=async()=>{starts++;sandbox.presenceChannel={id:'chan'+starts};
  sandbox.setInterval(()=>{},30000)};
await sandbox.startPresence();
assert.equal(heartbeats().length,1,
  're-entry stacked a second heartbeat interval');

/* Sign-out stops presence: heartbeat gone, channel and remote
   players dropped, sends blocked again. */
await sandbox.signOutAccount();
assert.equal(heartbeats().length,0,'heartbeat survived sign-out');
assert.equal(sandbox.presenceChannel,null);
assert.equal(sandbox.remotePlayers.size,0);
order.length=0;
assert.equal(await sandbox.sendChat(),null);
assert.ok(!order.includes('chat'),'chat fired after sign-out');

/* A failed fresh start (inner returns instead of reloading)
   restores presence with a fresh heartbeat. */
sandbox.currentUser={id:'u1'};
await sandbox.startPresence();
assert.equal(heartbeats().length,1);
await sandbox.doResetSave();
assert.ok(order.includes('delete-failed'));
assert.equal(heartbeats().length,1,
  'failed fresh start did not restore the heartbeat');
order.length=0;
await sandbox.sendChat();
assert.ok(order.includes('chat'),
  'chat stayed blocked after failed fresh start');

/* Account changing mid-start drops the stale channel. */
let releaseStale;
innerStart=()=>{sandbox.presenceChannel={id:'stale'};
  return new Promise(r=>{releaseStale=()=>{
    sandbox.setInterval(()=>{},30000);r()}})};
const staleP=sandbox.startPresence();
sandbox.currentUser={id:'u2'};
releaseStale();
await staleP;
assert.ok(order.includes('remove:stale'),
  'stale presence channel was not removed');
assert.equal(sandbox.presenceChannel,null);
assert.equal(heartbeats().length,0,'stale heartbeat survived');
order.length=0;
assert.equal(await sandbox.grpSend('party','invite','x'),null);
assert.ok(!order.includes('group'),
  'group broadcast fired on a stale channel');

assert.equal(sandbox.window.__presenceLifecycle303.singleHeartbeat,true);
assert.equal(sandbox.window.__presenceLifecycle303.newSql,false);
assert.equal(sandbox.window.__presenceLifecycle303
  .richCityDesignApplied,false);
console.log('presence-lifecycle-v303 ok: one heartbeat, coalesced start, stopped/stale presence blocked, failed fresh start restores');
