/* v1801 Bram motion-video application: exact 4 approved clips,
   lazy + cached, never in unified preload, static fallback,
   only Bram changes. Synthetic harness only. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const src = fs.readFileSync('assets/bram-motion-v1801.js', 'utf8');
const idx = fs.readFileSync('index.html', 'utf8');
const main = fs.readFileSync('assets/main.js', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1801.json', 'utf8'));

ok(idx.includes('content="2026-12-30-etranom-v1801"'), 'index meta v1801');
ok(main.includes("BUILD='2026-12-30-etranom-v1801'"), 'main BUILD v1801');
ok(sw.includes("CACHE='etranom-assets-v1801'"), 'sw cache v1801');
ok(idx.includes('preload-manifest-v1801.json?v=1801'), 'manifest fetch v1801');
ok(idx.includes("version!=='v1801'"), 'manifest version check v1801');
ok(idx.indexOf('bram-motion-v1801.js?v=1801') >
   idx.indexOf('bond-ledger-v1800.js?v=1800'),
  'bram module loads after npc-static chain');
ok(man.version === 'v1801' && man.count === man.files.length,
  'manifest v1801 count exact');
ok(!man.files.some(f => f.u.endsWith('.webm')),
  'no webm clip in unified preload');
ok(man.files.some(f => f.u === 'assets/bram-motion-v1801.js'),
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
ok(src.includes("nearHero)?'talk':'idle'"), 'talk near hero else idle');
ok(src.includes("drawClip('work'"), 'work clip inside smithy');
ok(src.includes('staticBram'), 'static fallback kept');

/* Behaviour: unsupported VP9 -> static Bram, other NPC untouched,
   interior smith label contract kept. */
function makeCtx(supported) {
  const ctx = { console };
  ctx.window = ctx;
  ctx.hero = { x: 0, y: 0 };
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
  const api = ctx.window.__bramMotion1801;
  ok(api && api.version === 'v1801' && api.lazy && api.cached &&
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
console.log('bram-motion-v1801: ' + (total - fail) + '/' + total);
if (fail) process.exit(1);
