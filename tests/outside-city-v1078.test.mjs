import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1078/);
assert.match(idx, /outside-city-v996\.js\?v=1078/);
for (const k of [
  'freshStartReconcileByHeroIdentity1078:true',
  'newHeroNeverDeletedByRetry1078:true',
  'clockSkewSafeFreshStart1078:true',
  'coinsOnce1078:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1078:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes('freshStartReconcileByHeroIdentity:true'));

const resetSrc = idx.match(
  /async function doResetSave\(\)\{[\s\S]*?\n(?=const keys=)/)[0];
const wrapSrc = js.slice(js.indexOf('/* v1072 cross-tab'),
  js.indexOf('/* v1073 cross-tab'));
const guardSrc = js.slice(
  js.indexOf('/* v1077 fresh-start pending'),
  js.indexOf('window.__v1078='));
const tick = () => new Promise(r => setTimeout(r, 5));

/* Old hero: Eron, level 3, warrior. Device clock runs one hour
   ahead of the server, so a new hero's hero_created_at is
   BEFORE the pending record's client timestamp. */
const oldProfile = { user_id: 'u1', display_name: 'Eron',
  player_level: 3, player_class: 'warrior',
  hero_created_at: new Date(Date.now() - 86400000).toISOString() };

function mk(opts = {}) {
  const store = new Map([['etranom-ashcity-v118', 'hero']]);
  const calls = [];
  const rpcQueue = [...(opts.rpcQueue || [null])];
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
    S: { lv: 3, cls: 'warrior', posUser: 'u1' },
    classIdFromValue: v =>
      ['warrior', 'ranger', 'wizard'].includes(v) ? v : '',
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
    directRows1038: async table => ({ data:
      table === 'player_profiles' ? opts.profile : { user_id: 'u1' },
      error: null }),
    supabase: {
      rpc: async fn => {
        calls.push('rpc:' + fn);
        const error = rpcQueue.length > 1
          ? rpcQueue.shift() : rpcQueue[0];
        return { data: null, error: error || null };
      },
      removeChannel: async () => { calls.push('removeChannel'); },
    },
    saveCloudNow: () => Promise.resolve(),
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
  return { c, store, calls };
}
const rpcCount = calls => calls.filter(
  x => x === 'rpc:etranom_fresh_start_v776').length;

/* Delete landed, new hero (different name/level/class) created
   in another tab; skewed clock hides it from the timestamp
   check. The retry must NOT delete the new hero. */
for (const profile of [
  { ...oldProfile, display_name: 'NewHero', player_level: 1,
    player_class: 'wizard',
    hero_created_at: new Date(Date.now() - 3600000).toISOString() },
  { ...oldProfile, player_level: 1 },
  { ...oldProfile, player_class: 'ranger' },
]) {
  const { c, store, calls } = mk({
    rpcQueue: [new Error('HTTP 504')], profile });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1,
    'new hero is never deleted by the retry loop');
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.ok(!calls.includes('save'),
    'old hero is never saved over the new hero');
}

/* Same identity still present: delete provably did not land,
   idempotent retry runs and lands. */
{
  const { c, calls } = mk({
    rpcQueue: [new Error('HTTP 504'), null],
    profile: { ...oldProfile } });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 2);
  assert.ok(calls.includes('reload'));
}

/* Pending record carries identity for the boot guard. */
{
  const { c, store } = mk({
    rpcQueue: [new Error('HTTP 504')],
    profile: { ...oldProfile } });
  const p = c.doResetSave();
  await tick();
  const rec = JSON.parse(
    store.get('etranom-fresh-start-pending-1077') || 'null');
  if (rec) {
    assert.equal(rec.heroName, 'Eron');
    assert.equal(rec.heroLevel, 3);
    assert.equal(rec.heroClass, 'warrior');
  }
  await p;
}

/* Boot guard: skewed clock + new hero identity clears the old
   local hero instead of resuming it over the new hero. */
function mkGuard(profile, recExtra = {}) {
  const at = Date.now() + 3600000; /* device clock 1h ahead */
  const store = new Map([
    ['etranom-fresh-start-pending-1077', JSON.stringify({
      uid: 'u1', at, heroName: 'Eron', heroLevel: 3,
      heroClass: 'warrior', ...recExtra })],
    ['etranom-ashcity-v118', 'hero'],
  ]);
  const calls = [];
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
    currentUser: { id: 'u1' },
    S: { posUser: 'u1' },
    classIdFromValue: v =>
      ['warrior', 'ranger', 'wizard'].includes(v) ? v : '',
    setTimeout: fn => { calls.push('timer'); return 1; },
    clearTimeout: () => {},
    save: () => calls.push('save'),
    cachedSession1030: () => ({ user: { id: 'u1' } }),
    directRows1038: async table => ({ data:
      table === 'player_profiles' ? profile : { user_id: 'u1' },
      error: null }),
  };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(guardSrc, c);
  return { c, store, calls };
}
{
  const { store, calls } = mkGuard({
    ...oldProfile, display_name: 'NewHero', player_level: 1,
    player_class: 'wizard',
    hero_created_at: new Date().toISOString() });
  await tick();
  assert.ok(calls.includes('reload'),
    'new hero identity wins over skewed clock');
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.ok(!calls.includes('save'));
}
{
  const { c, store, calls } = mkGuard({ ...oldProfile });
  await tick();
  assert.ok(!calls.includes('reload'),
    'same identity present: hero kept');
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(calls.includes('save'));
}

console.log('v1078 fresh-start identity reconcile ok');
