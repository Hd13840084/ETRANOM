import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { onRequest } from '../functions/sb/[[path]].js';

const idx = fs.readFileSync('index.html', 'utf8');
assert.match(idx, /2026-12-24-outside-reset-clash-v1099/);
assert.match(idx, /outside-city-v996\.js\?v=1099/);
for (const k of [
  'sameOriginProxy1099:true','proxyFirst1099:true',
  'directFallbackDefinitiveOnly1099:true','sessionKeyPreserved1099:true',
  'knownHeroAllSaveKeys1099:true','signedOutManualProxyLogin1099:true',
  'authRetryCapped1099:true','authErrorsClassified1099:true',
  'bridges50:true','approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false','richCityV291Applied:false','v1099:true',
  "const SUPABASE_URL=location.origin+'/sb'",
  "storageKey:'sb-'+SUPABASE_PROJECT_REF+'-auth-token'",
  'createClient(SUPABASE_DIRECT_URL',
]) assert.ok(idx.includes(k), k);
assert.ok(!idx.includes('سرور شلوغ است؛ قهرمان و سکه‌ات سالم است. خودکار دوباره تلاش می‌کنم'), 'generic endless busy retry gone');

/* Pages Function proxy: exact upstream, allowlist only. */
{
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts) => {
    calls.push({ url: String(url), opts });
    return new Response(JSON.stringify({ ok: true }), {
      status: 201,
      headers: { 'content-type': 'application/json', 'x-secret': 'no', 'retry-after': '3' },
    });
  };
  try {
    const req = new Request('https://etranom.pages.dev/sb/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: 'pub', authorization: 'Bearer t', 'content-type': 'application/json', cookie: 'secret', prefer: 'return=representation' },
      body: JSON.stringify({ email: 'e@x.com', password: 'secret1' }),
    });
    const res = await onRequest({ request: req, params: { path: ['auth', 'v1', 'token'] } });
    assert.equal(res.status, 201);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.equal(res.headers.get('x-etranom-proxy'), '1');
    assert.equal(res.headers.get('x-secret'), null);
    assert.equal(res.headers.get('retry-after'), '3');
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://oqqhtctqzffglorurdhg.supabase.co/auth/v1/token?grant_type=password');
    assert.equal(calls[0].opts.headers.get('apikey'), 'pub');
    assert.equal(calls[0].opts.headers.get('authorization'), 'Bearer t');
    assert.equal(calls[0].opts.headers.get('prefer'), 'return=representation');
    assert.equal(calls[0].opts.headers.get('cookie'), null);

    for (const [path, method, status] of [
      [['storage', 'v1', 'object'], 'GET', 404],
      [['auth', 'v1', '..'], 'GET', 400],
      [['auth', 'v1', 'a/b'], 'GET', 400],
      [['rest', 'v1', 'rpc', 'fn'], 'TRACE', 405],
    ]) {
      const request = method === 'TRACE' ? { method, url: 'https://etranom.pages.dev/sb/x', headers: new Headers() } : new Request('https://etranom.pages.dev/sb/x', { method });
      const r = await onRequest({ request, params: { path } });
      assert.equal(r.status, status, path.join('/'));
      assert.equal(r.headers.get('cache-control'), 'no-store');
    }
    assert.equal(calls.length, 1, 'rejected paths never reach upstream');
    const opt = await onRequest({ request: new Request('https://etranom.pages.dev/sb/auth/v1/token', { method: 'OPTIONS' }), params: { path: ['auth', 'v1', 'token'] } });
    assert.equal(opt.status, 204);
    assert.equal(calls.length, 1, 'OPTIONS answered locally');
  } finally { globalThis.fetch = realFetch; }
}

