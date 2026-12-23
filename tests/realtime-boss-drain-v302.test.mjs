import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-realtime-boss-drain-v302/);
assert.match(idx,/assets\/realtime-boss-drain-v302\.js\?v=302/);
assert.ok(!idx.includes('?v=301'),'stale v301 script cache query remains');
assert.match(idx,/return presenceChannel\.send/,
  'group broadcast must return its promise so it can be drained');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert.match(living,/__recordBossVictory302\(mob\)/,
  'boss-room victory must go through the tracked recorder');

const src=fs.readFileSync('assets/realtime-boss-drain-v302.js','utf8');
const order=[];
let bossRelease,presenceRelease;
const sandbox={console,setTimeout,clearTimeout,window:{},
  toast:()=>order.push('toast'),
  supabase:{rpc:(name,args)=>new Promise(r=>{
    order.push('boss-start:'+name+':'+args.p_region);
    bossRelease=()=>{order.push('boss-end');r({data:null,error:null})};
  })},
  currentUser:{id:'u1'},
  trackPresence:()=>new Promise(r=>{
    order.push('presence-start');
    presenceRelease=()=>{order.push('presence-end');r()};
  }),
  sendChat:async()=>order.push('chat'),
  grpSend:async()=>order.push('group'),
  doResetSave:async()=>order.push('delete'),
  signOutAccount:async()=>order.push('signout')};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Fresh start must wait for an in-flight boss victory, and new
   realtime/boss writes during the transition are blocked. */
const bossP=sandbox.window.__recordBossVictory302(
  {bossRoom:{r:3,zi:2,kind:'boss'}});
const resetP=sandbox.doResetSave();
await new Promise(r=>setTimeout(r,10));
assert.ok(!order.includes('delete'),
  'fresh start deleted while boss victory was in flight');
assert.equal(await sandbox.window.__recordBossVictory302(
  {bossRoom:{r:1,zi:1,kind:'mini'}}),null,
  'boss victory started during fresh start');
assert.equal(await sandbox.sendChat(),null,
  'chat started during fresh start');
assert.equal(await sandbox.grpSend('party','invite','x'),null,
  'group broadcast started during fresh start');
bossRelease();
await Promise.all([bossP,resetP]);
assert.ok(order.indexOf('boss-end')<order.indexOf('delete'),
  'boss victory did not settle before delete');

/* Sign-out drains an in-flight presence track and blocks new
   presence tracking meanwhile. */
order.length=0;
const presP=sandbox.trackPresence(true);
const outP=sandbox.signOutAccount();
await new Promise(r=>setTimeout(r,10));
assert.ok(!order.includes('signout'),
  'sign-out ran while presence track was in flight');
assert.equal(await sandbox.trackPresence(true),null,
  'presence track started during sign-out');
presenceRelease();
await Promise.all([presP,outP]);
assert.ok(order.indexOf('presence-end')<order.indexOf('signout'),
  'presence track did not settle before sign-out');

assert.equal(sandbox.window.__realtimeBossDrain302
  .drainsBossVictoryPresenceChatGroup,true);
assert.equal(sandbox.window.__realtimeBossDrain302.newSql,false);
assert.equal(sandbox.window.__realtimeBossDrain302
  .richCityDesignApplied,false);
console.log('realtime-boss-drain-v302 ok: boss/presence/chat/group drained and blocked in transition');
