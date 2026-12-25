/* v1145 plot purchase must register: shipped instant-claim IIFE
   executed in a vm with stubbed globals. Cases: success same
   frame, transient then success, insufficient cloud coins ->
   real flush -> retry, cloud save missing -> flush -> retry,
   definite taken rollback exact, double tap once, reload
   pending resume. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const src = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
const a = src.indexOf('/* v1044 Eron: plot purchase');
const b = src.indexOf('/* v1045 ALL purchases');
assert(a > 0 && b > a, 'instant claim IIFE found');
const code = src.slice(a, b);
assert(src.includes("wrapLocal1089('claimPlot',(d,p)=>d+':'+p)"),
  'claim tap has its own double-tap key, not house-flow shared');
assert(src.includes('window.__claimQueued1145'),
  'transition-lease buy tap is queued, never silently dropped');

const sleep = ms => new Promise(r => setTimeout(r, ms));
function store() {
  const m = new Map();
  return {
    getItem: k => m.has(k) ? m.get(k) : null,
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: k => m.delete(k),
    key: i => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
}
function boot(fetchQueue, opts = {}) {
  const toasts = [], calls = [];
  const ctx = {
    console, setTimeout, clearTimeout,
    setInterval: () => 0,
    localStorage: opts.localStorage || store(),
    sessionStorage: store(),
    navigator: {},
    document: { addEventListener() {}, hidden: false },
    addEventListener() {},
    S: { coins: 506, plot: null, houseBuild: null, heroCreated: 1, heroName: 'Eron' },
    currentUser: { id: 'uid-1' },
    profileName: 'Eron',
    outsidePlots: [],
    cloudSaving: false, cloudSaveTimer: 0, cloudSaveRevision: null,
    SUPABASE_URL: 'https://x/sb', SUPABASE_PUBLISHABLE_KEY: 'k',
    houseCost: () => 200,
    isCanonicalPlot959: () => true,
    myPlot() { return ctx.S.plot; },
    hud() {}, save() { ctx.saved = (ctx.saved || 0) + 1; },
    flushLocalSave1046() { ctx.flushedLocal = true; },
    toast: m => toasts.push(String(m)),
    showCarpenter: (d, p) => { ctx.carpenter = [d, p]; },
    showPlot() {}, loadOutsidePlots: async () => {},
    houseSyncLegacy255() {},
    accountId502: () => 'uid-1',
    accountCurrent502: uid => uid === 'uid-1',
    cachedSession1030: () => ({ access_token: 'tok', expires_at: Date.now() / 1000 + 3600, user: { id: 'uid-1' } }),
    saveCloudNow: async () => opts.flushLands !== false,
    claimPlot() { throw new Error('placeholder must be replaced'); },
    fetch1030: async (url, o) => {
      calls.push(url);
      const next = fetchQueue.shift();
      assert(next, 'unexpected fetch ' + url);
      if (next.throw) throw new Error(next.throw);
      return {
        ok: next.ok !== false, status: next.status || 200,
        json: async () => next.body ?? null,
      };
    },
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  return { ctx, toasts, calls };
}
const okBody = { district: 8, plot: 83, house_type: 0, coin_cost: 200, coins: 306, save_updated_at: 't1' };
async function until(fn, ms = 4000) {
  const t0 = Date.now();
  while (!fn()) { if (Date.now() - t0 > ms) throw new Error('timeout'); await sleep(25); }
}

/* success: same-frame ownership+coins, carpenter, server registers */
{
  const { ctx, calls } = boot([{ body: okBody }]);
  ctx.claimPlot(8, 83);
  assert.equal(ctx.S.coins, 306, 'coins deducted same frame once');
  assert.deepEqual({ ...ctx.S.plot }, { district: 8, plot: 83, type: 0 });
  assert.deepEqual(ctx.carpenter, [8, 83], 'carpenter opens same frame');
  assert.equal(ctx.flushedLocal, true, 'local ownership persisted same frame');
  await until(() => !ctx.__instantPending1044);
  assert.equal(calls.length, 1);
  assert(calls[0].includes('/rest/v1/rpc/etranom_outside_claim_v217'));
  assert.equal(ctx.localStorage.getItem('etranom-pending-claim-1044'), null);
  console.log('success ok');
}
/* double tap: one deduction, one RPC */
{
  const { ctx, calls } = boot([{ body: okBody }]);
  ctx.claimPlot(8, 83); ctx.claimPlot(8, 83);
  assert.equal(ctx.S.coins, 306);
  await until(() => !ctx.__instantPending1044);
  assert.equal(calls.length, 1, 'double tap registers once');
  console.log('double tap ok');
}
/* transient 504 then success: never rolls back */
{
  const { ctx } = boot([
    { ok: false, status: 504, body: { message: 'gateway timeout' } },
    { body: okBody },
  ]);
  ctx.claimPlot(8, 83);
  await sleep(300);
  assert.equal(ctx.S.coins, 306, 'transient keeps optimistic purchase');
  assert(ctx.S.plot, 'transient keeps plot');
  await until(() => !ctx.__instantPending1044);
  assert.equal(ctx.S.coins, 306);
  console.log('transient ok');
}
/* insufficient cloud coins: flush for real, retry, reapply once */
{
  const { ctx, calls } = boot([
    { ok: false, status: 400, body: { message: 'insufficient coins in cloud save' } },
    { body: okBody },
  ]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044);
  assert.equal(calls.length, 2);
  assert.equal(ctx.S.coins, 306, 'coins leave exactly once after flush-retry');
  assert(ctx.S.plot);
  console.log('insufficient flush-retry ok');
}
/* cloud save missing: flush creates/lands it, retry registers
   (v1145 root path: this used to roll back for good) */
{
  const { ctx, calls } = boot([
    { ok: false, status: 400, body: { message: 'cloud save missing' } },
    { body: okBody },
  ]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044);
  assert.equal(calls.length, 2);
  assert.equal(ctx.S.coins, 306);
  assert(ctx.S.plot, 'plot registered after cloud-save flush');
  console.log('cloud-save-missing flush-retry ok');
}
/* flush never lands: purchase stays, no final rollback */
{
  const { ctx } = boot([
    { ok: false, status: 400, body: { message: 'insufficient coins in cloud save' } },
    { body: okBody },
  ], { flushLands: false });
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044, 12000);
  assert(ctx.S.plot, 'unlanded flush never rolls the purchase back for good');
  assert.equal(ctx.S.coins, 306);
  console.log('unlanded flush keeps purchase ok');
}
/* definite taken: exact rollback + real reason */
{
  const { ctx, toasts } = boot([
    { ok: false, status: 400, body: { message: 'plot taken or you already own a plot' } },
  ]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044);
  assert.equal(ctx.S.coins, 506, 'exact coin rollback');
  assert.equal(ctx.S.plot, null);
  assert(toasts.some(t => t.includes('گرفته شده')), 'real reason shown');
  console.log('definite rollback ok');
}
/* reload pending: record resumes, ownership+coins persist once */
{
  const ls = store();
  ls.setItem('etranom-pending-claim-1044', JSON.stringify({
    uid: 'uid-1', d: 8, p: 83, cost: 200, at: Date.now(),
    beforeCoins1059: 506, baseCoins1059: 306,
  }));
  const { ctx, calls } = boot([{ body: { ...okBody, already_owned: true } }],
    { localStorage: ls });
  await until(() => calls.length >= 1 && !ctx.__instantPending1044);
  assert.equal(calls.length, 1, 'pending confirm resumed after reload');
  assert(ctx.S.plot && ctx.S.plot.plot === 83);
  assert.equal(ctx.S.coins, 306, 'reload deduction exactly once');
  console.log('reload pending ok');
}
console.log('ALL PASS plot purchase register v1145');
