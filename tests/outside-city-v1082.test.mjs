import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1082/);
assert.match(idx, /outside-city-v996\.js\?v=1082/);
for (const k of [
  'stampLessProfileKeepsKnownStamp1082:true',
  'emptyGuardNeverErasesStamp1082:true',
  'createdHeroOwnsStampGuard1082:true',
  'pendingCreateBlocksStaleSaveStamp1082:true',
  'freshStartClearsStampGuard1082:true',
  'coinsOnce1082:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1082:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes('stampLessProfileKeepsKnownStamp:true'));
/* stamp-less profile keeps known stamp; created hero owns
   the guard; pending RPC capture blocks stale save stamps;
   fresh start clears the deleted hero guard */
assert.ok(idx.includes('const profStamp1082='));
assert.ok(idx.includes(
  'profileHeroStamp1081={uid:uid494,stamp:S.heroCreatedAt||\'\'}'));
assert.ok(idx.includes(
  'profileHeroStamp1081={uid:uid497,stamp:createdStamp1080||\'\',pending1082:'));
assert.ok(idx.includes(
  'if(profileHeroStamp1081.uid===uid517)profileHeroStamp1081={uid:\'\',stamp:\'\'}'));

const T0 = new Date(Date.now() - 86400000).toISOString();
const T1 = new Date(Date.now() - 3600000).toISOString();

/* restoreExtraState behavioural: empty guard never erases
   a known stamp (v1081 stamp-less profile erased it on
   every cloud apply); pending-create guard blocks the
   deleted hero's stale cloud stamp; known profile stamp
   still wins; other-account guard never applies. */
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
  let c = mkRestore({ uid: 'u1', stamp: '' }, T0);
  c.restoreExtraState({ heroCreatedAt: '' });
  assert.equal(c.S.heroCreatedAt, T0,
    'empty guard never erases known stamp');
  c.restoreExtraState({ heroCreatedAt: 'junk' });
  assert.equal(c.S.heroCreatedAt, T0);
  c = mkRestore({ uid: 'u1', stamp: '', pending1082: true }, '');
  c.restoreExtraState({ heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, '',
    'pending create blocks deleted hero stale cloud stamp');
  c = mkRestore({ uid: 'u1', stamp: T1 }, T1);
  c.restoreExtraState({ heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T1,
    'known profile stamp still wins over stale cloud');
  c.restoreExtraState({ heroCreatedAt: '' });
  assert.equal(c.S.heroCreatedAt, T1);
  c = mkRestore({ uid: 'u2', stamp: '', pending1082: true }, '');
  c.restoreExtraState({ heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T0,
    'other-account pending guard never blocks');
  c = mkRestore({ uid: '', stamp: '' }, '');
  c.restoreExtraState({ heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T0,
    'valid save stamp still restores with no guard');
}

/* Fresh start landed: the deleted hero stamp guard is
   cleared in the same tab, so a recreated hero can never
   inherit it through a stale cloud apply. */
{
  const resetSrc = idx.match(
    /async function doResetSave\(\)\{[\s\S]*?\n(?=const keys=)/)[0];
  const wrapSrc = js.slice(js.indexOf('/* v1072 cross-tab'),
    js.indexOf('/* v1073 cross-tab'));
  const store = new Map([['etranom-ashcity-v118', 'hero']]);
  const calls = [];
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
    profileHeroStamp1081: { uid: 'u1', stamp: T0 },
    S: { lv: 1, cls: 'warrior', posUser: 'u1', heroCreatedAt: T0 },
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
    directRpc1041: async () => ({ data: null, error: null }),
    directRows1038: async () => ({
      data: { user_id: 'u1', display_name: 'Eron',
        player_level: 1, player_class: 'warrior',
        hero_created_at: T0 }, error: null }),
    supabase: {
      rpc: async fn => { calls.push('rpc:' + fn);
        return { data: null, error: null }; },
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
    trackPresence: async () => {},
    startPresence: async () => {},
    signOutAccount: async () => {},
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
  await c.doResetSave();
  assert.ok(calls.includes('rpc:etranom_fresh_start_v776'));
  assert.ok(calls.includes('reload'));
  assert.equal(
    vm.runInContext('profileHeroStamp1081.uid', c), '',
    'deleted hero stamp guard cleared on fresh start');
  assert.equal(
    vm.runInContext('profileHeroStamp1081.stamp', c), '');
}

console.log('v1082 stamp guard ownership ok');
