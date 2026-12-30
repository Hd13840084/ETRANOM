/* v1802 Bram motion-video application: exact 4 approved clips,
   lazy + cached, never in unified preload, static fallback,
   only Bram changes. Synthetic harness only. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const src = fs.readFileSync('assets/bram-motion-v1802.js', 'utf8');
const idx = fs.readFileSync('index.html', 'utf8');
const main = fs.readFileSync('assets/main.js', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1802.json', 'utf8'));

ok(idx.includes('content="2026-12-30-etranom-v1802"'), 'index meta v1802');
ok(main.includes("BUILD='2026-12-30-etranom-v1802'"), 'main BUILD v1802');
ok(sw.includes("CACHE='etranom-assets-v1802'"), 'sw cache v1802');
ok(idx.includes('preload-manifest-v1802.json?v=1802'), 'manifest fetch v1802');
ok(idx.includes("version!=='v1802'"), 'manifest version check v1802');
ok(idx.indexOf('bram-motion-v1802.js?v=1802') >
   idx.indexOf('bond-ledger-v1800.js?v=1800'),
  'bram module loads after npc-static chain');
ok(man.version === 'v1802' && man.count === man.files.length,
  'manifest v1802 count exact');
ok(!man.files.some(f => f.u.endsWith('.webm')),
  'no webm clip in unified preload');
ok(man.files.some(f => f.u === 'assets/bram-motion-v1802.js'),
  'bram module in manifest');
for (const f of man.files) {
  const d = fs.readFileSync(f.u);
  ok(d.length === f.s &&
     crypto.createHash('sha256').update(d).digest('hex')
       .slice(0, 16) === f.h, 'manifest hash ' + f.u);
}
ok(man.totalBytes === man.files.reduce((a, f) => a + f.s, 0),
  'manifest totalBytes exact');

const CLIPS = {
  'bram-idle.webm': 276895, 'bram-walk.webm': 102865,
  'bram-talk.webm': 247216, 'bram-work-inside.webm': 383043 };
let clipTotal = 0;
for (const [name, size] of Object.entries(CLIPS)) {
  const p = 'assets/bram-motion-v1801/' + name;
  ok(fs.existsSync(p) && fs.statSync(p).size === size,
    'exact compressed clip ' + name + ' ' + size);
  ok(src.includes(p), 'module references ' + p);
  clipTotal += size;
}
ok(clipTotal === 1010019, 'four clips total 1,010,019B');
ok(!src.includes('.mp4'), 'no raw mp4 in module');
ok(src.includes("canPlayType('video/webm; codecs=\"vp9\"')"),
  'vp9 support gate');
ok(src.includes('caches.open(CACHE)'), 'device cache lazy load');
ok(src.includes("n.b.id!=='smith'"), 'only Bram outside');
ok(src.includes("role!=='smith'"), 'only Bram inside');
ok(src.includes("st.mode==='walk'?'walk'"), 'walk state from patrol');
ok(src.includes('outsideAt') && src.includes('insideAt'),
  'real movement state machines');
ok(src.includes('IN_COUNTER') && src.includes('IN_FURNACE'),
  'counter idle and furnace work spots');
ok(src.includes("st.mode==='work'?'work'"), 'work clip inside smithy');
ok(src.includes('staticBram'), 'static fallback kept');

/* Behaviour: unsupported VP9 -> static Bram, other NPC untouched,
   interior smith label contract kept. */
