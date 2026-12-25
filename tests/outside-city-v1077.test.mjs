import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');
const audit = read('assets/audit-fixes-v776.js');
const presence = read('assets/presence-lifecycle-v303.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1077/);
assert.match(idx, /audit-fixes-v776\.js\?v=1077/);
assert.match(idx, /outside-city-v996\.js\?v=1077/);
assert.match(idx, /presence-lifecycle-v303\.js\?v=1077/);
for (const k of [
  'ambiguousFreshStartReconciled1077:true',
  'unknownFreshStartKeepsSaveBlocked1077:true',
  'freshStartPendingSurvivesReload1077:true',
  'unknownFreshStartPresenceStopped1077:true',
  'coinsOnce1077:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1077:true'])
  assert.ok(js.includes(k), k);
assert.ok(audit.includes('ambiguousFreshStartReconciled1077:true'));
assert.ok(presence.includes(
  'unknownFreshStartPresenceStopped1077:true'));
assert.ok(idx.includes('etranom-fresh-start-pending-1077'));
assert.ok(!idx.includes('etranom_fresh_start_v178'));

const resetSrc = idx.match(
  /async function doResetSave\(\)\{[\s\S]*?\n(?=const keys=)/)[0];
const wrapSrc = js.slice(js.indexOf('/* v1072 cross-tab'),
  js.indexOf('/* v1073 cross-tab'));
const guardSrc = js.slice(
  js.indexOf('/* v1077 fresh-start pending'),
  js.indexOf('window.__v1077='));
const tick = () => new Promise(r => setTimeout(r, 5));

function mk1077(opts = {}) {
  const store = new Map([
    ['etranom-ashcity-v118', 'hero'],
    ['etranom-ashcity-v118-backup1050', 'hero'],
    ['etranom-pending-confirm-1064:abc', 'x'],
  ]);
  const calls = [];
  const rpcQueue = [...(opts.rpcQueue || [null])];
  let coreReads = 0;
  const c = {
    console, JSON, Date, Math, Promise, Set, Map,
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
    profileName: 'Eron',
    presenceChannel: { id: 'ch' },
    remotePlayers: new Map(),
    saveT: 0, cloudSaveTimer: 0,
    saveBackupT1050: 0, saveBackupRaw1050: 'x', saveIdle1048: 0,
    cancelIdleCallback: () => {},
    setTimeout: (fn, ms, ...a) =>
      setTimeout(fn, ms >= 250 ? 0 : ms, ...a),
    clearTimeout,
    setInterval: () => 1, clearInterval: () => {},
    openPanel: h => calls.push('panel:' + h),
    toast: m => { calls.push('toast:' + m); return m; },
    escHtml: v => String(v),
    closeBtn: '<button>بستن</button>',
    save: () => calls.push('save'),
    loadOutsidePlots: async () => {},
    cachedSession1030: () => ({
      access_token: 'tok',
      expires_at: Date.now() / 1000 + 3600,
      user: { id: 'u1' } }),
    directRpc1041: async fn => {
      calls.push('direct:' + fn); return { data: null, error: null }; },
    directRows1038: async table => {
      if (table === 'player_profiles') coreReads++;
      const state = typeof opts.coreState === 'function'
        ? opts.coreState(coreReads) : (opts.coreState || 'present');
      if (state === 'throw') throw new Error('HTTP 504');
      if (state === 'gone') return { data: null, error: null };
      if (state === 'unknown')
        return { data: table === 'player_profiles'
          ? { user_id: 'u1' } : null, error: null };
      return { data: { user_id: 'u1' }, error: null };
    },
    supabase: {
      rpc: async fn => {
        calls.push('rpc:' + fn);
        const error = rpcQueue.length > 1
          ? rpcQueue.shift() : rpcQueue[0];
        return { data: null, error: error || null };
      },
      removeChannel: async () => { calls.push('removeChannel'); },
    },
    saveCloudNow: () => { calls.push('saveCloudNow');
      return Promise.resolve(); },
    scheduleCloudSave: () => {},
    wearSync: () => {}, companionSync: () => {},
    missionSync: () => {}, deepSync: () => {}, achSync: () => {},
    houseRpc255: async () => null, outsideRpc: async () => null,
    echoRpc: async () => null, guildHallRpc: async () => null,
    ashHomeRpc: async () => null, wbRpc: async () => null,
    mktRpc: async () => null, sendMail: async () => null,
    claimMail: async () => null, adminGrant: async () => null,
    adminBan: async () => null, createHero: async () => null,
    syncProfileLevel: async () => {},
    sendChat: async () => {}, grpSend: async () => {},
    trackPresence: async () => { calls.push('trackPresence'); },
    startPresence: async () => { calls.push('startPresence'); },
    signOutAccount: async () => { calls.push('signOutInner'); },
  };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(resetSrc, c);
  for (const f of [
    'assets/fresh-start-drain-v299.js',
    'assets/sign-out-drain-v300.js',
    'assets/remaining-write-drain-v301.js',
    'assets/realtime-boss-drain-v302.js',
    'assets/presence-lifecycle-v303.js',
    'assets/delayed-write-owner-v517.js',
    'assets/audit-fixes-v776.js',
  ]) vm.runInContext(read(f), c);
  vm.runInContext(wrapSrc, c);
  return { c, store, calls, coreReads: () => coreReads };
}

const rpcCount = calls => calls.filter(
  x => x === 'rpc:etranom_fresh_start_v776').length;

{ /* ambiguous 504 but core rows gone: delete had landed */
  const { c, store, calls } = mk1077({
    rpcQueue: [new Error('HTTP 504')], coreState: 'gone' });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1);
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.equal(JSON.parse(
    store.get('etranom-fresh-start-1073')).uid, 'u1');
  assert.ok(!calls.includes('save'),
    'deleted hero is never saved back');
}

{ /* ambiguous 504, core rows present: retry the idempotent
     delete, second attempt lands */
  const { c, store, calls } = mk1077({
    rpcQueue: [new Error('HTTP 504'), null],
    coreState: 'present' });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 2);
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
}

