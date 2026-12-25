import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1079/);
assert.match(idx, /outside-city-v996\.js\?v=1079/);
for (const k of [
  'freshStartReconcileByServerHeroStamp1079:true',
  'sameIdentityNewHeroNeverDeleted1079:true',
  'fallbackCreateStampsHero1079:true',
  'coinsOnce1079:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1079:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes('freshStartReconcileByServerHeroStamp:true'));
/* fallback hero creation (direct + SDK upsert) stamps creation */
assert.ok(idx.includes(
  "player_class:cls,hero_created_at:new Date().toISOString()"));
assert.ok(idx.includes(
  "player_class:pickedCls483,hero_created_at:new Date().toISOString()"));

const resetSrc = idx.match(
  /async function doResetSave\(\)\{[\s\S]*?\n(?=const keys=)/)[0];
const wrapSrc = js.slice(js.indexOf('/* v1072 cross-tab'),
  js.indexOf('/* v1073 cross-tab'));
const guardSrc = js.slice(
  js.indexOf('/* v1077 fresh-start pending'),
  js.indexOf('window.__v1078='));
const tick = () => new Promise(r => setTimeout(r, 5));

/* Old hero level 1, same name/class the player will recreate.
   v1078 identity cannot tell them apart; only the server
   creation stamp can. Device clock skewed an hour ahead. */
const T0 = new Date(Date.now() - 86400000).toISOString();
const T1 = new Date(Date.now() - 3600000).toISOString();
const oldProfile = { user_id: 'u1', display_name: 'Eron',
  player_level: 1, player_class: 'warrior', hero_created_at: T0 };
const sameIdentityNew = { ...oldProfile, hero_created_at: T1 };

function mk(opts = {}) {
  const store = new Map([['etranom-ashcity-v118', 'hero']]);
  const calls = [];
  const rpcQueue = [...(opts.rpcQueue || [null])];
  const profileSeq = [...(opts.profileSeq || [oldProfile])];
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
    S: { lv: 1, cls: 'warrior', posUser: 'u1' },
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
    /* first profile read = pre-delete stamp capture (old hero);
       later reads = reconcile (whatever opts says is there now) */
    directRows1038: async table => ({ data:
      table === 'player_profiles'
        ? (profileSeq.length > 1 ? profileSeq.shift() : profileSeq[0])
        : { user_id: 'u1' },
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

/* Delete landed, same name/class/level hero recreated in
   another tab: stamp differs, retry must NOT delete it. */
for (const nowProfile of [
  sameIdentityNew,
  { ...oldProfile, hero_created_at: null }, /* fallback-created */
]) {
  const { c, store, calls } = mk({
    rpcQueue: [new Error('HTTP 504')],
    profileSeq: [oldProfile, nowProfile] });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1,
    'same-identity new hero is never deleted by the retry');
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.equal(store.has('etranom-fresh-start-pending-1077'), false);
  assert.ok(!calls.includes('save'),
    'old hero is never saved over the new hero');
}

/* Same stamp still present: delete provably did not land,
   idempotent retry runs and lands. */
{
  const { c, calls } = mk({
    rpcQueue: [new Error('HTTP 504'), null],
    profileSeq: [oldProfile, oldProfile] });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 2);
  assert.ok(calls.includes('reload'));
}

/* Pending record carries the captured server stamp. */
{
  const { c, store } = mk({
    rpcQueue: [new Error('HTTP 504')],
    profileSeq: [oldProfile, oldProfile] });
  const p = c.doResetSave();
  await tick();
  const rec = JSON.parse(
    store.get('etranom-fresh-start-pending-1077') || 'null');
  if (rec) assert.equal(rec.heroCreatedAt, T0);
  await p;
}

/* Boot guard: same identity, different stamp clears the old
   local hero; same stamp keeps it and resumes saving. */
function mkGuard(profile) {
  const at = Date.now() + 3600000; /* device clock 1h ahead */
  const store = new Map([
    ['etranom-fresh-start-pending-1077', JSON.stringify({
      uid: 'u1', at, heroName: 'Eron', heroLevel: 1,
      heroClass: 'warrior', heroCreatedAt: T0 })],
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
  const { store, calls } = mkGuard(sameIdentityNew);
  await tick();
  assert.ok(calls.includes('reload'),
    'different server stamp wins over same identity');
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.ok(!calls.includes('save'));
}
{
  const { c, store, calls } = mkGuard({ ...oldProfile });
  await tick();
  assert.ok(!calls.includes('reload'),
    'same stamp present: hero kept');
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(calls.includes('save'));
}

console.log('v1079 fresh-start server-stamp reconcile ok');
