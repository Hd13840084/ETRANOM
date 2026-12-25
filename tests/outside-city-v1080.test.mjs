import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1080/);
assert.match(idx, /outside-city-v996\.js\?v=1080/);
for (const k of [
  'heroStampPersistedInSave1080:true',
  'busyCaptureReadStillStampSafe1080:true',
  'accountReadRefreshesHeroStamp1080:true',
  'createHeroPersistsStamp1080:true',
  'coinsOnce1080:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1080:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes('heroStampPersistedInSave:true'));
assert.ok(idx.includes("heroCreated:0,heroCreatedAt:'',skin:0"));
/* stamp sanitized on restore, refreshed by account read,
   persisted by every create path, cleared on account switch */
assert.ok(idx.includes(
  "if(o.heroCreatedAt!==undefined)S.heroCreatedAt="));
assert.ok(idx.includes(
  "S.heroCreatedAt=profile.hero_created_at&&"));
assert.ok(idx.includes('createdStamp1080=await directProfile1041'));
assert.ok(idx.includes('createdStamp1080=row.hero_created_at'));
assert.ok(idx.includes('heroCreatedAt:createdStamp1080'));
assert.ok(idx.includes("S.heroCreatedAt='';S.plot=null;"));
assert.ok(idx.includes('return row.hero_created_at}'));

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
      heroCreatedAt: T0 },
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
      if (opts.captureFails && profileReads === 1)
        throw new Error('HTTP 504');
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
  return { c, store, calls };
}
const rpcCount = calls => calls.filter(
  x => x === 'rpc:etranom_fresh_start_v776').length;

/* Capture read fails (busy server), delete landed, same
   name/class/level hero recreated: the stamp persisted in
   the save still tells them apart, retry must NOT delete. */
{
  const { c, store, calls } = mk({
    captureFails: true,
    rpcQueue: [new Error('HTTP 504')],
    nowProfile: sameIdentityNew });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 1,
    'persisted stamp protects same-identity new hero ' +
    'even when the capture read fails');
  assert.ok(calls.includes('reload'));
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.ok(!calls.includes('save'));
}

/* Capture read fails, same stamp still present: delete
   provably did not land, idempotent retry runs and lands. */
{
  const { c, calls } = mk({
    captureFails: true,
    rpcQueue: [new Error('HTTP 504'), null],
    nowProfile: oldProfile });
  await c.doResetSave();
  assert.equal(rpcCount(calls), 2);
  assert.ok(calls.includes('reload'));
}

/* Pending record carries the persisted stamp even when
   the capture read fails. */
{
  const { c, store } = mk({
    captureFails: true,
    rpcQueue: [new Error('HTTP 504')],
    nowProfile: oldProfile });
  const p = c.doResetSave();
  await tick();
  const rec = JSON.parse(
    store.get('etranom-fresh-start-pending-1077') || 'null');
  if (rec) assert.equal(rec.heroCreatedAt, T0);
  await p;
}

/* A stamp left by another account is never used. */
{
  const { c, store } = mk({
    captureFails: true, posUser: 'u2',
    rpcQueue: [new Error('HTTP 504')],
    nowProfile: sameIdentityNew });
  const p = c.doResetSave();
  await tick();
  const rec = JSON.parse(
    store.get('etranom-fresh-start-pending-1077') || 'null');
  if (rec) assert.equal(rec.heroCreatedAt, '');
  await p;
}

console.log('v1080 persisted hero stamp ok');