{ /* deterministic refusal: no reconcile, hero kept, saving and
     presence reopen */
  const { c, store, calls, coreReads } = mk1077({
    rpcQueue: [new Error('highest bidder on live auction')] });
  await c.doResetSave();
  await tick();
  assert.equal(rpcCount(calls), 1);
  assert.equal(coreReads(), 0);
  assert.ok(!calls.includes('reload'));
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(calls.includes('save'));
  const before = calls.length;
  await c.trackPresence(false);
  assert.ok(calls.slice(before).includes('trackPresence'));
}

{ /* core rows present after every retry: delete provably did
     not land, hero kept and pending cleared */
  const { c, store, calls } = mk1077({
    rpcQueue: [new Error('HTTP 504')], coreState: 'present' });
  await c.doResetSave();
  await tick();
  assert.equal(rpcCount(calls), 7);
  assert.ok(!calls.includes('reload'));
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(calls.includes('save'));
}

{ /* outcome still unknown: pending record and save block stay,
     presence stays off, sign-out stays blocked */
  const { c, store, calls } = mk1077({
    rpcQueue: [new Error('HTTP 504')], coreState: 'unknown' });
  await c.doResetSave();
  await tick();
  assert.equal(rpcCount(calls), 7);
  assert.ok(!calls.includes('reload'));
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(JSON.parse(
    store.get('etranom-fresh-start-pending-1077')).uid, 'u1');
  assert.equal(c.window.__etranomFreshStart, true);
  assert.ok(!calls.includes('save'),
    'unknown outcome never reopens saving');
  const before = calls.length;
  await c.trackPresence(false);
  assert.ok(!calls.slice(before).includes('trackPresence'),
    'presence stays stopped while outcome is unknown');
  assert.equal(await c.signOutAccount(), null);
  assert.ok(!calls.includes('signOutInner'));
}

/* boot guard after reload during an ambiguous delete */
function mkGuard(opts = {}) {
  const at = Date.now() - 60000;
  const store = new Map([
    ['etranom-fresh-start-pending-1077',
      JSON.stringify({ uid: 'u1', at, heroName: 'Eron' })],
    ['etranom-ashcity-v118', 'hero'],
    ['etranom-pending-confirm-1064:abc', 'x'],
  ]);
  if (opts.lease) store.set('etranom-account-transition-1072',
    JSON.stringify({ kind: 'fresh', uid: 'u1', owner: 'other',
      until: Date.now() + 20000 }));
  const calls = [], timers = [];
  const c = {
    console, JSON, Date, Math, Promise,
    window: null,
    localStorage: {
      get length() { return store.size; },
      key: i => [...store.keys()][i] ?? null,
      getItem: k => store.has(k) ? store.get(k) : null,
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    },
    location: { reload: () => calls.push('reload') },
    currentUser: opts.noCurrent ? null : { id: opts.uid || 'u1' },
    S: { posUser: opts.posUser || opts.uid || 'u1' },
    setTimeout: fn => { timers.push(fn); return timers.length; },
    clearTimeout: () => {},
    save: () => calls.push('save'),
    cachedSession1030: () => ({ user: { id: opts.sessionUid || opts.uid || 'u1' } }),
    directRows1038: async table => {
      calls.push('read:' + table);
      if (opts.state === 'gone') return { data: null, error: null };
      if (opts.state === 'new')
        return { data: table === 'player_profiles'
          ? { user_id: 'u1',
              hero_created_at: new Date(at + 30000).toISOString() }
          : { user_id: 'u1' }, error: null };
      return { data: { user_id: 'u1' }, error: null };
    },
  };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(guardSrc, c);
  return { c, store, calls, timers };
}

{
  const { c, store, calls } = mkGuard({ state: 'gone' });
  await tick();
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.equal(JSON.parse(
    store.get('etranom-fresh-start-1073')).uid, 'u1');
}
{
  const { c, store, calls } = mkGuard({ state: 'present' });
  await tick();
  assert.ok(!calls.includes('reload'));
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(calls.includes('save'));
}
{
  const { store, calls } = mkGuard({ state: 'new' });
  await tick();
  assert.ok(calls.includes('reload'),
    'hero created after pending record replaces old local hero');
  assert.equal(store.has('etranom-ashcity-v118'), false);
}
{
  const { c, store, calls } = mkGuard(
    { state: 'present', uid: 'u2' });
  await tick();
  assert.equal(calls.length, 0, 'other account never blocked/read');
  assert.equal(c.window.__etranomFreshStart, undefined);
  assert.equal(store.has('etranom-fresh-start-pending-1077'), true);
}
{
  const { c, calls } = mkGuard(
    { state: 'present', noCurrent: true, posUser: 'u1',
      sessionUid: 'u2' });
  await tick();
  assert.equal(calls.length, 0,
    'newer signed-in session wins over stale local posUser');
  assert.equal(c.window.__etranomFreshStart, undefined);
}
{
  const { c, store, calls, timers } = mkGuard(
    { state: 'present', lease: true });
  await tick();
  assert.equal(calls.length, 0,
    'live transition lease in another tab is waited out');
  assert.equal(c.window.__etranomFreshStart, true);
  store.delete('etranom-account-transition-1072');
  timers.shift()();
  await tick();
  assert.ok(calls.includes('save'));
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
}

console.log('v1077 ambiguous fresh-start reconcile ok');
