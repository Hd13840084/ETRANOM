/* v1778 NPC + companion reactions: NPC stops/turns/talks when hero
   approaches, blends back to route, startles on cast/hurt, grieves
   while hero down; companion lunges on assist, worries, mourns,
   celebrates wake. Originals unchanged. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail = 0, total = 0;
const ok = (c, m) => { total++; if (!c) { fail++; console.log('FAIL ' + m); } };
const ops = [];
const x = { strokeStyle: '', fillStyle: '', globalAlpha: 1, lineWidth: 1, lineCap: '',
  save() { ops.push(['save']); }, restore() { ops.push(['restore']); },
  translate(a, b) { ops.push(['translate', a, b]); },
  rotate(a) { ops.push(['rotate', a]); },
  scale(a, b) { ops.push(['scale', a, b]); },
  beginPath() { ops.push(['beginPath']); },
  ellipse() { ops.push(['ellipse']); }, arc() { ops.push(['arc']); },
  moveTo() {}, lineTo() {}, fillRect() { ops.push(['fillRect']); },
  stroke() { ops.push(['stroke']); }, fill() { ops.push(['fill']); } };
let clock = 200000;
const hero = { x: 5000, y: 5000, dir: 1 };
const npc = { scene: 'city', b: { id: 'smithy', npc: 'آهنگر' },
  home: 1000, homeY: 1000, x: 1000, y: 1000, dir: 1 };
let routeX = 1000; /* live cycle position the stub reports */
let casts = 0, damages = 0, fxs = 0, npcDraws = 0, compDraws = 0;
let down = false;
const ctx = { console, hero, x, scene: 'city', npcs: [npc],
  compPos: { x: 600, y: 600, dir: 1, moving: false },
  performance: { now: () => clock } };
ctx.window = ctx;
ctx.window.__heroDeath1777 = { state: () => down ? { phase: 'lie' } : null };
ctx.npcState = () => ({ mode: 'walk', x: routeX, y: 1000, dir: 1, phase: .5 });
ctx.drawNpc = (n) => { npcDraws++; return 'npc-body'; };
ctx.drawCompanion = () => { compDraws++; return 'comp-body'; };
ctx.window.rtCast1255 = () => { casts++; return 'cast'; };
ctx.damageHero1255 = () => { damages++; };
ctx.fx1255 = () => { fxs++; };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(
  'assets/npc-companion-reactions-v1778.js', 'utf8'), ctx);
const R = ctx.window.__npcCompanion1778;
ok(R && R.version === 'v1778', 'api v1778');
ok(R.npcStopsAndTalks && R.npcStartle && R.npcGrief &&
   R.companionLunge && R.companionWorryMournHappy &&
   R.companionHasNoHp && !R.extraButton && !R.newSql, 'flags');

/* pure poses */
ok(R.greetPose(450).lean > .09 && R.greetPose(900).phase === 'greeted',
  'greet bow peaks then done');
ok(R.startlePose(105).lean < -.12 && R.startlePose(420).phase === 'calm',
  'startle flinch then calm');
ok(R.lungePose(210).reach === 1 && R.lungePose(420).phase === 'back',
  'lunge out and back');
ok(R.worryPose(260).hop > 13, 'worry hop');
ok(R.mournPose(0).droop < .9, 'mourn droop');
ok(R.happyPose(190).hop > 15 && R.happyPose(760).phase === 'calm',
  'happy hops then calm');
ok(R.griefPose(1000).lean > 0, 'grief bow');

/* hero far: route untouched */
let st = ctx.npcState(npc);
ok(st.mode === 'walk' && st.x === 1000 && R.holds() === 0,
  'far hero: NPC walks its route');

/* hero approaches: NPC stops, turns to hero, talks; route moves on
   underneath but held position does not walk away */
hero.x = 1090; hero.y = 1010;
st = ctx.npcState(npc);
ok(st.mode === 'talk' && st.held1778 && st.x === 1000 && st.dir === 1,
  'approach: stops, faces hero, talks');
routeX = 1250; clock += 3000;
st = ctx.npcState(npc);
ok(st.mode === 'talk' && st.x === 1000,
  'held while hero stays: never walks off mid-talk');
hero.x = 900; /* hero circles to the other side */
st = ctx.npcState(npc);
ok(st.dir === -1, 'turns to follow hero side');

/* greet bow drawn on approach */
hero.x = 1090; clock += 100;
ops.length = 0;
ok(ctx.drawNpc(npc) === 'npc-body', 'npc body drawn');
ok(!ops.some(o => o[0] === 'rotate'),
  'no bow long after greeting (only on approach)');

/* hero leaves: blend back, no teleport snap */
hero.x = 5000; hero.y = 5000; routeX = 1300;
ctx.npcState(npc); /* blend starts at held spot */
clock += 220;
st = ctx.npcState(npc);
ok(st.blending1778 && st.x > 1000 && st.x < 1300,
  'leaving: blends toward route, no snap: ' + st.x);
