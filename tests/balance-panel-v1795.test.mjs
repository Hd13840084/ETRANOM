/* v1795 Ash Balance panel reachable at Arden's guardhouse.
   Disposable synthetic buildings only; panel logic untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

let svcCalls = 0;
const ctx = { console };
ctx.window = ctx;
ctx.serviceBtns = (b) => { svcCalls++;
  return '<button onclick="showDifficulty()">سختی</button>' +
    '<button onclick="showAdmin()">مدیریت</button>'; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/balance-panel-v1795.js', 'utf8'), ctx);
const api = ctx.window.__balancePanel1795;
ok(api && api.extraButton === false && api.newSql === false,
  'api exposed, no extra HUD button/SQL');

/* guard building gets exactly one balance button, original kept */
const guard = { id: 'guard', svc: 'guard', npc: 'آردن' };
const html = ctx.serviceBtns(guard);
ok(svcCalls === 1, 'original serviceBtns called exactly once');
ok(html.includes('showDifficulty()') && html.includes('showAdmin()'),
  'existing guard buttons kept');
ok((html.match(/showBalance\(\)/g) || []).length === 1,
  'exactly one showBalance button');
ok(html.includes('تراز خاکستر'), 'Persian label present');
ok(html.indexOf('showBalance()') > html.indexOf('showAdmin()'),
  'balance button after existing guard buttons');

/* duplicate guard: re-wrapping the same html adds nothing */
ok(api.btnHtml(html, guard) === html, 'duplicate guard holds');

/* other buildings untouched */
for (const b of [{ id: 'smith', svc: 'smith' },
                 { id: 'guild', svc: 'guild' },
                 { id: 'market', svc: 'market' }, null, undefined, {}]) {
  const before = svcCalls;
  const out = ctx.serviceBtns(b);
  ok(svcCalls === before + 1, 'original called once for ' +
    (b && b.id || 'none'));
  ok(!out.includes('showBalance()'),
    'no balance button for ' + (b && b.id || 'none'));
}
ok(api.isGuard({ svc: 'guard' }) && api.isGuard({ id: 'guard' }) &&
   !api.isGuard({ svc: 'smith' }) && !api.isGuard(null),
  'isGuard exact');
ok(api.btnHtml(null, guard) === null &&
   api.btnHtml(42, guard) === 42, 'non-string html untouched');

/* root proof: showBalance defined once, now called from module */
const bal = fs.readFileSync('assets/balance-security-v226.js', 'utf8');
ok(bal.includes('function showBalance()'), 'panel still defined v226');
const phys = fs.readFileSync('assets/physical-systems-v842.js', 'utf8');
ok(!phys.includes('showBalance'), 'v842 guard row lacked balance (root)');
const uni = fs.readFileSync('assets/unified-physical-v847.js', 'utf8');
ok(uni.includes('تراز خاکستر — بالانس و امنیت'),
  'directory promises balance at guardhouse');

/* version stamps + manifest integrity */
const idx = fs.readFileSync('index.html', 'utf8');
ok(idx.includes('2026-12-30-etranom-v1795'), 'index meta v1795');
ok(idx.includes('assets/preload-manifest-v1795.json?v=1795'),
  'index manifest v1795');
ok(idx.includes('assets/balance-panel-v1795.js?v=1795'),
  'index loads balance-panel module');
ok(idx.indexOf('balance-panel-v1795') >
   idx.indexOf('stone-carving-v1794'),
  'module loaded after stone-carving (final)');
ok(fs.readFileSync('assets/main.js', 'utf8')
  .includes("BUILD='2026-12-30-etranom-v1795'"), 'main BUILD v1795');
ok(fs.readFileSync('sw.js', 'utf8')
  .includes("CACHE='etranom-assets-v1795'"), 'sw cache v1795');
ok(!fs.existsSync('assets/preload-manifest-v1794.json'),
  'old manifest deleted');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1795.json', 'utf8'));
ok(man.version === 'v1795' && man.count === man.files.length,
  'manifest version/count');
ok(man.files.some(f => f.u === 'assets/balance-panel-v1795.js'),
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

console.log(`balance-panel-v1795: ${total - fail}/${total}` +
  (fail ? ` (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
