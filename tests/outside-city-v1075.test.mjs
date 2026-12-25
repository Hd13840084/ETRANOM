import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');
const audit = read('assets/audit-fixes-v776.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1075/);
assert.match(idx, /audit-fixes-v776\.js\?v=1075/,
  'active fresh-start layer cache-busted');
assert.match(idx, /outside-city-v996\.js\?v=1075/);
for (const k of [
  'activeFreshStartDirectWithoutSdk1075:true',
  'freshStartPublishesInvalidation1075:true',
  'freshStartClearsBackupPending1075:true',
  'freshStartFailureKeepsHero1075:true',
  'bridges50:true', 'approvedNew20x5:true',
  'plotsPerDistrict:10', 'extraButton:false',
  'newSql:false', 'richCityV291Applied:false', 'v1075:true'])
  assert.ok(js.includes(k), k);
assert.ok(audit.includes("directRpc1041('etranom_fresh_start_v776'"),
  'fresh start runs directly when SDK has not landed');
assert.ok(audit.includes("localStorage.setItem('etranom-fresh-start-1073'"),
  'active path publishes cross-tab invalidation');

const LOCAL_KEYS = [
  'etranom-ashcity-v118',
  'etranom-ashcity-v118-backup1050',
  'etranom-simple-v1',
  'etranom-pending-claim-1044',
  'etranom-pending-confirm-1062',
  'etranom-pending-confirm-1064:abc',
  'etranom-pending-confirm-1064:def',
];

function mk1075(opts = {}) {
  const store = new Map(LOCAL_KEYS.map(k => [k, 'hero']));
  const calls = [];
  const panels = [];
  let session = opts.session === undefined
    ? { access_token: 'tok', expires_at: Date.now() / 1000 + 3600,
        user: { id: 'u1' } }
    : opts.session;
  const c = {
    console, JSON, Date, Math,
    window: null,
    localStorage: {
      get length() { return store.size; },
      key: i => [...store.keys()][i] ?? null,
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    },
    location: { reload: () => calls.push('reload') },
    currentUser: { id: 'u1' },
    supabase: opts.supabase ?? null,
    presenceChannel: null,
    saveT: 0, cloudSaveTimer: 0,
    saveBackupT1050: 0, saveBackupRaw1050: 'x', saveIdle1048: 0,
    loadOutsidePlots: async () => {},
    openPanel: h => panels.push(h),
    toast: m => { calls.push('toast:' + m); return m; },
    escHtml: v => String(v),
    closeBtn: '<button>بستن</button>',
    save: () => calls.push('save'),
    setTimeout, clearTimeout,
    cachedSession1030: () => session,
    directRpc1041: async (fn, args) => {
      calls.push('direct:' + fn);
      if (opts.onDirect) opts.onDirect(c);
      if (opts.directError) throw opts.directError;
      return { data: null, error: null };
    },
  };
  c.window = c;
  c.window.__freshStartOwner517 = 'u1';
  c.window.__etranomRefresh1030 = async () => {
    calls.push('refresh');
    if (opts.refreshSession) session = opts.refreshSession;
    return true;
  };
  vm.createContext(c);
  vm.runInContext(audit, c);
  return { c, store, calls, panels };
}

const tick = () => new Promise(r => setTimeout(r, 5));

{ /* SDK absent: direct RPC, invalidation, full local clear */
  const { c, store, calls } = mk1075();
  await c.doResetSave();
  assert.deepEqual(calls, [
    'direct:etranom_fresh_start_v776', 'reload']);
  const rec = JSON.parse(store.get('etranom-fresh-start-1073'));
  assert.equal(rec.uid, 'u1');
  assert.ok(rec.at > 0, 'stale tabs invalidated');
  for (const k of LOCAL_KEYS)
    assert.equal(store.has(k), false, k + ' cleared');
  assert.equal(c.window.__etranomFreshStart, true);
  assert.equal(c.window.__instantPending1044, 0);
}

{ /* SDK absent and server fails: hero/local state untouched */
  const { c, store, calls, panels } = mk1075({
    directError: new Error('HTTP 504') });
  await c.doResetSave();
  await tick();
  assert.ok(calls.includes('direct:etranom_fresh_start_v776'));
  assert.ok(!calls.includes('reload'), 'no false-success reload');
  assert.equal(store.has('etranom-fresh-start-1073'), false);
  for (const k of LOCAL_KEYS)
    assert.equal(store.get(k), 'hero', k + ' kept on failure');
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(panels.at(-1).includes('حذف انجام نشد'));
  assert.ok(calls.includes('save'),
    'dirty progress flushes after failed fresh start');
}

{ /* SDK present: same escrow-safe RPC through SDK */
  const rpcCalls = [];
  const { c, store, calls } = mk1075({
    supabase: {
      rpc: async fn => { rpcCalls.push(fn);
        return { data: null, error: null }; },
      removeChannel: async () => {},
    } });
  c.presenceChannel = {};
  await c.doResetSave();
  assert.deepEqual(rpcCalls, ['etranom_fresh_start_v776']);
  assert.ok(!calls.some(x => x.startsWith('direct:')));
  assert.ok(calls.includes('reload'));
  assert.equal(JSON.parse(
    store.get('etranom-fresh-start-1073')).uid, 'u1');
  for (const k of LOCAL_KEYS)
    assert.equal(store.has(k), false, k + ' cleared');
}

{ /* expired token refreshes first, then direct delete */
  const fresh = { access_token: 'tok2',
    expires_at: Date.now() / 1000 + 3600, user: { id: 'u1' } };
  const { c, calls } = mk1075({
    session: { access_token: 'old',
      expires_at: Date.now() / 1000 - 60, user: { id: 'u1' } },
    refreshSession: fresh });
  await c.doResetSave();
  assert.deepEqual(calls, ['refresh',
    'direct:etranom_fresh_start_v776', 'reload']);
}

{ /* another account's session never deletes */
  const { c, store, calls } = mk1075({
    session: { access_token: 'tok',
      expires_at: Date.now() / 1000 + 3600,
      user: { id: 'u2' } } });
  await c.doResetSave();
  await tick();
  assert.ok(!calls.some(x => x.startsWith('direct:')));
  assert.ok(!calls.includes('reload'));
  for (const k of LOCAL_KEYS)
    assert.equal(store.get(k), 'hero', k + ' kept');
}

{ /* account switches during RPC: invalidation published,
     new account's local hero not cleared or reloaded */
  const { c, store, calls } = mk1075({
    onDirect: ctx => { ctx.currentUser = { id: 'u2' }; } });
  await c.doResetSave();
  assert.equal(JSON.parse(
    store.get('etranom-fresh-start-1073')).uid, 'u1',
    'deleted account stale tabs still invalidated');
  assert.ok(!calls.includes('reload'));
  for (const k of LOCAL_KEYS)
    assert.equal(store.get(k), 'hero',
      k + ' belongs to new account, kept');
  assert.equal(c.window.__etranomFreshStart, false);
}

console.log('v1075 active fresh-start direct/invalidation ok');
