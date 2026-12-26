import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /etranom-build" content="2026-12-26-etranom-v1404"/);
assert.match(html, /const BUILD='2026-12-26-etranom-v1404'/);
assert.match(html, /window\.__enterSaved1404=/);
assert.match(html, /async function enterBounded1404/);
assert.match(html, /for\(let i=0;i<6;i\+\+\) \/\* v1404 boot1404 lease wait bounded 3s/);
assert.match(html, /const delays=\[0,4000\] \/\* v1404 boot1404/);
const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
assert.match(sw, /etranom-assets-v1404/);
assert.match(sw, /setTimeout\(r,20000\)/);
assert.match(sw, /i\+=4/);
const early = html.match(/<script>(\/\* v1403 auth1403[\s\S]*?)<\/script>/)[1];
assert.match(early, /boot1404/);
assert.match(early, /12000/);

function harness(session) {
  const listeners = {};
  const els = {
    authCard: { addEventListener: (t, fn) => { listeners[t] = fn; } },
    authGate: { classList: { contains: () => false } },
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
  const ctx = {
    console, AbortController,
    setTimeout: (fn, ms) => { timers.push({ fn, at: now + ms }); return timers.length; },
    clearTimeout: () => {},
    Date: { now: () => now },
    document: { getElementById: id => els[id], body: { classList: { remove() {} } } },
    location: { origin: 'https://etranom.pages.dev', reload() {} },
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
      timers.shift(); now = t.at; t.fn();
    }
    now = end;
  };
  return { ctx, els, advance };
}

const live = { access_token: 'tok', refresh_token: 'ref', expires_at: 2000000, user: { id: 'uid-1', email: 'disp1404@example.com' } };

// Main never lands: deadline releases form with exact reason, email prefilled, never stuck.
{
  const h = harness(live);
  h.advance(4500);
  assert.match(h.els.authNote.textContent, /نشست ذخیره‌شده پیدا شد/);
  h.advance(9000);
  assert.match(h.els.authNote.textContent, /ورود خودکار کامل نشد؛ بخش اصلی بازی در ۱۲ ثانیه آماده نشد/);
  assert.equal(h.els.authEmail.value, 'disp1404@example.com');
}
// Main lands late: watchdog drives saved session into entry exactly once.
{
  const h = harness(live);
  let drove = 0;
  h.advance(2000);
  h.ctx.__enterSaved1404 = () => { drove++; return Promise.resolve(true); };
  h.advance(1000);
  assert.equal(drove, 1);
  h.advance(3000);
  assert.equal(drove, 1);
}
// Expired session: exact reason, not endless auto-login.
{
  const h = harness({ ...live, expires_at: 900 });
  h.advance(4500);
  assert.match(h.els.authNote.textContent, /نشست ذخیره‌شده منقضی شده است/);
}
console.log('v1404 boot watchdog PASS');
