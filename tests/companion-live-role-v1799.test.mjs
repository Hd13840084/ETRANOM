/* v1799 companion role happens in live in-map combat.
   Disposable synthetic state only; card battle untouched. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

function makeCtx(kind, power) {
  const ctx = { console };
  ctx.window = ctx;
  ctx.battle = null;
  ctx.S = { hp: 50, mp: 10, companion: { kind } };
  ctx.maxHp = () => 100;
  ctx.maxMp = () => 14;
  ctx.hudCalls = 0; ctx.saveCalls = 0; ctx.wearCalls = 0;
  ctx.hud = () => { ctx.hudCalls++; };
  ctx.save = () => { ctx.saveCalls++; };
  ctx.wearTick = () => { ctx.wearCalls++; return 'wear'; };
  ctx.companionInfo = () =>
    ctx.S.companion ? { kind: ctx.S.companion.kind, power } : null;
  ctx.statDamage = (att, def) =>
    ({ dmg: 30, miss: false, crit: false, type: 'phys' });
  ctx.__rt1255 = { target: { hp: 100, dead: false } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(
    'assets/companion-live-role-v1799.js', 'utf8'), ctx);
  return ctx;
}

/* ember: hits 1-2 nothing, hit 3 burns by power, floor 1 HP */
{
  const ctx = makeCtx('ember', 20);
  const api = ctx.window.__companionLiveRole1799;
  ok(api && api.extraButton === false && api.newSql === false,
    'api exposed, no extra HUD button/SQL');
  ok(ctx.wearTick('atk') === 'wear' && ctx.wearCalls === 1,
    'original wearTick once, return kept');
  ctx.wearTick('atk');
  ok(ctx.__rt1255.target.hp === 100, 'hits 1-2 no role yet');
  ctx.wearTick('atk');
  ok(ctx.__rt1255.target.hp === 82,
    'hit 3 ember burns power*.9=18');
  ok(ctx.wearCalls === 3, 'wearTick exactly once per hit');
  ctx.__rt1255.target.hp = 5;
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(ctx.__rt1255.target.hp === 1,
    'ember never below 1 HP (kill hooks stay player-side)');
  /* card battle: no counting, no double assist */
  ctx.battle = { round: 3 };
  ctx.__rt1255.target.hp = 100;
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(ctx.__rt1255.target.hp === 100,
    'card battle untouched, no double assist');
  /* dead target: no counting */
  ctx.battle = null; ctx.__rt1255.target.dead = true;
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(api.state().hits === 0, 'dead target not counted');
}

/* owl: heal power*1.4 + mana 6, capped, hud/save only on change */
{
  const ctx = makeCtx('owl', 20);
  ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(ctx.S.hp === 50 && ctx.S.mp === 10, 'owl waits for hit 3');
  ctx.wearTick('atk');
  ok(ctx.S.hp === 78 && ctx.S.mp === 14,
    'owl heals 28, mana +6 capped at maxMp');
  ok(ctx.hudCalls === 1 && ctx.saveCalls === 1,
    'hud/save once on real heal');
  ctx.S.hp = 100; ctx.S.mp = 14;
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(ctx.S.hp === 100 && ctx.hudCalls === 1,
    'full HP/MP: no overheal, no save churn');
}

/* wisp: shield power capped 2*power, absorbs foe->hero only */
{
  const ctx = makeCtx('wisp', 20);
  const api = ctx.window.__companionLiveRole1799;
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(api.state().shield === 20, 'wisp shield = power on hit 3');
  const foe = { kind: 'normal' }, hero = { kind: 'class' };
  let r = ctx.statDamage(foe, hero, false);
  ok(r.dmg === 10 && api.state().shield === 0,
    'shield absorbs 20 of 30 foe->hero damage');
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  r = ctx.statDamage(hero, foe, false);
  ok(r.dmg === 30 && api.state().shield === 20,
    'hero->foe damage never absorbed');
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ok(api.state().shield === 40, 'shield capped at twice power');
  ctx.battle = { round: 1 };
  r = ctx.statDamage(foe, hero, false);
  ok(r.dmg === 30 && api.state().shield === 40,
    'card battle shield untouched');
}