/* Client fetch: proxy first, direct only if function definitively absent. */
{
  const start = idx.indexOf('function httpError1099');
  const end = idx.indexOf('function cachedSession1030', start);
  assert.ok(start > 0 && end > start);
  const seg = idx.slice(start, end);
  const resp = (status, proxy) => ({
    status, ok: status < 300,
    headers: { get: n => n === 'x-etranom-proxy' && proxy ? '1' : null },
    json: async () => ({ ok: true }), text: async () => '{}',
  });
  async function run(queue, url) {
    const calls = [];
    const c = {
      console, AbortController, setTimeout, clearTimeout, window: {},
      SUPABASE_DIRECT_URL: 'https://oqqhtctqzffglorurdhg.supabase.co',
      SUPABASE_URL: 'https://etranom.pages.dev/sb',
      fetch: async u => { calls.push(String(u)); const q = queue.shift(); if (q instanceof Error) throw q; return q; },
    };
    vm.createContext(c);
    vm.runInContext(seg, c);
    let error = null, result = null;
    try { result = await c.fetch1030(url, { method: 'POST', body: '{}' }); } catch (e) { error = e; }
    return { calls, result, error };
  }
  let r = await run([resp(404, false), resp(200, false)], 'https://etranom.pages.dev/sb/auth/v1/token?grant_type=password');
  assert.deepEqual(r.calls, [
    'https://etranom.pages.dev/sb/auth/v1/token?grant_type=password',
    'https://oqqhtctqzffglorurdhg.supabase.co/auth/v1/token?grant_type=password',
  ], 'definitive proxy absence falls back direct');
  r = await run([resp(502, true)], 'https://etranom.pages.dev/sb/auth/v1/signup');
  assert.equal(r.calls.length, 1, 'proxy upstream 502 never resent direct');
  assert.equal(r.result.status, 502);
  r = await run([new Error('Failed to fetch')], 'https://etranom.pages.dev/sb/rest/v1/rpc/fn');
  assert.equal(r.calls.length, 1, 'ambiguous network failure never resent direct');
  assert.ok(r.error);
  r = await run([resp(200, true)], 'https://oqqhtctqzffglorurdhg.supabase.co/rest/v1/player_profiles?select=*');
  assert.deepEqual(r.calls, ['https://etranom.pages.dev/sb/rest/v1/player_profiles?select=*'], 'SDK direct REST rewritten to proxy');
}

/* Known hero: hero-bearing historical copy beats hero-less newest copy;
   boot enters with marker but no posUser; tombstone blocks. */
{
  const start = idx.indexOf('try{let o=null,best1099=-1;');
  const end = idx.indexOf('if(o){for(const k of', start);
  assert.ok(start > 0 && end > start, 'local save selection segment');
  const seg = idx.slice(start, end);
  const store = new Map([
    ['etranom-ashcity-v118', JSON.stringify({ heroCreated: 1, heroName: 'Eron', posUser: 'u1', savedAt1046: 10 })],
    ['etranom-simple-v1', JSON.stringify({ lv: 2, coins: 254, savedAt1046: 999 })],
    ['etranom-save-old', JSON.stringify({ state: { heroCreated: 1, heroName: 'Old', posUser: 'u0', savedAt1046: 5 } })],
  ]);
  const c = { localStorage: {
    get length() { return store.size; },
    key: i => [...store.keys()][i],
    getItem: k => store.get(k) ?? null,
  } };
  vm.createContext(c);
  vm.runInContext(seg + ';globalThis.__picked=o;}catch(e){}', c);
  assert.equal(c.__picked.posUser, 'u1', 'hero copy wins over hero-less newer simple copy');

  const bootStart = idx.indexOf('(async function initOnline(){');
  const bootEnd = idx.indexOf('hud();drawMini();requestAnimationFrame(frame);', bootStart);
  const bootSeg = idx.slice(bootStart, bootEnd);
  async function boot({ tombstone = '' }) {
    const entered = [], store2 = new Map([
      ['etranom-last-account-1097', JSON.stringify({ uid: 'u1', email: 'e@x.com' })],
    ]);
    if (tombstone) store2.set('etranom-signed-out-1098', tombstone);
    const cc = {
      console, performance: { now: () => 0 },
      S: { heroCreated: 1, heroName: 'Eron', posUser: '' },
      validHeroName: v => typeof v === 'string' && v.length >= 2,
      cachedSession1030: () => null,
      enterGame: async ses => { entered.push(ses.user.id) },
      enterCached1030: async () => false, refreshSession1030: async () => false,
      loadSupabaseClient: async () => ({ auth: { onAuthStateChange() {}, getSession: async () => ({ data: {} }) } }),
      wait1028: () => Promise.resolve(), authSay: () => {}, currentUser: null, authBusy482: false,
      document: { body: { classList: { remove() {} } } },
      localStorage: { getItem: k => store2.get(k) ?? null, setItem: (k, v) => store2.set(k, v), removeItem: k => store2.delete(k) },
      window: {},
    };
    vm.createContext(cc);
    vm.runInContext(bootSeg, cc);
    await new Promise(r => setImmediate(r)); await new Promise(r => setImmediate(r));
    return { entered, posUser: cc.S.posUser };
  }
  assert.deepEqual(await boot({}), { entered: ['u1'], posUser: 'u1' }, 'marker + hero without posUser enters');
  assert.deepEqual((await boot({ tombstone: 'u1' })).entered, [], 'tombstone blocks auto-entry');
}

