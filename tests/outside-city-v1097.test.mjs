import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const idx = fs.readFileSync('index.html', 'utf8');
assert.match(idx, /2026-12-24-outside-reset-clash-v1097/);
assert.match(idx, /outside-city-v996\.js\?v=1097/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1097/);
for (const k of [
  'liveSessionEntersWithoutAccountRead1097:true',
  'knownHeroEntersWithoutSession1097:true',
  'passwordVerifiesBehindHero1097:true',
  'accountReadOncePerRound1097:true',
  'refreshNeverCompetesWithGrant1097:true',
  'sdkSequentialDeferred1097:true',
  'definitiveEmptyRoutesToCreation1097:true',
  'otherAccountNeverEntered1097:true',
  'bridges50:true', 'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1097:true',
  "localStorage.setItem('etranom-last-account-1097'",
  "localStorage.removeItem('etranom-last-account-1097')",
  'while(authBusy482)await wait1028(500)',
  'for(let i1052=0;i1052<2;i1052++)',
  'const cap1052=8000',
  'wait1028(entered1032?1800:0).then(()=>loadSupabaseClient())',
]) assert.ok(idx.includes(k), k);
/* account read is once per round, SDK is not raced */
assert.ok(!/const read1041=\(table,select\)=>sbRetry1028/.test(idx), 'no doubled account read');
assert.ok(!idx.includes('Promise.any(urls.map'), 'no raced SDK downloads');
assert.ok(!idx.includes('سرور شلوغ است؛ قهرمان و سکه‌ات سالم است. خودکار دوباره وارد می‌شوم') ||
  idx.includes('liveToken1097'), 'busy form only for non-instant paths');

/* Behavioural: shipped enterGame with stubbed account read. */
const start = idx.indexOf('let enterBusy496=null');
const end = idx.indexOf('function restorePosition303()', start);
assert.ok(start > 0 && end > start, 'enterGame segment');
const seg = idx.slice(start, end);

function harness({ S, load, cached = null }) {
  const calls = { finish: 0, load: 0, cloud: 0, create: 0, say: [] };
  const els = {};
  const el = id => els[id] || (els[id] = {
    value: '', textContent: '',
    classList: { _s: new Set(id === 'authGate' ? [] : ['hidden']),
      add(c) { this._s.add(c) }, remove(c) { this._s.delete(c) },
      contains(c) { return this._s.has(c) } } });
  const store = new Map();
  const c = {
    console, setTimeout: (fn) => 0, clearTimeout: () => {},
    performance: { now: () => 0 },
    S, heroExists: false, profileLoadedName: '', profileName: 'Eron',
    currentUser: null, authOpen: true, authBusy482: false,
    profileHeroStamp1081: { uid: '', stamp: '' },
    legacySave: null, cloudSaveRevision: null,
    validHeroName: v => typeof v === 'string' && v.trim().length >= 2,
    wait1028: () => new Promise(() => {}),
    cachedSession1030: () => cached,
    loadAccountData: async () => { calls.load++; return load(); },
    refreshSession1030: async () => false,
    finishEnter: async () => { calls.finish++; c.authOpen = false; el('authGate').classList.add('hidden'); },
    renderCreate: () => { calls.create++ },
    hud: () => {}, authSay: t => calls.say.push(t),
    $: el,
    document: { body: { classList: { add() {}, remove() {} } } },
    localStorage: { getItem: k => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) },
    window: { scheduleCloudSave: () => { calls.cloud++ } },
  };
  c.window.window = c.window;
  vm.createContext(c);
  vm.runInContext(seg, c);
  return { c, calls, els, store };
}
const live = { access_token: 'tok', expires_at: Math.floor(Date.now() / 1000) + 3600,
  user: { id: 'u1', email: 'eron@example.com' } };
const tick = () => new Promise(r => setImmediate(r));

