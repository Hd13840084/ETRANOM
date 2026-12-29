/* v1774: living monster animation for all 10 regions.
   Loads the real monsterCategory (v252) + the new final drawMonsterFull
   (v1774) in a vm with a recording canvas stub: no fillText exists on
   the stub, so a name plate would throw; every state/region must draw
   a complete body and return true. */
import fs from 'node:fs';
import vm from 'node:vm';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };

const ops = [];
const stubCtx = {
  fillStyle: '', strokeStyle: '', lineWidth: 1, lineCap: '', globalAlpha: 1,
  save() { ops.push('save'); }, restore() { ops.push('restore'); },
  translate() { ops.push('translate'); }, scale() { ops.push('scale'); },
  rotate() { ops.push('rotate'); },
  beginPath() { ops.push('beginPath'); },
  ellipse() { ops.push('ellipse'); }, arc() { ops.push('arc'); },
  moveTo() { ops.push('moveTo'); }, lineTo() { ops.push('lineTo'); },
  quadraticCurveTo() { ops.push('quadraticCurveTo'); },
  closePath() { ops.push('closePath'); },
  fill() { ops.push('fill'); }, stroke() { ops.push('stroke'); },
};
const ctx = {
  console, T: 3.25, x: stubCtx,
  drawMonsterFull: () => false, /* pre-v1774 chain: atlases deleted */
  plateReady: () => false,
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/monster-frames-v252.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync('assets/monster-animation-v1774.js', 'utf8'), ctx);
const A = ctx.window.__monsterAnim1774;
ok(A && A.version === 'v1774' && A.regions === 10, 'api v1774 regions=10');
ok(typeof ctx.drawMonsterFull === 'function', 'drawMonsterFull installed');

/* one representative def per category, names drive monsterCategory */
const NAMES = { quadruped: 'گرگ آزمون', winged: 'خفاش آزمون',
  reptile: 'مار آزمون', humanoid: 'نگهبان آزمون', giant: 'غول آزمون' };
const defFor = (region, cat, slot = 0) =>
  ({ region, zi: 1, slot, name: NAMES[cat], rank: slot >= 8 ? 'boss' : 'normal' });
const STATES = ['idle', 'sleep', 'eat', 'roam', 'chase', 'return',
  'attack', 'hurt', 'dead'];

/* --- region identity: palette, motif, rhythm all distinct --- */
const motifs = new Set(), tempos = new Set(), bodies = new Set(),
  accents = new Set(), atkStyles = new Set();
for (let r = 1; r <= 10; r++) {
  const info = A.region(r);
  motifs.add(info.motif); tempos.add(info.tempo); bodies.add(info.body);
  accents.add(info.accent); atkStyles.add(info.atkStyle);
  ok(info.tempo > 0.5 && info.tempo < 1.5, 'r' + r + ' tempo sane');
}
ok(motifs.size === 10, '10 distinct motifs: ' + [...motifs].join(','));
ok(tempos.size === 10, '10 distinct tempos');
ok(bodies.size === 10, '10 distinct body colours');
ok(accents.size >= 8, 'region accents mostly distinct: ' + accents.size);
ok(atkStyles.size >= 4, 'attack styles vary: ' + [...atkStyles].join(','));

/* --- every region x state: pose is alive and state-true --- */
for (let r = 1; r <= 10; r++) {
  const d = defFor(r, 'quadruped');
  const idle1 = A.pose(d, 'idle', 0, 1.0, 0, 0.3);
  const idle2 = A.pose(d, 'idle', 0, 1.9, 0, 0.3);
  ok(idle1.breath !== idle2.breath, 'r' + r + ' idle breathing moves');
  ok(!idle1.moving && idle1.legLiftL === 0 && idle1.legLiftR === 0,
    'r' + r + ' idle feet planted');
  let blinked = false;
  for (let t = 0; t < 8; t += 0.05)
    if (A.pose(d, 'idle', 0, t, 0, 0.3).eye < 0.3) blinked = true;
  ok(blinked, 'r' + r + ' idle blink happens');
  const sleep = A.pose(d, 'sleep', 0, 2, 0, 0.3);
  ok(sleep.eye <= 0.15 && sleep.headY > 0.03, 'r' + r + ' sleep droop');
  const eat = A.pose(d, 'eat', 0, 2, 0, 0.3);
  ok(eat.headY > 0.03 && eat.mouth > 0.2, 'r' + r + ' eat head-bob+chew');
  /* gait: swing foot lifts, stance foot stays on the ground line,
     legs alternate, bob rises and falls inside one cycle */
  let liftL = 0, liftR = 0, planted = 0, bobMax = 0, bobMin = 9;
  for (let ph = 0; ph < 1; ph += 0.02) {
    const p = A.pose(d, 'roam', ph, 2, 0, 0.3);
    liftL = Math.max(liftL, p.legLiftL); liftR = Math.max(liftR, p.legLiftR);
    if (p.legLiftL === 0 || p.legLiftR === 0) planted++;
    bobMax = Math.max(bobMax, p.bob); bobMin = Math.min(bobMin, p.bob);
    ok(p.legLiftL >= 0 && p.legLiftR >= 0, 'r' + r + ' feet never under ground');
  }
  ok(liftL > 0.02 && liftR > 0.02, 'r' + r + ' both feet step');
  ok(planted > 40, 'r' + r + ' a stance foot is planted most of the cycle');
  ok(bobMax > 0.02 && bobMin < bobMax * 0.3, 'r' + r + ' body bob in gait');
  const roam = A.pose(d, 'roam', 0.25, 2, 0, 0.3);
  const chase = A.pose(d, 'chase', 0.25, 2, 1, 0.3);
  ok(chase.lean > roam.lean && chase.mouth > roam.mouth,
    'r' + r + ' chase leans in, mouth open');
  let atkMax = 0, atkHead = -9, atkMouth = 0;
  for (let t = 0; t < 1; t += 0.02) {
    const p = A.pose(d, 'attack', 0, t, 1, 0.3);
    atkMax = Math.max(atkMax, p.attackK);
    atkHead = Math.max(atkHead, p.headX); atkMouth = Math.max(atkMouth, p.mouth);
  }
  ok(atkMax > 0.9 && atkHead > 0.08 && atkMouth > 0.8,
    'r' + r + ' attack strike: lunge head, open jaw');
  const hurt = A.pose(d, 'hurt', 0, 2, 0, 0.3);
  ok(hurt.hurtK === 1 && hurt.flash > 0.2 && hurt.headX < idle1.headX,
    'r' + r + ' hurt recoil + flash');
  const dead = A.pose(d, 'dead', 0, 2, 0, 0.3);
  ok(dead.deadK === 1 && dead.eye === 0 && dead.sprawl === 1 &&
    dead.squashY < 0.9 && dead.legDxL < 0 && dead.legDxR > 0,
    'r' + r + ' death sprawl, eyes shut, body flattened');
  ok(dead.glowPulse < idle1.glowPulse || dead.glowPulse <= 0.12,
    'r' + r + ' death glow dies down');
}

