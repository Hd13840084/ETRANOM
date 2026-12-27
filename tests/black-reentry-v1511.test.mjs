import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const drain=fs.readFileSync('assets/sign-out-drain-v300.js','utf8');
// version pinned everywhere
assert.match(idx,/2026-12-27-etranom-v1513/);
assert.match(main,/BUILD='2026-12-27-etranom-v1513'/);
assert.match(idx,/assets\/main\.js\?v=1513/);
// loader backpressure: bounded pool/window, 3ms slices, FPS pause
assert.match(idx,/pool:3,fetchWindow:24/);
assert.match(idx,/nextFetch>=executed1511\+24/);
assert.match(idx,/for\(let k=0;k<3;k\+\+\)pool\.push\(fetchOne\(\)\)/);
assert.match(idx,/_fps1511<30\|\|_gap1511>50\)\?50:0/);
assert.doesNotMatch(idx,/for\(let k=0;k<12;k\+\+\)pool\.push/);
// main retry: same build only, hang watchdog, authReady verify
assert.match(idx,/assets\/main\.js\?v=1513&cb=/);
assert.doesNotMatch(idx,/main\.js\?v=147[01]/);
assert.match(idx,/setTimeout\(\(\)=>\{if\(!window\.__authReady1098&&!window\.__entered1272\)window\.__mainRetry1416\(\)\},7000\)/);
// boot release frees buttons; relogin opens real gate/password
assert.match(idx,/getElementById\('loginBtn'\)\.disabled=false/);
assert.match(idx,/g\.classList\.remove\('hidden'\)/);
assert.match(idx,/getElementById\('authPassword'\)/);
assert.doesNotMatch(idx,/getElementById\('authPass'\)/);
// deploy heal never reloads entered player
assert.match(idx,/deferred-entered/);
// black-screen frame guard + authOpen heal
assert.match(main,/function frame\(now\)\{try\{return frameInner1511\(now\)\}catch\(e1511\)/);
assert.match(main,/paintBoot1236\('ETRANOM — در حال بازیابی صفحه…'\)/);
assert.match(main,/authOpen&&window\.__entered1272&&\$\('authGate'\)\.classList\.contains\('hidden'\)\)authOpen=false/);
// bounded entry flight + sign-out state reset
assert.match(main,/entry timeout/);
assert.match(main,/window\.__entered1272=false;window\.__accountPending1033=null/);
assert.match(drain,/serverWritesBlocked300=false;\s+hardBlock300=false;/);
// service worker: new cache, no precache-all, main network-first
assert.match(sw,/etranom-assets-v1513/);
assert.match(sw,/no precache-all/);
assert.doesNotMatch(sw,/180000/);
assert.match(sw,/main is network-first/);
assert.match(sw,/cache:'no-store'/);
console.log('black-reentry-v1511 ok');
