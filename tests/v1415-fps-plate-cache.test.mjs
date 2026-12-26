import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../assets/main-v1415.js', import.meta.url), 'utf8');
const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

assert.match(html, /etranom-build" content="2026-12-26-etranom-v1415"/);
assert.match(main, /const BUILD='2026-12-26-etranom-v1415'/);
assert.match(html, /<script src="assets\/main-v1415\.js\?v=1415"/);
assert.ok(!fs.existsSync(new URL('../assets/main-v1414.js', import.meta.url)), 'old main removed');
assert.match(sw, /assets\/main-v1415\.js\?v=1415/);
assert.equal((html.match(/data-module1241=/g) || []).length, 249);

// ROOT REGRESSION: live v1407 released at 12s 'main-executing' with
// mainLoadedAt set = main aborted before auth-ready. Cause: TDZ —
// __npcSheets1401 referenced settlementNpcAnim 20 lines before its
// const declaration (since v1401), throwing on every load.
const decl = main.indexOf('const settlementNpcAnim=');
const use = main.indexOf('window.__npcSheets1401=');
assert.ok(decl > 0 && use > decl, 'settlementNpcAnim declared before __npcSheets1401 use');
assert.equal((main.match(/const settlementNpcAnim=/g) || []).length, 1, 'single declaration');

// Runtime-error capture + exact immediate release, never silent 12s.
assert.match(html, /mainRuntimeError/);
assert.match(html, /main-runtime-error/);
assert.match(html, /بخش اصلی بازی خطا داد/);
// Noncritical plate warming deferred until after entry/create.
assert.match(main, /warmStartAt/);
assert.doesNotMatch(main, /^startWarm\(\);/m);

// Main + inline scripts compile.
new vm.Script(main);
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert.ok(inline.length >= 10);
for (const code of inline) new vm.Script(code);

// EXECUTE main top-level in a stub DOM: auth-ready must be reached
// fast (<2s). The v1407 TDZ threw here at line 1131 before auth-ready.
function el() {
  return { style: {}, dataset: {}, children: [],
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    addEventListener() {}, removeEventListener() {},
    appendChild(c) { return c; }, remove() {},
    querySelector: () => el(), querySelectorAll: () => [],
    getBoundingClientRect: () => ({ x: 0, y: 0, width: 412, height: 915, left: 0, top: 0, right: 412, bottom: 915 }),
    getContext: () => ctx, setAttribute() {}, getAttribute: () => null,
    textContent: '', innerHTML: '', value: '', width: 412, height: 915, focus() {}, click() {} };
}
const ctx = new Proxy({ canvas: { width: 412, height: 915 } }, {
  get: (t, p) => p in t ? t[p]
    : p === 'measureText' ? () => ({ width: 10 })
    : (p === 'createLinearGradient' || p === 'createRadialGradient') ? () => ({ addColorStop() {} })
    : p === 'getImageData' ? () => ({ data: new Uint8ClampedArray(4) })
    : () => {},
  set: () => true });
const els = {}; const store = new Map();
const sandbox = { console, performance, Date, Math, JSON, Promise,
  setTimeout: () => 0, setInterval: () => 0, clearTimeout() {}, clearInterval() {},
  requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  innerWidth: 412, innerHeight: 915, devicePixelRatio: 2,
  location: { origin: 'https://etranom.pages.dev', search: '', href: 'https://etranom.pages.dev/', reload() {} },
  navigator: { userAgent: 'harness', onLine: true },
  localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
  sessionStorage: { getItem: k => store.get('s' + k) ?? null, setItem: (k, v) => store.set('s' + k, String(v)), removeItem: k => store.delete('s' + k) },
  fetch: async () => { throw new Error('offline harness'); },
  Image: class { constructor() { this.naturalWidth = 0; this.complete = false; } decode() { return Promise.resolve(); } },
  Audio: class { play() { return Promise.resolve(); } },
  URL, URLSearchParams, AbortController, TextEncoder, TextDecoder, atob, btoa,
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  getComputedStyle: () => ({}), addEventListener() {}, removeEventListener() {},
  document: { getElementById: id => els[id] || (els[id] = el()),
    querySelector: () => el(), querySelectorAll: () => [], createElement: () => el(),
    body: el(), documentElement: el(), addEventListener() {},
    readyState: 'interactive', hidden: false, visibilityState: 'visible',
    fonts: { load() {}, ready: Promise.resolve() } } };
sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.self = sandbox;
sandbox.__boot1409 = {};
vm.createContext(sandbox);
const t0 = Date.now();
vm.runInContext(main, sandbox, { filename: 'main-v1415.js' });
const execMs = Date.now() - t0;
assert.equal(sandbox.__authReady1098, true, 'auth-ready reached');
assert.ok(sandbox.__boot1409.authReadyAt >= 0, 'authReadyAt marker');
assert.ok(sandbox.__boot1409.initOnlineAt >= 0, 'initOnlineAt marker');
assert.ok(sandbox.__boot1409.mainExecEndAt >= 0, 'mainExecEndAt marker');
assert.ok(execMs < 2000, 'main top-level exec <2s: ' + execMs + 'ms');
assert.equal(typeof sandbox.__enterSaved1404, 'function', 'watchdog drive exposed');
assert.equal(typeof sandbox.__authMain1403, 'function', 'auth owner exposed');

// v1415 cold first-load: watchdog must not give up at 12s while main/entry progresses.
assert.match(html, /bootDeadline1409=bootT0\+12000/);
assert.match(html, /bootDeadline1409\+=6000/);
assert.match(html, /Date\.now\(\)-bootT0<36000/);
assert.match(html, /extensions1409/);
assert.match(html, /__bootWatch1409/);
assert.doesNotMatch(html, /setTimeout\(\(\)=>\{clearInterval\(bootIv\);bootRelease\(\)\},12000\)/);
console.log('v1415 entry preserved mainExecMs=' + execMs);
assert.match(html,/delayAfterEntryMs:0/);
assert.match(html,/performance\.now\(\)-sliceStart>8/);
assert.doesNotMatch(html,/sliceStart>1\.2/);
assert.match(html,/for\(let k=0;k<12;k\+\+\)pool\.push\(fetchOne\(\)\)/);
assert.match(main,/setTimeout\(startWarm,15000\)/);
assert.match(main,/__frameCost1415/);
console.log('v1415 fps loader-fast PASS');

// v1415 raster root: sustained collapse budget + backdrop cache.
assert.match(main, /perfEma1121<20\)return 320000/);
assert.match(main, /floor=large\?\.22:\.30/);
assert.match(main, /__frameCost1415/);
assert.match(main, /canvasW=cv\.width/);
const interiors = fs.readFileSync(new URL('../assets/city-interiors-v848.js', import.meta.url), 'utf8');
new vm.Script(interiors);
assert.match(interiors, /function paintBack862/);
assert.match(interiors, /_backCache1414/);
assert.match(interiors, /imageSmoothingEnabled=false/);
assert.match(html, /city-interiors-v848\.js\?v=1415/);
console.log('v1415 fps raster PASS');
assert.match(main, /function paintPlateView1415/);
assert.match(main, /_plateCache1415/);
assert.match(main, /__frameCost1415/);
console.log('v1415 plate cache PASS');
