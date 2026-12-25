import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');
const audit = read('assets/audit-fixes-v776.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1076/);
assert.match(idx, /audit-fixes-v776\.js\?v=1076/);
assert.match(idx, /outside-city-v996\.js\?v=1076/);
for (const k of [
  'freshStartDrainChainRestored1076:true',
  'inFlightWritesDrainBeforeDelete1076:true',
  'presenceStoppedBeforeDelete1076:true',
  'secondTransitionSameTabBlocked1076:true',
  'coinsOnce1076:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1076:true'])
  assert.ok(js.includes(k), k);
/* delete lives in index; audit only wraps the drain chain */
assert.ok(idx.includes("supabase.rpc('etranom_fresh_start_v776')"));
assert.ok(idx.includes("directRpc1041('etranom_fresh_start_v776'"));
assert.ok(!audit.includes('doResetSave=async function(){const'),
  'audit no longer replaces doResetSave');
assert.ok(audit.includes('const _doResetSave776=doResetSave'));
assert.ok(audit.includes('freshStartDrainChainPreserved1076:true'));
assert.ok(!idx.includes('etranom_fresh_start_v178'),
  'old escrow-unsafe fallback gone');

/* extract index doResetSave + v1072 transition wrapper */
const resetSrc = idx.match(
  /async function doResetSave\(\)\{[\s\S]*?\n(?=const keys=)/)[0];
const wrapSrc = js.slice(js.indexOf('/* v1072 cross-tab'),
  js.indexOf('/* v1073 cross-tab'));

const tick = () => new Promise(r => setTimeout(r, 5));
const deferred = () => {
  let res, rej;
  const p = new Promise((a, b) => { res = a; rej = b; });
  return { p, res, rej };
};

function mk1076(opts = {}) {
  const store = new Map([
    ['etranom-ashcity-v118', 'hero'],
    ['etranom-ashcity-v118-backup1050', 'hero'],
    ['etranom-pending-confirm-1064:abc', 'x'],
  ]);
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
    presenceChannel: { id: 'ch' },
    remotePlayers: new Map(),
    saveT: 0, cloudSaveTimer: 0,
    saveBackupT1050: 0, saveBackupRaw1050: 'x', saveIdle1048: 0,
    cancelIdleCallback: () => {},
    setTimeout, clearTimeout,
    setInterval: () => 1, clearInterval: () => {},
    openPanel: h => calls.push('panel'),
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
    supabase: {
      rpc: async fn => {
        calls.push('rpc:' + fn);
        if (opts.onRpc) await opts.onRpc();
        return { data: null,
          error: opts.rpcError || null };
      },
      removeChannel: async () => { calls.push('removeChannel'); },
    },
    /* write paths the drain chain tracks */
    saveCloudNow: () => { calls.push('saveCloudNow');
      return Promise.resolve(); },
    scheduleCloudSave: () => {},
    wearSync: () => {}, companionSync: () => {},
    missionSync: () => {}, deepSync: () => {}, achSync: () => {},
    houseRpc255: async () => null, outsideRpc: async () => null,
    echoRpc: async () => null, guildHallRpc: async () => null,
    ashHomeRpc: async () => null, wbRpc: async () => null,
    mktRpc: opts.mktRpc || (async () => null),
    sendMail: opts.sendMail || (async () => null),
    claimMail: async () => null, adminGrant: async () => null,
    adminBan: async () => null, createHero: async () => null,
    syncProfileLevel: async () => { calls.push('syncProfile'); },
    sendChat: async () => { calls.push('sendChat'); },
    grpSend: async () => { calls.push('grpSend'); },
    trackPresence: async () => { calls.push('trackPresence'); },
    startPresence: async () => { calls.push('startPresence'); },
    signOutAccount: async () => { calls.push('signOutInner'); },
  };
  c.window = c;
  vm.createContext(c);
  vm.runInContext(resetSrc, c);          /* index base */
  for (const f of [
    'assets/fresh-start-drain-v299.js',
    'assets/sign-out-drain-v300.js',
    'assets/remaining-write-drain-v301.js',
    'assets/realtime-boss-drain-v302.js',
    'assets/presence-lifecycle-v303.js',
    'assets/delayed-write-owner-v517.js',
    'assets/audit-fixes-v776.js',
  ]) vm.runInContext(read(f), c);
  vm.runInContext(wrapSrc, c);           /* v1072/v1076 guard */
  return { c, store, calls };
}

{ /* in-flight market + mail writes drain BEFORE delete RPC;
     presence stopped; new writes blocked during delete */
  const mkt = deferred(), mail = deferred();
  const order = [];
  const { c, store, calls } = mk1076({
    mktRpc: () => { order.push('mktStart'); return mkt.p; },
    sendMail: () => { order.push('mailStart'); return mail.p; },
  });
  const mktP = c.mktRpc();       /* tracked by v299/v300 */
  const mailP = c.sendMail();    /* tracked by v301 */
  const resetP = c.doResetSave();
  await tick();
  assert.ok(!calls.includes('rpc:etranom_fresh_start_v776'),
    'delete waits for in-flight writes to drain');
  const before = calls.length;
  await c.trackPresence(false);
  assert.ok(!calls.slice(before).includes('trackPresence'),
    'presence stopped before delete');
  const blocked = await c.mktRpc();
  assert.equal(blocked, null, 'new market write blocked');
  mkt.res(null);
  await tick();
  assert.ok(!calls.includes('rpc:etranom_fresh_start_v776'),
    'delete still waits for mail write');
  mail.res(null);
  await mktP; await mailP; await resetP;
  assert.ok(calls.includes('rpc:etranom_fresh_start_v776'));
  assert.ok(calls.includes('reload'));
  assert.equal(JSON.parse(
    store.get('etranom-fresh-start-1073')).uid, 'u1');
  assert.equal(store.has('etranom-ashcity-v118'), false);
  assert.equal(store.has(
    'etranom-pending-confirm-1064:abc'), false);
}

{ /* second transition same tab blocked: sign-out during a
     running fresh-start delete never reaches inner sign-out;
     double fresh start runs delete once */
  const gate = deferred();
  const { c, calls } = mk1076({ onRpc: () => gate.p });
  const resetP = c.doResetSave();
  await tick(); await tick();
  const out = await c.signOutAccount();
  assert.equal(out, null, 'sign-out blocked during delete');
  assert.ok(!calls.includes('signOutInner'));
  const again = await c.doResetSave();
  assert.equal(again, null, 'double fresh start blocked');
  gate.res();
  await resetP;
  assert.equal(calls.filter(
    x => x === 'rpc:etranom_fresh_start_v776').length, 1,
    'delete ran exactly once');
  assert.ok(calls.includes('reload'));
}

{ /* failed delete: hero kept, writes unblocked, presence back */
  const { c, store, calls } = mk1076({
    rpcError: new Error('HTTP 504') });
  await c.doResetSave();
  await tick();
  assert.ok(!calls.includes('reload'));
  assert.equal(store.get('etranom-ashcity-v118'), 'hero');
  assert.equal(store.has('etranom-fresh-start-1073'), false);
  assert.equal(c.window.__etranomFreshStart, false);
  assert.ok(calls.includes('save'),
    'dirty progress flushes after failed delete');
  const before = calls.length;
  await c.trackPresence(false);
  assert.ok(calls.slice(before).includes('trackPresence'),
    'presence restored after failed delete');
  /* transition guard lifted: sign-out works again */
  await c.signOutAccount();
  assert.ok(calls.includes('signOutInner'));
}

console.log('v1076 fresh-start drain chain restored ok');
