import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /etranom-build" content="2026-12-26-etranom-v1403"/);
assert.match(html, /const BUILD='2026-12-26-etranom-v1403'/);
const early = html.match(/<script>(\/\* v1403 auth1403[\s\S]*?)<\/script>/)[1];
assert.match(html, /window\.__authMain1403=signup=>authAction\(signup\)/);
assert.match(html, /if\(!window\.__authEarly1403\)\{\$\('authCard'\)\.addEventListener\('submit'/);
assert.doesNotMatch(html, /با حساب بازی خودت وارد شو یا حساب تازه بساز\.';if\(!f\|\|f\.__fallback1098\)/);

function harness(fetchImpl) {
  const listeners = {};
  const els = {
    authCard: { addEventListener: (t, fn) => { listeners[t] = fn; } },
    authNote: { textContent: '' },
    authEmail: { value: 'disp1403@example.com' },
    authPassword: { value: 'secret1403' },
    loginBtn: { disabled: false },
    signupBtn: { addEventListener: (t, fn) => { listeners['signup:' + t] = fn; } },
  };
  const store = new Map();
  const ctx = {
    console, setTimeout, clearTimeout, AbortController,
    document: { getElementById: id => els[id], body: { classList: { remove() {} } } },
    location: { origin: 'https://etranom.pages.dev', reloads: 0, reload() { this.reloads++; } },
    localStorage: {
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    },
    fetch: fetchImpl,
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(early, ctx);
  return { ctx, els, listeners, store };
}

// Early submit before main lands: native reload prevented, wrong password exact.
{
  let prevented = 0;
  const h = harness(async () => ({ ok: false, status: 400, headers: { get: () => '1' },
    json: async () => ({ code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' }) }));
  await h.listeners.submit({ preventDefault: () => prevented++ });
  assert.equal(prevented, 1);
  assert.equal(h.els.authNote.textContent, 'ایمیل یا رمز عبور نادرست است.');
  assert.equal(h.ctx.location.reloads, 0);
}
// Correct login: session persisted + readback verified, one reload.
{
  const h = harness(async () => ({ ok: true, status: 200, headers: { get: () => '1' },
    json: async () => ({ access_token: 'tok', refresh_token: 'ref', expires_in: 3600, user: { id: 'uid-1', email: 'disp1403@example.com' } }) }));
  await h.listeners.submit({ preventDefault() {} });
  const ses = JSON.parse(h.store.get('sb-oqqhtctqzffglorurdhg-auth-token'));
  assert.equal(ses.user.id, 'uid-1');
  assert.equal(h.ctx.location.reloads, 1);
}
// Main landed: early owner delegates, no second grant.
{
  let grants = 0, delegated = null;
  const h = harness(async () => { grants++; throw new Error('must not grant'); });
  h.ctx.__authMain1403 = signup => { delegated = signup; };
  await h.listeners.submit({ preventDefault() {} });
  assert.equal(delegated, false);
  assert.equal(grants, 0);
}
console.log('v1403 auth single-owner PASS');