function makeCtx(supported) {
  const ctx = { console };
  ctx.window = ctx;
  ctx.hero = { x: -9999, y: -9999 }; ctx.T = 0;
  ctx.S = { quests: {} };
  ctx.dist = (a, b, c, d) => Math.hypot(a - c, b - d);
  ctx.labels = [];
  ctx.label = (...a) => ctx.labels.push(a);
  ctx.x = { save() {}, restore() {}, translate() {}, scale() {},
    drawImage() { ctx.draws++; } };
  ctx.draws = 0; ctx.staticDraws = 0; ctx.origDraws = 0;
  ctx.npcState = n => ({ x: n.x, y: n.y, dir: 1, mode: n.mode });
  ctx.drawNpc = () => { ctx.origDraws++; };
  ctx.__npcStatic1798 = {
    designFor: () => ['smith'],
    drawWhole: () => { ctx.staticDraws++; return true; } };
  ctx.__drawMatureInteriorNpc1297 = () => { ctx.origDraws++; return true; };
  ctx.__drawInteriorNpcEarly1400 = () => { ctx.origDraws++; return 116; };
  ctx.document = { createElement: () => ({
    canPlayType: () => supported ? 'probably' : '',
    setAttribute() {}, addEventListener() {}, pause() {},
    paused: true, readyState: 0, videoWidth: 0 }) };
  ctx.fetch = async () => ({ ok: false, status: 0 });
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  return ctx;
}
{
  const ctx = makeCtx(false);
  const api = ctx.window.__bramMotion1802;
  ok(api && api.version === 'v1802' && api.lazy && api.cached &&
     api.inPreload === false && api.staticFallback && api.onlyBram &&
     api.extraButton === false && api.newSql === false,
    'api flags exact');
  ok(api.supported() === false, 'unsupported detected');
  ctx.drawNpc({ b: { id: 'smith', npc: 'برام', icon: '🔨', acc: '#fff' },
    x: 10, y: 10, mode: 'idle' });
  ok(ctx.staticDraws === 1 && ctx.draws === 0,
    'unsupported falls back to static Bram');
  ctx.drawNpc({ b: { id: 'guild', npc: 'تورن' }, x: 0, y: 0, mode: 'idle' });
  ok(ctx.origDraws === 1, 'other NPC uses original painter');
  const r = ctx.__drawMatureInteriorNpc1297(5, 5, 'smith', 'برام', 1);
  ok(r === true && ctx.staticDraws === 2 && ctx.labels.length >= 1,
    'interior smith static fallback + label');
  ok(ctx.__drawInteriorNpcEarly1400(5, 5, 'smith', 1) === 116,
    'early interior hook returns 116');
  ctx.__drawMatureInteriorNpc1297(5, 5, 'guild', 'تورن', 1);
  ok(ctx.origDraws === 2, 'other interior NPC untouched');
}
{
  /* v1802 movement proof: position really changes in walk,
     stops in idle/talk/work, direction flips, inside alternates
     counter idle -> walk -> furnace work -> walk back. */
  const ctx = makeCtx(false);
  const api = ctx.window.__bramMotion1802;
  const o0 = api.outsideAt(3), o1 = api.outsideAt(7),
        o2 = api.outsideAt(8), o3 = api.outsideAt(11),
        o4 = api.outsideAt(14.5);
  ok(o0.mode === 'idle' && o0.x === 660, 'outside idle west fixed');
  ok(o1.mode === 'walk' && o2.mode === 'walk' && o2.x - o1.x > 100,
    'outside walk position really moves east ' + o1.x + '->' + o2.x);
  ok(o3.mode === 'talk' && o3.x === 960 && o3.dir === -1,
    'outside talk east facing back');
  ok(o4.mode === 'walk' && o4.dir === -1 && o4.x < 960,
    'outside walk back west');
  const i0 = api.insideAt(4), i1 = api.insideAt(10),
        i2 = api.insideAt(18), i3 = api.insideAt(30);
  ok(i0.mode === 'idle' && i0.x === 180 && i0.y === 760,
    'inside fixed idle beside counter');
  ok(i1.mode === 'walk' && (i1.x !== 180 || i1.y !== 760),
    'inside really walks toward furnace');
  ok(i2.mode === 'work' && i2.x === 560 && i2.y === 820,
    'inside work beside furnace/anvil');
  ok(i3.mode === 'walk', 'inside walks back to counter');
  /* npcState override: Bram moves, other NPC generic. */
  ctx.T = 7;
  const bram = { b: { id: 'smith' }, scene: 'city', x: 0, y: 0 };
  const st1 = ctx.npcState(bram);
  ctx.T = 8;
  const st2 = ctx.npcState(bram);
  ok(st1.mode === 'walk' && st2.x - st1.x > 100,
    'npcState Bram walk moves ' + st1.x + '->' + st2.x);
  const other = ctx.npcState({ b: { id: 'guild' }, scene: 'city',
    x: 5, y: 6, mode: 'idle' });
  ok(other.x === 5 && other.y === 6, 'other NPC state untouched');
}
console.log('bram-motion-v1802: ' + (total - fail) + '/' + total);
if (fail) process.exit(1);
