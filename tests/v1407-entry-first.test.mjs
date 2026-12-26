import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const main = fs.readFileSync(new URL('../assets/main-v1407.js', import.meta.url), 'utf8');
const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

// Slim no-store document; heavy main external + cacheable.
assert.ok(Buffer.byteLength(html) < 220000, 'index slim: ' + Buffer.byteLength(html));
assert.ok(Buffer.byteLength(main) > 400000, 'main external: ' + Buffer.byteLength(main));
assert.match(html, /etranom-build" content="2026-12-26-etranom-v1407"/);
assert.match(main, /const BUILD='2026-12-26-etranom-v1407'/);
assert.doesNotMatch(html, /const BUILD=/, 'no inline main left in document');
assert.match(html, /<link rel="preload" as="script" href="assets\/main-v1407\.js\?v=1407"/);
assert.match(html, /<script src="assets\/main-v1407\.js\?v=1407"/);
// Critical auth inline BEFORE the main script tag: grant never waits main/modules.
assert.ok(html.indexOf('__authEarly1403') < html.indexOf('<script src="assets/main-v1407.js'),
  'critical auth owner executes before main');
// Hero preload deferred until after entry.
assert.doesNotMatch(html, /rel="preload" as="image"/);
// Timing markers across document/auth/main/loader/SW.
for (const k of ['authScriptAt','mainLoadedAt','mainErrorAt','enteredAt','releasedAt','swRegisteredAt','loaderStartAt','loaderDoneAt'])
  assert.ok(html.includes(k), 'marker ' + k);
for (const k of ['mainExecStartAt','mainExecEndAt','authReadyAt','initOnlineAt'])
  assert.ok(main.includes(k), 'main marker ' + k);
assert.match(html, /window\.__boot1407=/);
assert.match(html, /بخش اصلی بازی بارگذاری نشد/);
// Modules unchanged count, loader force-cache.
assert.equal((html.match(/data-module1241=/g) || []).length, 248);
assert.match(html, /fetch\(src,\{cache:'force-cache'\}\)/);
// SW: versioned JS cache-first, unversioned network-first, precache main.
assert.match(sw, /etranom-assets-v1406/ /* cache name kept: new SW must not delete cached main/modules */);
assert.match(sw, /cache-first/);
assert.match(sw, /assets\\\/main-/);
assert.doesNotMatch(sw, /Modules: network-first/);
// Main + every inline script compile.
new vm.Script(main);
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert.ok(inline.length >= 10);
for (const code of inline) new vm.Script(code);

// Entry-first: animation + 248 modules wait for entry/create.
assert.match(html, /data-anim1407=/);
assert.doesNotMatch(html, /<script src="assets\/animation-frames/);
assert.match(html, /loaderGateAt/);
assert.match(html, /waitEntry1407/);
assert.match(sw, /45000/);
assert.match(main, /setTimeout\(r,900\)/);
// Watchdog harness: main never lands -> exact release at 12s, email ready.
const early = html.match(/<script>(\/\* v1403 auth1403[\s\S]*?)<\/script>/)[1];
function harness(session) {
  const listeners = {}; const gateClasses = new Set();
  const els = {
    authCard: { addEventListener: (t, fn) => { listeners[t] = fn; } },
    authGate: { classList: { contains: c => gateClasses.has(c),
      add: c => gateClasses.add(c), remove: c => gateClasses.delete(c) } },
    createGate: { classList: { contains: () => false } },
    authNote: { textContent: 'در حال بررسی ورود خودکار…' },
    authEmail: { value: '' }, authPassword: { value: '' },
    loginBtn: { disabled: false },
    signupBtn: { addEventListener: (t, fn) => { listeners['signup:' + t] = fn; } },
  };
  const store = new Map();
  if (session) store.set('sb-oqqhtctqzffglorurdhg-auth-token', JSON.stringify(session));
  let now = 1000000; const timers = []; let nextId = 1;
  const ctx = { console, AbortController,
    setTimeout: (fn, ms) => { const id = nextId++; timers.push({ id, fn, at: now + ms, iv: 0 }); return id; },
    setInterval: (fn, ms) => { const id = nextId++; timers.push({ id, fn, at: now + ms, iv: ms }); return id; },
    clearTimeout: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    clearInterval: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    Date: { now: () => now }, performance: { now: () => now - 1000000 },
    document: { getElementById: id => els[id], readyState: 'interactive',
      body: { classList: { remove() {} } } },
    location: { origin: 'https://etranom.pages.dev', reload() {} },
    navigator: {},
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    fetch: async () => { throw new Error('no fetch in boot watchdog'); },
  };
  ctx.window = ctx; vm.createContext(ctx); vm.runInContext(early, ctx);
  const advance = ms => { const end = now + ms;
    for (;;) { timers.sort((a, b) => a.at - b.at); const t = timers[0];
      if (!t || t.at > end) break; timers.shift(); now = t.at;
      if (t.iv) timers.push({ ...t, at: now + t.iv }); t.fn(); }
    now = end; };
  return { ctx, els, advance, gateClasses };
}
const live = { access_token: 'disp1407-access', refresh_token: 'disp1407-refresh',
  expires_at: 2000000, user: { id: 'disp1407-user', email: 'disp1407@example.com' } };
{
  const h = harness(live);
  assert.equal(h.ctx.__boot1407.version, 'v1407');
  h.advance(4500);
  assert.match(h.els.authNote.textContent, /نشست ذخیره‌شده پیدا شد/);
  h.advance(8000);
  assert.match(h.els.authNote.textContent, /ورود خودکار در ۱۲ ثانیه کامل نشد/);
  assert.equal(h.els.authEmail.value, 'disp1407@example.com');
  assert.equal(h.ctx.__boot1407.released, true);
  assert.ok(h.ctx.__boot1407.releasedAt >= 12000);
}
// Main lands: drive + entered marker, no release.
{
  const h = harness(live); let drove = 0;
  h.advance(1000);
  h.ctx.__enterSaved1404 = () => { drove++; h.ctx.__entered1272 = true; return Promise.resolve(true); };
  h.advance(1000);
  assert.equal(drove, 1);
  h.advance(12000);
  assert.equal(h.ctx.__boot1407.released, false);
  assert.ok(h.ctx.__boot1407.enteredAt > 0);
}
// Main script load error: exact reason at deadline.
{
  const h = harness(live);
  h.ctx.__boot1407.mainErrorAt = 500;
  h.advance(12500);
  assert.match(h.els.authNote.textContent, /بخش اصلی بازی بارگذاری نشد/);
}
console.log('v1407 entry first PASS index=' + Buffer.byteLength(html) + ' main=' + Buffer.byteLength(main));
