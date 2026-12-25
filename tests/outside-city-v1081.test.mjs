import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1081/);
assert.match(idx, /outside-city-v996\.js\?v=1081/);
for (const k of [
  'profileStampWinsOverStaleCloud1081:true',
  'emptySaveStampNeverErases1081:true',
  'basicProfileReadKeepsStamp1081:true',
  'stampCaptureRetriesBeforeDelete1081:true',
  'rpcCreateStampCaptureRetries1081:true',
  'coinsOnce1081:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1081:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes('profileStampWinsOverStaleCloud:true'));
/* basic fallback asks for the stamp; only a profile carrying
   the field may set/clear it; capture retries before delete;
   RPC-create capture retries behind entry */
assert.ok(idx.includes(
  "read1041('player_profiles','display_name,username," +
  "player_level,player_class,hero_created_at')"));
assert.ok(idx.includes("if('hero_created_at' in profile)"));
assert.ok(idx.includes('profileHeroStamp1081={uid:uid494'));
assert.ok(idx.includes('capTry1081<4&&!heroCreated1079'));
assert.ok(idx.includes(
  'for(const delay1081 of[0,1500,4000,9000,20000,45000,60000])'));

const resetSrc = idx.match(
  /async function doResetSave\(\)\{[\s\S]*?\n(?=const keys=)/)[0];
const wrapSrc = js.slice(js.indexOf('/* v1072 cross-tab'),
  js.indexOf('/* v1073 cross-tab'));
const tick = () => new Promise(r => setTimeout(r, 5));

const T0 = new Date(Date.now() - 86400000).toISOString();
const T1 = new Date(Date.now() - 3600000).toISOString();
const oldProfile = { user_id: 'u1', display_name: 'Eron',
  player_level: 1, player_class: 'warrior', hero_created_at: T0 };
const sameIdentityNew = { ...oldProfile, hero_created_at: T1 };

function mk(opts = {}) {
  const store = new Map([['etranom-ashcity-v118', 'hero']]);
  const calls = [];
  const rpcQueue = [...(opts.rpcQueue || [null])];
  let profileReads = 0;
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
    S: { lv: 1, cls: 'warrior', posUser: opts.posUser ?? 'u1',
      heroCreatedAt: opts.stamp ?? '' },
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
    /* v1080 root case: the pre-delete capture read itself
       fails on the busy server; reconcile reads afterwards
       see whatever profile opts.nowProfile says is there. */
    directRows1038: async table => {
      if (table !== 'player_profiles')
        return { data: { user_id: 'u1' }, error: null };
      profileReads++;
      const seq = opts.profileSeq;
      if (seq) {
        const step = seq[Math.min(profileReads - 1, seq.length - 1)];
        if (step === 'fail') throw new Error('HTTP 504');
        return { data: step, error: null };
      }
      return { data: opts.nowProfile || oldProfile, error: null };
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
  return { c, store, calls, reads: () => profileReads };
}
const rpcCount = calls => calls.filter(
  x => x === 'rpc:etranom_fresh_start_v776').length;

/* Stamp-less save, first capture read fails on the busy
   server, retry capture lands the old stamp, delete reply
   lost, same name/class/level hero recreated: the retried
   capture still tells them apart, retry must NOT delete. */
{
  const { c, store, calls } = mk({
    profileSeq: ['fail', oldProfile, sameIdentityNew],
    rpcQueue: [new Error('HTTP 504')] });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1,
    'retried capture protects same-identity new hero');
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.ok(!calls.includes('save'));
}

/* Profile provably stamp-less: capture does not delay the
   delete with retries, delete lands once. */
{
  const stampLess = { ...oldProfile, hero_created_at: null };
  const { c, calls, reads } = mk({
    profileSeq: [stampLess], rpcQueue: [null] });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1);
  assert.equal(reads(), 1, 'no capture retry loop when stamp-less');
  assert.ok(calls.includes('reload'));
}

/* Persisted stamp present: no capture retry at all, even
   when the capture read fails (v1080 behaviour kept). */
{
  const { c, calls, reads } = mk({
    stamp: T0,
    profileSeq: [sameIdentityNew],
    rpcQueue: [new Error('HTTP 504')] });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1);
  assert.equal(reads(), 1, 'known stamp: no capture read, one reconcile');
  assert.ok(calls.includes('reload'));
}

/* restoreExtraState: stale cloud save applied after the
   account read must never erase or revert the profile stamp;
   empty/invalid save stamp never erases a known stamp; a
   valid save stamp still restores when no profile stamp. */
{
  const src = idx.slice(idx.indexOf('let profileHeroStamp1081'),
    idx.indexOf('function restoreHouseState'));
  const mkRestore = (guard, stamp) => {
    const c = { console, JSON, Date, Math,
      S: { heroCreatedAt: stamp },
      currentUser: { id: 'u1' },
      tehranDay: () => 1, ALL_B: [], sp0: () => ({}) };
    vm.createContext(c);
    vm.runInContext(src, c);
    vm.runInContext(
      'profileHeroStamp1081=' + JSON.stringify(guard), c);
    return c;
  };
  let c = mkRestore({ uid: 'u1', stamp: T1 }, T1);
  c.restoreExtraState({ heroCreatedAt: '' });
  assert.equal(c.S.heroCreatedAt, T1,
    'empty cloud stamp does not erase profile stamp');
  c.restoreExtraState({ heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T1,
    'deleted hero cloud stamp does not revert profile stamp');
  c = mkRestore({ uid: '', stamp: '' }, T0);
  c.restoreExtraState({ heroCreatedAt: '' });
  assert.equal(c.S.heroCreatedAt, T0,
    'empty save stamp never erases known stamp');
  c.restoreExtraState({ heroCreatedAt: 'junk' });
  assert.equal(c.S.heroCreatedAt, T0);
  c = mkRestore({ uid: '', stamp: '' }, '');
  c.restoreExtraState({ heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T0,
    'valid save stamp still restores');
  c = mkRestore({ uid: 'u2', stamp: T1 }, T0);
  c.restoreExtraState({ heroCreatedAt: '' });
  assert.equal(c.S.heroCreatedAt, T0,
    'other-account profile guard never applies');
}

console.log('v1081 profile stamp wins ok');