/* Fallback form uses proxy, classifies wrong password / 429 / 5xx / network. */
{
  const start = idx.indexOf('<script>/* v1098 independent login/signup rescue');
  const end = idx.indexOf('</script>', start);
  const seg = idx.slice(start + 8, end);
  async function fallback(fetchImpl) {
    const els = {};
    const el = id => els[id] || (els[id] = {
      value: id === 'authEmail' ? 'e@x.com' : id === 'authPassword' ? 'secret1' : '',
      textContent: '', disabled: false, listeners: {},
      addEventListener(ev, fn) { this.listeners[ev] = fn; },
    });
    const store = new Map(); let timerFn = null, reloads = 0;
    const c = {
      console, AbortController, setTimeout: fn => { timerFn = fn; return 0; },
      document: { body: { classList: { remove() {} } }, getElementById: el },
      localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) },
      location: { origin: 'https://etranom.pages.dev', reload: () => { reloads++; } },
      fetch: fetchImpl, window: {},
    };
    vm.createContext(c); vm.runInContext(seg, c); timerFn();
    return { els, store, reloads: () => reloads };
  }
  const calls = [];
  let h = await fallback(async url => {
    calls.push(String(url));
    return { ok: true, status: 200, headers: { get: () => '1' }, json: async () => ({ access_token: 'a', refresh_token: 'r', expires_in: 3600, user: { id: 'u1' } }) };
  });
  await h.els.authCard.listeners.submit({ preventDefault() {} });
  assert.deepEqual(calls, ['https://etranom.pages.dev/sb/auth/v1/token?grant_type=password']);
  assert.ok(h.store.has('sb-oqqhtctqzffglorurdhg-auth-token'), 'exact session key preserved');
  assert.equal(h.reloads(), 1);

  for (const [impl, pattern] of [
    [async () => ({ ok: false, status: 400, headers: { get: () => '1' }, json: async () => ({ error_description: 'Invalid login credentials' }) }), /نادرست/],
    [async () => ({ ok: false, status: 429, headers: { get: () => '1' }, json: async () => ({ message: 'rate limit' }) }), /۳۰ ثانیه/],
    [async () => ({ ok: false, status: 503, headers: { get: () => '1' }, json: async () => ({ message: 'down' }) }), /موقتاً خطا/],
    [async () => { throw new Error('Failed to fetch'); }, /اتصال به مسیر ورود/],
  ]) {
    h = await fallback(impl);
    await h.els.signupBtn.listeners.click();
    assert.match(h.els.authNote.textContent, pattern);
    assert.equal(h.els.signupBtn.disabled, false, 'form usable after error');
  }
}

console.log('v1099 same-origin login/signup proxy tests pass');
