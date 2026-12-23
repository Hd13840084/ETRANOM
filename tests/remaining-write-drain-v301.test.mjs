import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/remaining-write-drain-v301\.js\?v=301/);
assert.ok(!idx.includes('?v=300'),'stale v300 script cache query remains');
assert.match(idx,/return supabase\.from\('player_profiles'\)\.update/,
  'profile level sync must return its promise so it can be drained');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/remaining-write-drain-v301.js','utf8');
const order=[];
let mailRelease,adminRelease;
const sandbox={console,setTimeout,clearTimeout,window:{},
  toast:()=>order.push('toast'),
  sendMail:()=>new Promise(r=>{
    order.push('mail-start');
    mailRelease=()=>{order.push('mail-end');r()};
  }),
  claimMail:async()=>order.push('claim'),
  adminGrant:()=>new Promise(r=>{
    order.push('admin-start');
    adminRelease=()=>{order.push('admin-end');r()};
  }),
  adminBan:async()=>order.push('ban'),
  createHero:async()=>order.push('create'),
  syncProfileLevel:async()=>order.push('profile-sync'),
  doResetSave:async()=>order.push('delete'),
  signOutAccount:async()=>order.push('signout')};
sandbox.globalThis=sandbox;
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Fresh start must wait for an in-flight mail write, and new
   remaining writes during the transition are blocked. */
const mailP=sandbox.sendMail();
const resetP=sandbox.doResetSave();
await new Promise(r=>setTimeout(r,10));
assert.ok(!order.includes('delete'),
  'fresh start deleted while mail write was in flight');
assert.equal(await sandbox.claimMail('x'),null,
  'mail claim started during fresh start');
assert.equal(await sandbox.createHero(),null,
  'hero creation started during fresh start');
mailRelease();
await Promise.all([mailP,resetP]);
assert.ok(order.indexOf('mail-end')<order.indexOf('delete'),
  'mail write did not settle before delete');

/* Sign-out syncs the profile level first, drains an in-flight
   admin write, and blocks new admin writes meanwhile. */
order.length=0;
const adminP=sandbox.adminGrant('Hero',100);
const outP=sandbox.signOutAccount();
await new Promise(r=>setTimeout(r,10));
assert.ok(order.includes('profile-sync'),
  'profile level was not synced before sign-out');
assert.ok(!order.includes('signout'),
  'sign-out ran while admin write was in flight');
assert.equal(await sandbox.adminBan('Hero',true,''),null,
  'admin ban started during sign-out');
adminRelease();
await Promise.all([adminP,outP]);
assert.ok(order.indexOf('admin-end')<order.indexOf('signout'),
  'admin write did not settle before sign-out');

assert.equal(sandbox.window.__remainingWriteDrain301
  .drainsMailAdminCreateProfile,true);
assert.equal(sandbox.window.__remainingWriteDrain301.newSql,false);
assert.equal(sandbox.window.__remainingWriteDrain301
  .richCityDesignApplied,false);
console.log('remaining-write-drain-v301 ok: mail/admin/create/profile drained and blocked in transition');
