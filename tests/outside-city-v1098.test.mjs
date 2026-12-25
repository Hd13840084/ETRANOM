import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const idx = fs.readFileSync('index.html', 'utf8');
assert.match(idx, /2026-12-24-outside-reset-clash-v1098/);
assert.match(idx, /outside-city-v996\.js\?v=1098/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1098/);
for (const k of [
  'localSaveHeroEntersWithoutMarker1098:true',
  'signedOutTombstone1098:true',
  'authFallbackForm1098:true',
  'staleBuildSelfUpdate1098:true',
  'singleGrantLongDeadline1098:true',
  'rateLimitCalmRetry1098:true',
  'presenceDeferred1098:true',
  'bridges50:true', 'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1098:true',
  "localStorage.setItem('etranom-signed-out-1098',uid517)",
  'for(let i1052=0;i1052<1;i1052++)',
  'const cap1052=20000',
  'for(let i=0;i<1;i++)',
  'window.__authReady1098=true',
  'setTimeout(()=>startPresence()',
]) assert.ok(idx.includes(k), k);
assert.ok(!idx.includes('for(let i=0;i<5;i++)'), 'signup no longer five attempts');

/* Boot: local hero + posUser, no session, no v1097 marker
   enters instantly; deliberate sign-out tombstone blocks it. */
{
  const start = idx.indexOf('(async function initOnline(){');
  const end = idx.indexOf('hud();drawMini();requestAnimationFrame(frame);', start);
  assert.ok(start > 0 && end > start, 'initOnline segment');
  const seg = idx.slice(start, end);
  async function boot({ tombstone = '', marker = null }) {
    const entered = [];
    const store = new Map();
    if (tombstone) store.set('etranom-signed-out-1098', tombstone);
    if (marker) store.set('etranom-last-account-1097', JSON.stringify(marker));
    const c = {
      console, performance: { now: () => 0 },
      S: { heroCreated: 1, heroName: 'Eron', posUser: 'u1' },
      validHeroName: v => typeof v === 'string' && v.length >= 2,
      cachedSession1030: () => null,
      enterGame: async ses => { entered.push(ses.user.id) },
      enterCached1030: async () => false,
      refreshSession1030: async () => false,
      loadSupabaseClient: async () => ({ auth: { onAuthStateChange() {}, getSession: async () => ({ data: {} }) } }),
      wait1028: () => Promise.resolve(),
      authSay: () => {}, currentUser: null, authBusy482: false,
      document: { body: { classList: { remove() {} } } },
      localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) },
      window: {},
    };
    c.window.window = c.window;
    vm.createContext(c);
    vm.runInContext(seg, c);
    await new Promise(r => setImmediate(r));
    await new Promise(r => setImmediate(r));
    return entered;
  }
  assert.deepEqual(await boot({}), ['u1'], 'local-save hero enters without marker/session');
  assert.deepEqual(await boot({ tombstone: 'u1' }), [], 'signed-out hero never re-enters');
  assert.deepEqual(await boot({ marker: { uid: 'u1', email: 'e@x.com' } }), ['u1'], 'marker path still enters');
}

/* Fallback form: main handler missing -> login and signup
   each send exactly one request, persist session, reload;
   wrong password and transient answers are clear. */
{
  const start = idx.indexOf('<script>/* v1098 independent login/signup rescue');
  const end = idx.indexOf('</script>', start);
  assert.ok(start > 0 && end > start, 'fallback segment');
  const seg = idx.slice(start + 8, end);
  async function fallback({ fetchImpl }) {
    const els = {};
    const el = id => els[id] || (els[id] = {
      value: id === 'authEmail' ? 'e@x.com' : id === 'authPassword' ? 'secret1' : '',
      textContent: '', disabled: false, listeners: {},
      addEventListener(ev, fn) { this.listeners[ev] = fn },
    });
    const store = new Map([['etranom-signed-out-1098', 'u1']]);
    let timerFn = null, reloads = 0;
    const c = {
      console, AbortController, setTimeout: fn => { timerFn = fn; return 0 },
      document: { body: { classList: { remove() {} } }, getElementById: el },
      localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) },
      location: { reload: () => { reloads++ } },
      fetch: fetchImpl, window: {},
    };
    vm.createContext(c);
    vm.runInContext(seg, c);
    timerFn();
    return { els, store, reloads: () => reloads };
  }
  const okFetch = calls => async (url) => {
    calls.push(url);
    return { ok: true, status: 200, json: async () => ({ access_token: 'a', refresh_token: 'r', expires_in: 3600, user: { id: 'u1', email: 'e@x.com' } }) };
  };
  {
    const calls = [];
    const h = await fallback({ fetchImpl: okFetch(calls) });
    await h.els.authCard.listeners.submit({ preventDefault() {} });
    assert.equal(calls.length, 1, 'fallback login one request');
    assert.match(calls[0], /grant_type=password/);
    assert.equal(h.reloads(), 1, 'fallback login reloads into game');
    assert.ok(!h.store.has('etranom-signed-out-1098'), 'tombstone cleared on login');
  }
  {
    const calls = [];
    const h = await fallback({ fetchImpl: okFetch(calls) });
    await h.els.signupBtn.listeners.click();
    assert.equal(calls.length, 1, 'fallback signup one request');
    assert.match(calls[0], /\/auth\/v1\/signup$/);
    assert.equal(h.reloads(), 1, 'fallback signup reloads into game');
  }
  {
    const h = await fallback({ fetchImpl: async () => ({ ok: false, status: 400, json: async () => ({ error_description: 'Invalid login credentials' }) }) });
    await h.els.authCard.listeners.submit({ preventDefault() {} });
    assert.match(h.els.authNote.textContent, /نادرست/);
    assert.equal(h.reloads(), 0);
  }
  {
    const h = await fallback({ fetchImpl: async () => { throw new Error('Failed to fetch') } });
    await h.els.signupBtn.listeners.click();
    assert.match(h.els.authNote.textContent, /سرور پاسخ نداد/);
    assert.equal(h.els.signupBtn.disabled, false, 'signup button released');
  }
}

/* Stale cached HTML on a newer exact link self-updates once. */
{
  const start = idx.indexOf("try{const qv1098=");
  const end = idx.indexOf('/* v1098 stale cached HTML', start);
  assert.ok(start > 0 && end > start);
  const seg = idx.slice(start, end);
  let replaced = null;
  const store = new Map();
  const c = {
    BUILD: '2026-12-24-outside-reset-clash-v1098',
    URLSearchParams, URL,
    location: { search: '?v=2026-12-24-outside-reset-clash-v1099', href: 'https://etranom.pages.dev/?v=2026-12-24-outside-reset-clash-v1099', replace: u => { replaced = String(u) } },
    sessionStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    Date,
  };
  vm.createContext(c);
  vm.runInContext(seg, c);
  assert.match(replaced, /cb=/, 'stale build reloads cache-busted');
  replaced = null;
  vm.runInContext(seg, c);
  assert.equal(replaced, null, 'self-update only once per version');
}

console.log('v1098 login/signup rescue tests pass');