/* kind change resets counter/shield; removal resets too */
{
  const ctx = makeCtx('wisp', 20);
  const api = ctx.window.__companionLiveRole1799;
  ctx.wearTick('atk'); ctx.wearTick('atk'); ctx.wearTick('atk');
  ctx.wearTick('atk');
  ok(api.state().shield === 20 && api.state().hits === 1,
    'pre-change state');
  ctx.S.companion = { kind: 'ember' };
  ctx.wearTick('atk');
  ok(api.state().kind === 'ember' && api.state().shield === 0 &&
     api.state().hits === 1, 'kind change resets shield/counter');
  ctx.S.companion = null;
  ctx.wearTick('atk');
  ok(api.state().kind === null && api.state().hits === 0,
    'companion removal resets');
}

/* fault fallback: throwing companionInfo keeps original result */
{
  const ctx = makeCtx('ember', 20);
  ctx.companionInfo = () => { throw new Error('boom'); };
  /* module already wrapped; re-load fresh ctx instead */
  const ctx2 = { console };
  ctx2.window = ctx2; ctx2.battle = null;
  ctx2.S = { hp: 1, mp: 1 };
  ctx2.wearTick = () => 'wear';
  ctx2.companionInfo = () => { throw new Error('boom'); };
  ctx2.__rt1255 = { target: { hp: 9, dead: false } };
  vm.createContext(ctx2);
  vm.runInContext(fs.readFileSync(
    'assets/companion-live-role-v1799.js', 'utf8'), ctx2);
  ok(ctx2.wearTick('atk') === 'wear',
    'throwing companionInfo falls back to original');
}

/* pure helpers */
{
  const ctx = makeCtx('ember', 10);
  const api = ctx.window.__companionLiveRole1799;
  const a = api.roleAmounts(20);
  ok(a.emberDmg === 18 && a.owlHeal === 28 && a.owlMana === 6 &&
     a.shieldGain === 20 && a.shieldCap === 40,
    'role amounts mirror card battle');
  const r = api.absorb(15, 30);
  ok(r.dmg === 15 && r.shield === 0 && r.absorbed === 15,
    'absorb pure math');
  ok(api.absorb(0, 30).dmg === 30 && api.absorb(50, 0).dmg === 0,
    'absorb edges');
}

/* root proof: role logic card-only, live tick generic */
const main = fs.readFileSync('assets/main.js', 'utf8');
ok(main.includes("role:'آسیب آتشین هر ۳ دور'") &&
   main.includes("role:'درمان و مانا هر ۳ دور'") &&
   main.includes("role:'سپر خاکستر هر ۳ دور'"),
  'root: three distinct roles promised');
ok(main.includes('function companionAssist(){const c=companionInfo();if(!c||!battle)return;'),
  'root: companionAssist card-battle only');
const danger = fs.readFileSync(
  'assets/danger-separate-v1161.js', 'utf8');
ok(danger.includes('companion assist in world') &&
   danger.includes('heroStats().derived.physAtk*.22'),
  'root: live assist generic hero-scaled damage');

/* version stamps + manifest integrity */
const idx = fs.readFileSync('index.html', 'utf8');
ok(idx.includes('2026-12-30-etranom-v1799'), 'index meta v1799');
ok(idx.includes('assets/preload-manifest-v1799.json?v=1799'),
  'index manifest v1799');
ok(idx.includes('assets/companion-live-role-v1799.js?v=1799'),
  'index loads companion-live-role module');
ok(idx.indexOf('companion-live-role-v1799') >
   idx.indexOf('armor-service-event-v1797'),
  'module loaded after armor-service-event (final)');
ok(main.includes("BUILD='2026-12-30-etranom-v1799'"),
  'main BUILD v1799');
ok(fs.readFileSync('sw.js', 'utf8')
  .includes("CACHE='etranom-assets-v1799'"), 'sw cache v1799');
ok(!fs.existsSync('assets/preload-manifest-v1798.json'),
  'old manifest deleted');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1799.json', 'utf8'));
ok(man.version === 'v1799' && man.count === man.files.length,
  'manifest version/count');
ok(man.files.some(f =>
  f.u === 'assets/companion-live-role-v1799.js'),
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

console.log(`companion-live-role-v1799: ${total - fail}/${total}` +
  (fail ? ` (${fail} FAIL)` : ''));
process.exit(fail ? 1 : 0);
