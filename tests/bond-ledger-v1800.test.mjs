/* v1800 ash-bond dead-end fixed: Ren's seal ledger.
   Disposable synthetic state only; fee floor never spent. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

function makeCtx(state) {
  const ctx = { console };
  ctx.window = ctx;
  ctx.S = state;
  ctx.fa = n => String(n);
  ctx.hudCalls = 0; ctx.saveCalls = 0; ctx.marketCalls = 0;
  ctx.hud = () => { ctx.hudCalls++; };
  ctx.save = () => { ctx.saveCalls++; };
  ctx.beep = () => {};
  ctx.toasts = [];
  ctx.toast = m => { ctx.toasts.push(m); };
  ctx.panel = { innerHTML: '' };
  ctx.$ = () => ctx.panel;
  ctx.showMarket = async () => {
    ctx.marketCalls++;
    ctx.panel.innerHTML = '<h2>🏺 بازار خاکستر رن</h2>' +
      '<div class="row closeRow"></div>';
    return 'market';
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(
    'assets/bond-ledger-v1800.js', 'utf8'), ctx);
  return ctx;
}

/* locked below/at floor: nothing spendable, exact missing shown */
{
  const ctx = makeCtx({ ashBond: 75, coins: 0, pot: 0, profVigor: 0 });
  const api = ctx.window.__bondLedger1800;
  ok(api && api.extraButton === false && api.newSql === false,
    'api exposed, no extra HUD button/SQL');
  ok(api.floor === 75 && api.excessOf(ctx.S) === 0,
    'at floor excess is zero');
  ok(api.feeOf(ctx.S) === 2, 'fee 2% at 75');
  ok(api.feeOf({ ashBond: 30 }) === 3 &&
     api.feeOf({ ashBond: 10 }) === 4 &&
     api.feeOf({ ashBond: 9 }) === 5, 'fee ladder 10/30/75 exact');
  const rows = api.rows(ctx.S);
  ok(rows.length === 3 && rows.every(r => !r.can),
    'all offers locked at floor');
  ok(rows[0].why.includes('10') && rows[2].why.includes('15'),
    'exact missing excess named');
  ctx.window.spendBond1800('purse');
  ok(ctx.S.ashBond === 75 && ctx.S.coins === 0 &&
     ctx.saveCalls === 0, 'locked spend changes nothing');
}

/* spend excess only: bond stops at floor, grant exact, saved */
{
  const ctx = makeCtx({ ashBond: 90, coins: 100, pot: 3, profVigor: 50 });
  const api = ctx.window.__bondLedger1800;
  ok(api.excessOf(ctx.S) === 15, 'excess above floor counted');
  ctx.window.spendBond1800('glove');
  ok(ctx.S.ashBond === 75, 'bond never below floor 75');
  ok(ctx.S.profVigor === 90, 'vigor +40 exact');
  ok(ctx.saveCalls === 1 && ctx.hudCalls === 1,
    'hud+save exactly once');
  ok(ctx.marketCalls === 1, 'market refreshed after spend');
  ctx.window.spendBond1800('purse');
  ok(ctx.S.ashBond === 75 && ctx.S.coins === 100,
    'no excess left, second spend refused');
}

/* each offer grants its own capped system */
{
  const ctx = makeCtx({ ashBond: 200, coins: 0, pot: 0, profVigor: 0 });
  ctx.window.spendBond1800('purse');
  ok(ctx.S.coins === 300 && ctx.S.ashBond === 190,
    'purse: 10 excess -> 300 coins');
  ctx.window.spendBond1800('jar');
  ok(ctx.S.pot === 5 && ctx.S.ashBond === 180,
    'jar: 10 excess -> 5 pot');
  ctx.window.spendBond1800('glove');
  ok(ctx.S.profVigor === 40 && ctx.S.ashBond === 165,
    'glove: 15 excess -> 40 vigor');
  ctx.window.spendBond1800('nope');
  ok(ctx.S.ashBond === 165, 'unknown offer refused');
}

