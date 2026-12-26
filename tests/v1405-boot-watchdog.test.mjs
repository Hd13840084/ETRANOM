import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /etranom-build" content="2026-12-26-etranom-v1405"/);
assert.match(html, /const BUILD='2026-12-26-etranom-v1405'/);
assert.match(html, /window\.__boot1405=/);
assert.match(html, /enterBounded1404\(s1404\)/);
assert.equal((html.match(/rel="preload" as="image"/g) || []).length, 1,
  'only hero preload remains; competing preloads removed');
assert.doesNotMatch(html, /rel="modulepreload"/);
const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
assert.match(sw, /etranom-assets-v1405/);
assert.doesNotMatch(sw, /e\.waitUntil\(\(async\(\)=>\{\s*\/\* v1404/);
assert.match(sw, /network-first/);
assert.match(sw, /self\.skipWaiting\(\)/);
const early = html.match(/<script>(\/\* v1403 auth1403[\s\S]*?)<\/script>/)[1];
assert.match(early, /boot1405/);
assert.match(early, /setInterval\(bootWatch,500\)/);

function harness(session) {
  const listeners = {};
  const gateClasses = new Set();
  const els = {
    authCard: { addEventListener: (t, fn) => { listeners[t] = fn; } },
    authGate: { classList: {
      contains: c => gateClasses.has(c),
      add: c => gateClasses.add(c),
      remove: c => gateClasses.delete(c),
    } },
    createGate: { classList: { contains: () => false } },
    authNote: { textContent: 'در حال بررسی ورود خودکار…' },
    authEmail: { value: '' },
    authPassword: { value: '' },
    loginBtn: { disabled: false },
    signupBtn: { addEventListener: (t, fn) => { listeners['signup:' + t] = fn; } },
  };
  const store = new Map();
  if (session) store.set('sb-oqqhtctqzffglorurdhg-auth-token', JSON.stringify(session));
  let now = 1000000;
  const timers = [];
  let nextId = 1;
  const ctx = {
    console, AbortController,
    setTimeout: (fn, ms) => { const id = nextId++; timers.push({ id, fn, at: now + ms, iv: 0 }); return id; },
    setInterval: (fn, ms) => { const id = nextId++; timers.push({ id, fn, at: now + ms, iv: ms }); return id; },
    clearTimeout: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    clearInterval: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    Date: { now: () => now },
    document: { getElementById: id => els[id], body: { classList: { remove() {} } } },
    location: { origin: 'https://etranom.pages.dev', reload() {} },
    navigator: {},
    localStorage: {
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    },
    fetch: async () => { throw new Error('no fetch in boot watchdog'); },
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(early, ctx);
  const advance = ms => {
    const end = now + ms;
    for (;;) {
      timers.sort((a, b) => a.at - b.at);
      const t = timers[0];
      if (!t || t.at > end) break;
      timers.shift(); now = t.at;
      if (t.iv) timers.push({ ...t, at: now + t.iv });
      t.fn();
    }
    now = end;
  };
  return { ctx, els, advance, gateClasses };
}

const live = {
  access_token: 'disp1405-access',
  refresh_token: 'disp1405-refresh',
  expires_at: 2000000,
  user: { id: 'disp1405-user', email: 'disp1405@example.com' },
};

// Main never lands: note at 4s, exact release at 12s, email prefilled.
{
  const h = harness(live);
  h.advance(4500);
  assert.match(h.els.authNote.textContent, /نشست ذخیره‌شده پیدا شد/);
  h.advance(8000);
  assert.match(h.els.authNote.textContent, /ورود خودکار در ۱۲ ثانیه کامل نشد/);
  assert.equal(h.els.authEmail.value, 'disp1405@example.com');
  assert.equal(h.ctx.__boot1405.released, true);
}
// REGRESSION live v1404: transient busy grant killed chained watchdog.
// Busy from 1s to 6s must not kill the deadline.
{
  const h = harness(live);
  h.ctx.__authEarlyBusy1403 = true;
  h.advance(6000);
  h.ctx.__authEarlyBusy1403 = false;
  h.advance(7000);
  assert.match(h.els.authNote.textContent, /ورود خودکار در ۱۲ ثانیه کامل نشد/);
}
// REGRESSION: transient hidden gate killed chained watchdog; deadline
// must still fire and re-show the form with the exact reason.
{
  const h = harness(live);
  h.gateClasses.add('hidden');
  h.advance(13000);
  assert.equal(h.gateClasses.has('hidden'), false);
  assert.match(h.els.authNote.textContent, /ورود خودکار در ۱۲ ثانیه کامل نشد/);
}
// Main lands late: drive, and re-drive if first drive did not enter.
{
  const h = harness(live);
  let drove = 0;
  h.advance(2000);
  h.ctx.__enterSaved1404 = () => { drove++; return Promise.resolve(false); };
  h.advance(1000);
  assert.equal(drove, 1);
  h.advance(3500);
  assert.ok(drove >= 2, 're-drive until entry lands');
  h.ctx.__entered1272 = true;
  const before = drove;
  h.advance(3000);
  assert.equal(drove, before, 'no drive after entry');
}
// Expired session: exact reason, not endless auto-login.
{
  const h = harness({ ...live, expires_at: 900 });
  h.advance(4500);
  assert.match(h.els.authNote.textContent, /نشست ذخیره‌شده منقضی شده است/);
}
console.log('v1405 boot watchdog PASS');
