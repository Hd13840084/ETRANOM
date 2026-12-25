/* v1146 server plot registration: Eron live got 'purchase not
   registered on server'. Live probe: function exists, anon
   gets 401/42501 permission denied. Shipped instant-claim
   IIFE in a vm: permission/PGRST202/not-authenticated/unknown
   answers never roll back, session refreshes, registration
   lands; only taken/not-active/insufficient roll back; RPC
   body arg names/types exact. */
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
  const toasts = [], calls = [], optsSeen = [];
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
      calls.push(url); optsSeen.push(o);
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
  ctx.__etranomRefresh1030 = async () => { ctx.refreshed = (ctx.refreshed||0)+1; return true; };
  return { ctx, toasts, calls, optsSeen };
}
const okBody = { district: 8, plot: 83, house_type: 0, coin_cost: 200, coins: 306, save_updated_at: 't1' };
async function until(fn, ms = 4000) {
  const t0 = Date.now();
  while (!fn()) { if (Date.now() - t0 > ms) throw new Error('timeout'); await sleep(25); }
}

/* exact RPC body + auth headers */
{
  const { ctx, calls, optsSeen } = boot([{ body: okBody }]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044);
  assert.equal(calls.length, 1);
  assert(calls[0].endsWith('/rest/v1/rpc/etranom_outside_claim_v217'));
  assert.deepEqual(JSON.parse(optsSeen[0].body),
    { p_district: 8, p_plot: 83, p_name: 'Eron' },
    'arg names/types exact vs SQL (integer,integer,text)');
  assert.equal(optsSeen[0].headers.apikey, 'k');
  assert.equal(optsSeen[0].headers.Authorization, 'Bearer tok');
  console.log('exact body+headers ok');
}
/* Eron live answer: 401/42501 permission denied, then the
   refreshed authenticated token registers; never rollback */
{
  const { ctx, toasts } = boot([
    { ok: false, status: 401, body: { code: '42501',
      message: 'permission denied for function etranom_outside_claim_v217' } },
    { body: okBody },
  ]);
  ctx.claimPlot(8, 83);
  await sleep(300);
  assert.equal(ctx.S.coins, 306, 'permission answer keeps coins deducted once');
  assert(ctx.S.plot, 'permission answer keeps ownership');
  assert(!toasts.some(t => t.includes('ثبت نشد')),
    'no not-registered toast');
  await until(() => !ctx.__instantPending1044);
  assert.equal(ctx.S.coins, 306);
  assert(ctx.S.plot && ctx.S.plot.plot === 83, 'registration landed');
  assert(ctx.refreshed >= 1, 'session refreshed for authenticated token');
  console.log('permission denied then registers ok');
}
/* PGRST202 function/schema-cache answer: pending, then lands */
{
  const { ctx } = boot([
    { ok: false, status: 404, body: { code: 'PGRST202',
      message: 'Could not find the function public.etranom_outside_claim_v217 in the schema cache' } },
    { body: okBody },
  ]);
  ctx.claimPlot(8, 83);
  await sleep(300);
  assert(ctx.S.plot && ctx.S.coins === 306, 'PGRST202 never rolls back');
  await until(() => !ctx.__instantPending1044);
  assert(ctx.S.plot, 'registered after schema cache healed');
  console.log('PGRST202 then registers ok');
}
/* not authenticated + unknown thrown: pending, then lands */
{
  const { ctx } = boot([
    { ok: false, status: 400, body: { message: 'not authenticated' } },
    { throw: 'weird unknown failure' },
    { body: okBody },
  ]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044, 8000);
  assert(ctx.S.plot && ctx.S.coins === 306,
    'auth/unknown answers keep purchase until it lands');
  console.log('not-authenticated+unknown then registers ok');
}
/* definite taken still exact rollback + real reason */
{
  const { ctx, toasts } = boot([
    { ok: false, status: 400,
      body: { message: 'plot taken or you already own a plot' } },
  ]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044);
  assert.equal(ctx.S.coins, 506);
  assert.equal(ctx.S.plot, null);
  assert(toasts.some(t => t.includes('گرفته شده')));
  console.log('definite taken rollback ok');
}
/* insufficient after landed flush still final, coins intact */
{
  const { ctx, toasts } = boot([
    { ok: false, status: 400, body: { message: 'insufficient coins in cloud save' } },
    { ok: false, status: 400, body: { message: 'insufficient coins in cloud save' } },
  ]);
  ctx.claimPlot(8, 83);
  await until(() => !ctx.__instantPending1044);
  assert.equal(ctx.S.coins, 506, 'insufficient rollback exact');
  assert(toasts.some(t => t.includes('کافی نیست')));
  console.log('insufficient final ok');
}
console.log('ALL PASS plot claim server register v1146');