clock += 700;
st = ctx.npcState(npc);
ok(st.mode === 'walk' && st.x === 1300 && R.holds() === 0,
  'blend done: back on route');

/* startle on cast and on hero hurt, originals still run */
npc.x = 1300; npc.y = 1000; hero.x = 1400; hero.y = 1000;
ok(ctx.window.rtCast1255('skill1') === 'cast' && casts === 1,
  'cast original runs');
ok(R.state().startles === 1, 'cast startles nearby NPC');
ops.length = 0; clock += 100;
ctx.drawNpc(npc);
const rot = ops.find(o => o[0] === 'rotate');
ok(rot && rot[1] < 0, 'startle lean away from hero: ' + (rot && rot[1]));
ok(ops.some(o => o[0] === 'fillRect'), 'exclamation mark drawn');
clock += 1000; ops.length = 0;
ctx.drawNpc(npc);
ok(!ops.some(o => o[0] === 'rotate'), 'startle ends');

/* grief while hero down nearby */
down = true; ops.length = 0;
ctx.drawNpc(npc);
ok(ops.some(o => o[0] === 'rotate'), 'grief bow while hero lies');
down = false;

/* companion lunge on assist fx, other fx untouched */
ctx.fx1255(760, 560, 'companion', '#ffab91', 80);
ok(fxs === 1 && R.state().lunge, 'assist fx triggers lunge');
ops.length = 0; clock += 210;
ok(ctx.drawCompanion() === 'comp-body', 'companion drawn lunging');
const tr = ops.filter(o => o[0] === 'translate');
ok(tr.length && tr[0][1] > 630, 'body darts toward foe: ' + tr[0][1]);
ok(ops.some(o => o[0] === 'arc'), 'strike arc drawn');
clock += 400; ops.length = 0;
ctx.drawCompanion();
ok(!R.state().lunge, 'lunge ends back at follow spot');
ctx.fx1255(760, 560, 'fire', '#f00', 80);
ok(!R.state().lunge && fxs === 2, 'non-companion fx no lunge');

/* worry on hero hurt */
ctx.damageHero1255({ ent: { x: 1, y: 1 } }, 1);
ok(damages === 1, 'damage original runs');
ops.length = 0; clock += 260;
ctx.drawCompanion();
const wt = ops.filter(o => o[0] === 'translate');
ok(wt.length && wt[0][2] < 595, 'worried hop up: ' + wt[0][2]);

/* mourn while down, happy hop on wake */
clock += 1000; down = true; ops.length = 0;
ctx.drawCompanion();
const ms = ops.find(o => o[0] === 'scale');
ok(ms && ms[2] < .92, 'mourning droop while hero down: ' + (ms && ms[2]));
down = false; ctx.drawCompanion(); /* wake detected this frame */
clock += 190; ops.length = 0;
ctx.drawCompanion();
const ht = ops.filter(o => o[0] === 'translate');
ok(ht.length && ht[0][2] < 590, 'happy hop when hero wakes: ' + ht[0][2]);
clock += 2000; ops.length = 0;
ctx.drawCompanion();
ok(compDraws > 0 && !ops.some(o => o[0] === 'scale'),
  'normal companion after reactions end');

/* version stamps + manifest */
const index = fs.readFileSync('index.html', 'utf8');
ok(index.includes('etranom-build" content="2026-12-30-etranom-v1778"'),
  'index build v1778');
ok(index.includes('assets/npc-companion-reactions-v1778.js?v=1778'),
  'module loaded');
ok(index.indexOf('npc-companion-reactions-v1778') >
   index.indexOf('hero-death-v1777'), 'loads after hero-death');
ok(index.includes('preload-manifest-v1778.json?v=1778'),
  'manifest fetch v1778');
ok(index.includes("_j1657.version!=='v1778'"),
  'manifest version check v1778');
ok(fs.readFileSync('assets/main.js', 'utf8')
  .includes("BUILD='2026-12-30-etranom-v1778'"), 'main BUILD v1778');
ok(fs.readFileSync('sw.js', 'utf8').includes('etranom-assets-v1778'),
  'sw cache v1778');
const man = JSON.parse(fs.readFileSync(
  'assets/preload-manifest-v1778.json', 'utf8'));
ok(man.version === 'v1778' && man.count === man.files.length,
  'manifest v1778 count');
ok(man.files.some(f => f.u ===
  'assets/npc-companion-reactions-v1778.js'), 'manifest has module');
ok(!fs.existsSync('assets/preload-manifest-v1777.json'),
  'old manifest deleted');
for (const u of ['assets/npc-companion-reactions-v1778.js',
                 'assets/main.js']) {
  const e = man.files.find(f => f.u === u);
  const data = fs.readFileSync(u);
  ok(e && e.s === data.length &&
    e.h === crypto.createHash('sha256').update(data)
      .digest('hex').slice(0, 16), 'manifest hash exact ' + u);
}
console.log(`npc-companion-reactions-v1778 ${total - fail}/${total}`);
process.exit(fail ? 1 : 0);