/* rhythm really differs between regions at the same instant */
const breaths = new Set(), tails = new Set();
for (let r = 1; r <= 10; r++) {
  const p = A.pose(defFor(r, 'quadruped'), 'idle', 0, 1.37, 0, 0.3);
  breaths.add(p.breath.toFixed(3)); tails.add(p.tail.toFixed(3));
}
ok(breaths.size >= 8, 'breathing rhythm distinct per region: ' + breaths.size);
ok(tails.size >= 8, 'tail rhythm distinct per region: ' + tails.size);

/* --- drawing: complete body in every region/state/category --- */
for (let r = 1; r <= 10; r++) {
  for (const cat of Object.keys(NAMES)) {
    for (const st of STATES) {
      ops.length = 0;
      const drew = ctx.drawMonsterFull(defFor(r, cat), 500, 500, 128, 1, 0.3, st, st === 'chase' ? 1 : 0);
      ok(drew === true, 'r' + r + ' ' + cat + ' ' + st + ' draws');
      ok(ops.filter(o => o === 'ellipse').length >= 8,
        'r' + r + ' ' + cat + ' ' + st + ' body+shadow ellipses');
      ok(ops.filter(o => o === 'fill').length >= 8,
        'r' + r + ' ' + cat + ' ' + st + ' filled body parts');
      ok(ops.filter(o => o === 'stroke').length >= 4,
        'r' + r + ' ' + cat + ' ' + st + ' limbs/claws stroked');
    }
  }
  /* boss rank draws too, both facings */
  ops.length = 0;
  ok(ctx.drawMonsterFull(defFor(r, 'giant', 9), 500, 500, 148, -1, 0.3, 'attack', 1) === true,
    'r' + r + ' boss attack facing left draws');
  ok(ctx.drawMonsterFull(defFor(r, 'giant', 8), 500, 500, 148, 1, 0.3, 'dead', 0) === true,
    'r' + r + ' miniboss death draws');
}
ok(ctx.drawMonsterFull(null, 0, 0, 100, 1, 0, 'idle', 0) === false,
  'null def refused, never throws');

/* a ready painted atlas would keep the previous renderer (none since
   v1767, but the guard must stay honest) */
ctx.plateReady = () => true;
ok(ctx.drawMonsterFull({ region: 1, zi: 1, slot: 0, name: 'گرگ آزمون', atlas: {} },
  0, 0, 100, 1, 0, 'idle', 0) === false, 'ready atlas delegates to previous renderer');
ctx.plateReady = () => false;

/* performance sanity: pose+draw stays cheap (stub canvas) */
const t0 = Date.now();
for (let i = 0; i < 3000; i++)
  ctx.drawMonsterFull(defFor(1 + (i % 10), 'quadruped'), 500, 500, 128, 1, i / 50, STATES[i % STATES.length], 0);
const ms = Date.now() - t0;
ok(ms < 3000, '3000 monster draws in ' + ms + 'ms (stub canvas)');

/* --- version stamps + manifest, all one version --- */
const index = fs.readFileSync('index.html', 'utf8');
const main = fs.readFileSync('assets/main.js', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
ok(index.includes('content="2026-12-30-etranom-v1774"'), 'index meta v1774');
ok(main.includes("BUILD='2026-12-30-etranom-v1774'"), 'main BUILD v1774');
ok(sw.includes("etranom-assets-v1774"), 'service worker cache v1774');
ok(index.includes('assets/monster-animation-v1774.js?v=1774'),
  'index loads v1774 module');
ok(index.includes('preload-manifest-v1774.json?v=1774') &&
  index.includes("version!=='v1774'"), 'index manifest check v1774');
ok(!fs.existsSync('assets/preload-manifest-v1773.json'), 'old manifest deleted');
const man = JSON.parse(fs.readFileSync('assets/preload-manifest-v1774.json', 'utf8'));
ok(man.version === 'v1774' && man.count === man.files.length,
  'manifest v1774 count ' + man.count);
ok(man.files.some(f => f.u === 'assets/monster-animation-v1774.js'),
  'manifest carries the new module');
ok(man.files.every(f => fs.existsSync(f.u)), 'every manifest file exists');

console.log((fail ? 'FAIL ' : 'PASS ') + (total - fail) + '/' + total +
  ' monster-animation-v1774');
process.exit(fail ? 1 : 0);
