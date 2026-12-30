/* v1785 NPC redesign from scratch + deletion of all NPC/hero/
   race/item/combination/customization images (Eron 2026-12-30).
   NPCs only redesigned; hero/races/items/combinations/
   customization deleted, not redesigned yet. Disposable data. */
import fs from 'node:fs';
import vm from 'node:vm';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

let labels = [];
const ctx = { console, performance,
  S: { quests: {}, heroName: 'Eron' },
  hero: { x: 0, y: 0, dir: 1, moving: false, phase: 0 },
  T: 2.35,
  npcState: n => ({ mode: n._mode || 'idle', x: n.x, y: n.y, dir: 1, phase: .25 }),
  dist: (a, b, c, d) => Math.hypot(a - c, b - d),
  label: (x, y, t) => labels.push(t),
  drawNpc: () => { throw new Error('old drawNpc must be replaced'); },
  drawHero: () => { throw new Error('old drawHero must be replaced'); },
  x: null };
/* recording canvas ctx */
const calls = [];
const mkCtx = () => {
  const c = { fillStyle: '', strokeStyle: '', lineWidth: 1,
    globalAlpha: 1, lineCap: '', lineJoin: '' };
  for (const m of ['save','restore','translate','scale','rotate',
    'beginPath','moveTo','lineTo','quadraticCurveTo','arc',
    'ellipse','closePath'])
    c[m] = () => {};
  c.fill = () => calls.push('fill');
  c.stroke = () => calls.push('stroke');
  return c;
};
ctx.x = mkCtx();
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/npc-redesign-v1785.js', 'utf8'), ctx);
const api = ctx.window.__npcRedesign1785;
ok(api && api.version === 'v1785' && api.extraButton === false &&
   api.newSql === false && api.animeOwnStyle === true, 'module marker');
ok(api.designs === 49, '49 authored NPC designs, got ' + api.designs);

/* every named NPC resolves to its own design */
const named = [['guild','تورن'],['pvp','کای'],['stable','میرا'],
 ['smith','برام'],['inn','الا'],['alch','لیورا'],['clinic','نارا'],
 ['ench','آمون'],['temple','سنا'],['guard','آردن'],['market','رن'],
 ['grain-mill','امید'],['grain-bakery','تالا'],['grain-granary','وارو'],
 ['grain-herbhouse','وسا'],['grain-barn','دامدار'],
 ['root-hunters','داران'],['root-sawmill','اره‌کش'],
 ['root-carpenter','نیما'],['root-apiary','سورین'],
 ['root-herbalist','گیاه‌شناس'],['iron-smelter','روها'],
 ['iron-mine','کاوه'],['iron-stonecutter','بوران'],
 ['iron-hall','سرکارگر معدن'],['iron-cartwright','گاری‌ساز'],
 ['sky-library','استاد دفتر آسمان'],['sky-forge','استاد آذرین'],
 ['sky-alchemy','بانو مهتاب'],['sky-stable','مهتر باد'],
 ['sky-guild','سردار صنف سپیده'],['sky-market','سودابهٔ آسمان'],
 ['sky-temple','موبد ستاره'],['sky-clinic','بانو شفا'],
 ['sky-inn','عموی نسیم'],['outside-carpenter','دارا'],
 ['outside-architect','مهرا'],['region-guard-3','نگهبان منطقه'],
 ['bossroom-guard','نگهبان اتاق باس'],['guest','مهمان']];
for (const [id, name] of named) {
  const d = api.designFor(id, name);
  ok(d && d[1] === name, 'design for ' + id + ' = ' + name);
}
for (let i = 0; i < 8; i++)
  ok(api.designFor('outside-stall-' + i, '').length === 15,
     'stall design ' + i);
/* distinctness: no two designs share palette+prop+hair+garment */
const sigs = new Set(api.designsList.map(d =>
  [d[3], d[4], d[5], d[8], d[9], d[10]].join('|')));
ok(sigs.size >= 45, 'distinct design signatures ' + sigs.size + '/49');
const props = new Set(api.designsList.map(d => d[10]));
ok(props.size >= 20, 'identity props variety ' + props.size);

/* walk pose: opposite legs/arms, stance foot planted */
const w0 = api.poseFor('walk', 0, 0, .4);
const w1 = api.poseFor('walk', .25, 0, .4);
const w2 = api.poseFor('walk', .5, 0, .4);
ok(w1.legL > .9 && w1.legR < -.9, 'walk legs opposite at phase .25');
ok(w2.legL < .1 && w2.legR > -.1, 'walk legs pass at phase .5');
ok(Math.sign(w1.armL) !== Math.sign(w1.legL) &&
   Math.sign(w1.armR) !== Math.sign(w1.legR),
   'walk arms counter-swing legs');