/* caps: partial grant honest, full cap deducts nothing */
{
  const ctx = makeCtx({ ashBond: 200, coins: 999999900,
    pot: 9999, profVigor: 100 });
  const api = ctx.window.__bondLedger1800;
  const rows = api.rows(ctx.S);
  ok(rows[0].gain === 99 && rows[0].can,
    'partial coin headroom is the honest gain');
  ok(!rows[1].can && !rows[2].can, 'full caps locked');
  ctx.window.spendBond1800('jar');
  ok(ctx.S.ashBond === 200 && ctx.S.pot === 9999,
    'full cap deducts no bond');
  ctx.window.spendBond1800('purse');
  ok(ctx.S.coins === 999999999 && ctx.S.ashBond === 190,
    'partial grant capped exactly');
}

/* forged bond values clamped like restore */
{
  const ctx = makeCtx({ ashBond: 1e9, coins: 0, pot: 0, profVigor: 0 });
  const api = ctx.window.__bondLedger1800;
  ok(api.bondOf(ctx.S) === 100000, 'bond clamped to 100000');
  ok(api.bondOf({ ashBond: -5 }) === 0 &&
     api.bondOf({ ashBond: 'x' }) === 0 &&
     api.bondOf(null) === 0, 'forged bond reads zero');
}

/* injection: once, before close row, market panel only */
{
  const ctx = makeCtx({ ashBond: 90, coins: 0, pot: 0, profVigor: 0 });
  const api = ctx.window.__bondLedger1800;
  const html = '<h2>🏺 بازار خاکستر رن</h2>' +
    '<div class="row closeRow"></div>';
  const once = api.marketHtml(html, ctx.S);
  ok(once.includes('data-bond-ledger1800') &&
     once.indexOf('دفتر مهر رن') <
       once.indexOf('closeRow'), 'ledger before close row');
  ok(api.marketHtml(once, ctx.S) === once,
    'duplicate injection refused');
  ok(api.marketHtml('<h2>پنل دیگر</h2>', ctx.S) ===
     '<h2>پنل دیگر</h2>', 'non-market panel untouched');
  ok(api.marketHtml(null, ctx.S) === null,
    'non-string html untouched');
}

/* wrapped showMarket: original once, ledger injected after */
{
  const ctx = makeCtx({ ashBond: 90, coins: 0, pot: 0, profVigor: 0 });
  const out = await ctx.showMarket();
  ok(out === 'market' && ctx.marketCalls === 1,
    'original showMarket once, return kept');
  ok(ctx.panel.innerHTML.includes('دفتر مهر رن'),
    'ledger visible in live market panel');
}

/* wiring: module after companion-live-role, versions v1800 */
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('content="2026-12-30-etranom-v1800"'),
  'index meta v1800');
ok(index.includes('assets/bond-ledger-v1800.js?v=1800'),
  'module tag present');
ok(index.indexOf('assets/companion-live-role-v1799.js') <
   index.indexOf('assets/bond-ledger-v1800.js'),
  'module loads after v1799');
ok(index.includes('assets/preload-manifest-v1800.json?v=1800') &&
   index.includes("version!=='v1800'"), 'manifest fetch v1800');
ok(fs.readFileSync('sw.js', 'utf8')
  .includes("etranom-assets-v1800"), 'SW cache v1800');
ok(fs.readFileSync('assets/main.js', 'utf8')
  .includes("BUILD='2026-12-30-etranom-v1800'"), 'BUILD v1800');
ok(!fs.existsSync('assets/preload-manifest-v1799.json'),
  'old manifest deleted');

const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1800.json', 'utf8'));
ok(man.version === 'v1800' && man.count === man.files.length,
  'manifest version/count');
ok(man.files.some(f => f.u === 'assets/bond-ledger-v1800.js'),
  'manifest includes new module');
let bytes = 0;
for (const f of man.files) {
  const d = fs.readFileSync(f.u);
  bytes += d.length;
  ok(d.length === f.s &&
    crypto.createHash('sha256').update(d).digest('hex')
      .slice(0, 16) === f.h, 'hash+size ' + f.u);
}
ok(bytes === man.totalBytes, 'manifest totalBytes exact');

console.log(`bond-ledger-v1800: ${total - fail}/${total}` +
  (fail ? ` (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