/* 1. Live session, no hero copy on device, account read hangs
      on the busy gateway: entry still completes at once. */
{
  const { c, calls, store } = harness({
    S: { heroCreated: 0, heroName: '', posUser: '' },
    load: () => new Promise(() => {}), cached: live });
  await c.enterGame(live);
  assert.equal(calls.finish, 1, 'entered without waiting for account read');
  assert.equal(c.window.__accountPending1033, 'u1', 'cloud save blocked until account lands');
  assert.equal(JSON.parse(store.get('etranom-last-account-1097')).uid, 'u1');
  assert.ok(!calls.say.some(t => t.includes('سرور شلوغ')), 'no busy message');
}

/* 2. Transient account answers never kick the hero out;
      a definitively empty account routes to hero creation
      and never saves the default state over it. */
{
  let n = 0;
  const { c, calls, els } = harness({
    S: { heroCreated: 0, heroName: '', posUser: '' },
    load: () => (++n === 1
      ? { ok: false, transient: true, heroFound1097: false }
      : { ok: true, transient: false, heroFound1097: false }),
    cached: live });
  await c.enterGame(live);
  await tick(); await tick();
  assert.equal(calls.finish, 1, 'entered instantly');
  assert.ok(!calls.say.some(t => t.includes('سرور شلوغ')), 'transient never shows busy form');
  /* second round is timer-driven in the page; simulate by
     re-entering: definitive empty must show creation. */
  const h2 = harness({
    S: { heroCreated: 0, heroName: '', posUser: '' },
    load: () => ({ ok: true, transient: false, heroFound1097: false }),
    cached: live });
  await h2.c.enterGame(live);
  await tick(); await tick();
  assert.equal(h2.calls.create, 1, 'empty account routed to creation');
  assert.ok(h2.els.createGate.classList.contains('show'));
  assert.equal(h2.calls.cloud, 0, 'default state never cloud-saved over empty account');
}

/* 3. Known hero on this device, session evicted: enters at
      once and sends no account request. */
{
  const { c, calls } = harness({
    S: { heroCreated: 1, heroName: 'Eron', posUser: 'u1' },
    load: () => { throw new Error('must not read account without session') },
    cached: null });
  await c.enterGame({ user: { id: 'u1', email: 'eron@example.com' } });
  await tick();
  assert.equal(calls.finish, 1, 'known hero entered without session');
  assert.equal(calls.load, 0, 'no account request without a session');
}

/* 4. Another account's local hero is never entered. */
{
  const { c, calls } = harness({
    S: { heroCreated: 1, heroName: 'Other', posUser: 'u2' },
    load: () => ({ ok: false, transient: true, heroFound1097: false }),
    cached: live });
  /* non-instant path races a 3s wait that never resolves in
     this harness, so only assert it did not finish-enter
     synchronously as the other hero. */
  const p = c.enterGame(live);
  await tick();
  assert.equal(calls.finish, 0, 'other account hero not entered instantly');
  assert.equal(c.S.plot, null, 'other account plot cleared');
  void p;
}

/* 5. Fresh password login success path (directSignIn). */
{
  const s0 = idx.indexOf('async function directSignIn1037');
  const s1 = idx.indexOf('let authGen498=0;', s0);
  assert.ok(s0 > 0 && s1 > s0);
  let persisted = null, grants = 0;
  const c = { console,
    SUPABASE_URL: 'https://x.supabase.co', SUPABASE_PUBLISHABLE_KEY: 'k',
    fetch1030: async () => { grants++; return { ok: true, status: 200,
      json: async () => ({ access_token: 'a', refresh_token: 'r',
        expires_in: 3600, user: { id: 'u1', email: 'eron@example.com' } }) }; },
    persistSession1038: ses => { persisted = ses } };
  vm.createContext(c);
  vm.runInContext(idx.slice(s0, s1), c);
  const r = await c.directSignIn1037('eron@example.com', 'secret1');
  assert.equal(grants, 1, 'one grant request');
  assert.equal(r.data.session.user.id, 'u1');
  assert.equal(persisted.access_token, 'a');
}
console.log('v1097 instant login tests pass');