for (let i = 0; i < 20; i++) {
  const p = api.poseFor('walk', i / 20, 0, .4);
  ok(p.liftL === 0 || p.liftR === 0,
     'one foot planted phase ' + i / 20);
  ok(p.liftL >= 0 && p.liftR >= 0, 'foot lift never below ground');
}
/* talk: mouth + gesture; work: strike cycle; idle: breath+blink */
const talk = api.poseFor('talk', 0, 1.3, .4);
ok(talk.mouth > 0 && talk.armR < -.6, 'talk mouth+gesture arm');
const workA = api.poseFor('work', 0, 0, 0);
const workB = api.poseFor('work', 0, .5, 0);
ok(workB.gesture > workA.gesture, 'work strike rises through cycle');
let blinked = false, breathed = false;
for (let t = 0; t < 8; t += .05) {
  const p = api.poseFor('idle', 0, t, .4);
  if (p.blink > .5) blinked = true;
  if (Math.abs(p.bob) > .5) breathed = true;
}
ok(blinked && breathed, 'idle blink + breath');

/* drawBody paints a full body for every design + action */
for (const d of api.designsList)
  for (const action of ['idle', 'walk', 'talk', 'work']) {
    calls.length = 0;
    const h = api.drawBody(mkCtx(), d, 100, 200, 104, 1, action, .25, 1.7, .42);
    ok(h === 104 && calls.length > 25,
       'draw ' + d[0] + ' ' + action + ' calls=' + calls.length);
  }
/* outdoor drawNpc + interior/sky painters + hero temp fallback */
labels = [];
ctx.drawNpc({ b: { id: 'smith', npc: 'برام', icon: '🔨', acc: '#fff' },
  x: 10, y: 20, _mode: 'work' });
ok(labels.some(t => t.includes('برام')), 'drawNpc label with body');
ok(ctx.window.__drawInteriorNpcEarly1400(0, 0, 'market', 1, false, 0) === 112,
   'interior painter new body');
ok(ctx.window.__drawMatureInteriorNpc1297(0, 0, 'sky-forge', 'استاد آذرین', 1, true, .3) === true,
   'sky interior painter new body');
ok(ctx.window.__drawMatureNpc1296(0, 0, 'بانو مهتاب') === true,
   'sky painter new body');
labels = [];
ctx.drawHero();
ok(labels.length === 1, 'hero temporary fallback body + label');
ok(ctx.window.__drawDetailedHero1372(0, 0, 108, 1, 0, true) === true,
   'hero detailed fallback replaced');

/* deletion: no old category images on disk, no runtime refs */
const gone = ['assets/npc-ash-v1370.webp','assets/npc-sky-v1370.webp',
 'assets/characters-v1583.webp','assets/hero-warrior-painted-v239.webp',
 'assets/races-balanced-v1412.webp','assets/items-weapons-v1261.webp',
 'assets/transform-armor-v1296.webp','assets/custom-approved-face-v1299.webp',
 'assets/customization-v1257.webp','assets/classes','assets/characters'];
for (const f of gone) ok(!fs.existsSync(f), 'deleted ' + f);
const runtime = ['index.html', 'sw.js',
  ...fs.readdirSync('assets').filter(f => f.endsWith('.js'))
    .map(f => 'assets/' + f)];
const badRef = /assets\/(npc-|hero-|races-|items-|custom|transform-|characters-v1583|gunner-|gun-rifle|class-skills|entry-class|movement-grounded|mature-redesign|animations-master|settlement-npc)[A-Za-z0-9_.\-]*\.webp/;
let bad = [];
for (const f of runtime) {
  const s = fs.readFileSync(f, 'utf8');
  if (badRef.test(s)) bad.push(f);
}
ok(bad.length === 0, 'no runtime refs to deleted images: ' + bad.join(','));
/* world art untouched */
for (const f of ['assets/settlements/grainfield.webp',
  'assets/interiors/guild.webp'])
  ok(fs.existsSync(f), 'world art kept ' + f);
ok(fs.readdirSync('assets/regions').length > 100, 'region art kept');

/* version stamps + module order before v1778 reactions */
const idx = fs.readFileSync('index.html', 'utf8');
ok(idx.includes('2026-12-30-etranom-v1785') &&
   idx.includes('preload-manifest-v1785.json'), 'index v1785 stamps');
ok(idx.indexOf('npc-redesign-v1785.js') <
   idx.indexOf('npc-companion-reactions-v1778.js'),
   'redesign loads before v1778 reactions wrap');
ok(fs.readFileSync('assets/main.js', 'utf8')
     .includes("BUILD='2026-12-30-etranom-v1785'"), 'badge v1785');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1785'),
   'sw cache v1785');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1785.json', 'utf8'));
ok(man.version === 'v1785' && man.count === man.files.length,
   'manifest v1785 count');
ok(man.files.some(f => f.u === 'assets/npc-redesign-v1785.js'),
   'manifest has redesign module');
ok(!man.files.some(f => badRef.test(f.u)),
   'manifest has no deleted images');

console.log(total - fail + '/' + total + ' passed');
process.exit(fail ? 1 : 0);
