/* v1797 Bram armor service emits event('armor') on real success.
   Disposable synthetic state only; prices/defense untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const events = [];
let svcCalls = [];
const ctx = { console };
ctx.window = ctx;
ctx.S = { coins: 200, defBonus: 10 };
ctx.event = (k) => { events.push(k); };
/* synthetic svc mirroring main.js guards for armor + one other */
ctx.svc = (k) => {
  svcCalls.push(k);
  if (k === 'armor') {
    if (ctx.S.defBonus >= 5000) return 'cap';
    if (ctx.S.coins < 50) return 'poor';
    ctx.S.coins -= 50; ctx.S.defBonus += 1; return 'done';
  }
  if (k === 'carpenter') { ctx.event('armor'); return 'settlement'; }
  return 'other';
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/armor-service-event-v1797.js', 'utf8'), ctx);
const api = ctx.window.__armorServiceEvent1797;
ok(api && api.extraButton === false && api.newSql === false,
  'api exposed, no extra HUD button/SQL');

/* real success: exactly one armor event, original result kept */
ok(ctx.svc('armor') === 'done', 'original return kept');
ok(ctx.S.coins === 150 && ctx.S.defBonus === 11,
  'price and +1 defense untouched');
ok(events.length === 1 && events[0] === 'armor',
  'one armor event on success');
ctx.svc('armor');
ok(events.length === 2, 'second success emits again');

/* failed payment: no event */
ctx.S.coins = 10;
ok(ctx.svc('armor') === 'poor', 'poor guard kept');
ok(events.length === 2, 'no event when payment fails');

/* cap guard: no event, nothing deducted */
ctx.S.coins = 500; ctx.S.defBonus = 5000;
ok(ctx.svc('armor') === 'cap', 'cap guard kept');
ok(events.length === 2 && ctx.S.coins === 500,
  'no event and no deduction at cap');

/* other services untouched; settlement armor not doubled */
ok(ctx.svc('smith') === 'other' && events.length === 2,
  'other service emits nothing extra');
ok(ctx.svc('carpenter') === 'settlement' &&
   events.length === 3 && events[2] === 'armor',
  'settlement armor single event, no double');
ok(svcCalls.join(',') ===
   'armor,armor,armor,armor,smith,carpenter',
  'original svc called exactly once per call');

/* pure guard */
ok(api.armorHappened(null, { coins: 1, defBonus: 1 }) === false &&
   api.armorHappened({ coins: 1, defBonus: 1 }, null) === false,
  'null snapshot safe');
ok(api.armorHappened({ coins: 100, defBonus: 1 },
     { coins: 100, defBonus: 1 }) === false, 'no change no event');
ok(api.armorHappened({ coins: 100, defBonus: 1 },
     { coins: 50, defBonus: 2 }) === true, 'real change detected');

/* root proof: city armor branch emitted nothing, settlement
   armor services and every other paid service emit theirs */
const main = fs.readFileSync('assets/main.js', 'utf8');
const svcAt = main.indexOf('function svc(k,price)');
const seg = main.slice(svcAt, svcAt + 9000);
const armorBranch = seg.match(
  /if\(k==='armor'\)\{[\s\S]*?\}\n/);
ok(armorBranch && !armorBranch[0].includes("event('armor')"),
  'root: city armor branch had no event');
ok((seg.match(/event\('armor'\)/g) || []).length === 2,
  'root: only carpenter+stone emitted armor');
for (const ev of ['mount', 'smith', 'rest', 'potion', 'heal',
                  'ench', 'bless', 'sell'])
  ok(seg.includes("event('" + ev + "')"),
     'other service event present: ' + ev);
ok(main.includes("event:'armor'") ||
   main.includes('event:"armor"') ||
   seg.includes("event('armor')"),
  'armor quests/errands exist to complete');

/* version stamps + manifest integrity */
const idx = fs.readFileSync('index.html', 'utf8');
ok(idx.includes('2026-12-30-etranom-v1797'), 'index meta v1797');
ok(idx.includes('assets/preload-manifest-v1797.json?v=1797'),
  'index manifest v1797');
ok(idx.includes('assets/armor-service-event-v1797.js?v=1797'),
  'index loads armor-service-event module');
ok(idx.indexOf('armor-service-event-v1797') >
   idx.indexOf('temper-live-v1796'),
  'module loaded after temper-live (final)');
ok(main.includes("BUILD='2026-12-30-etranom-v1797'"),
  'main BUILD v1797');
ok(fs.readFileSync('sw.js', 'utf8')
  .includes("CACHE='etranom-assets-v1797'"), 'sw cache v1797');
ok(!fs.existsSync('assets/preload-manifest-v1796.json'),
  'old manifest deleted');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1797.json', 'utf8'));
ok(man.version === 'v1797' && man.count === man.files.length,
  'manifest version/count');
ok(man.files.some(f =>
  f.u === 'assets/armor-service-event-v1797.js'),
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

console.log(`armor-service-event-v1797: ${total - fail}/${total}` +
  (fail ? ` (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
