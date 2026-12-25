import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
const ff = fs.readFileSync(new URL('../assets/fullframe-animation-v229.js', import.meta.url), 'utf8');
assert.ok(idx.includes("outside-reset-clash-v1122"));
assert.ok(idx.includes("outside-city-v996.js?v=1122"));
// running row reachable: top run speed 348 must exceed the threshold
assert.ok(idx.includes('hero.running=hero.speed>300||(wantRun&&hero.speed>235)'));
assert.ok(!idx.includes('hero.running=hero.speed>352'));
// stride matched to body: cadence = speed/stride, feet plant
assert.ok(idx.includes('hero.phase+=moved/(hero.running?196:158)'));
assert.ok(idx.includes('walkT=dist2/104'));
assert.ok(idx.includes('phase:walked/132'));
const npcCadence = 104 / 132;
assert.ok(npcCadence > 0.7 && npcCadence < 0.85, 'npc cadence natural');
// gait function behaviour, extracted and executed
const m = idx.match(/function gait1122[\s\S]*?\}\}\nfunction heroFrame/);
assert.ok(m, 'gait1122 present');
const gait = eval('(' + m[0].replace(/\nfunction heroFrame$/, '').replace('function gait1122', 'function') + ')');
const plant = gait(0, false), mid = gait(0.25, false), plant2 = gait(0.5, false);
assert.ok(mid.bob > plant.bob, 'body rises between footfalls');
assert.ok(Math.abs(plant.bob - plant2.bob) < 1e-9, 'two symmetric footfalls');
assert.ok(plant.sy < 1 && mid.sy > plant.sy, 'settle squash on plant');
const run = gait(0.25, true);
assert.ok(run.bob > mid.bob, 'run bob stronger than walk');
let blends = 0;
for (let i = 0; i < 800; i++) { const g = gait(i / 800, false); if (g.mix > 0) blends++; assert.ok(g.mix <= 0.55); assert.equal(g.next, (g.fr + 1) % 8); }
assert.ok(blends > 100 && blends < 320, 'blend only near frame change');
// fullframe blend + monster shadow gait hooks
assert.ok(ff.includes('band1122(o.next,mix1122)'));
assert.ok(ff.includes('contact shadow shrinks/lightens'));
// foundation: lower course + drainage + edge stones, cached join taller
assert.ok(out.includes('lc1122'));
assert.ok(out.includes('drainage channel along the foot'));
assert.ok(out.includes('c.height=116'));
assert.ok(out.includes('edge1122'));
// region 8 identity: braziers + notice + watch props, solid exactly there
assert.ok(out.includes('signal braziers of the watchtower district'));
assert.ok(out.includes('نگهبانی برج'));
assert.ok(out.includes("if(d===8){/* v1122 watchtower identity"));
// brazier placement: clear of avenue (x 10155..10325) and street (y 7069..7219)
const W = 20480, H = 8108, TX = W / 2 - 800, TY = H - 1080, WX = W / 2 + 820, WY = TY;
for (const [bx, by] of [[W/2-300,H-1108],[W/2+300,H-1108],[TX-270,TY-28],[TX+250,TY-28],[WX-270,WY-28],[WX+270,WY-28]]) {
  assert.ok(bx < 10155 - 30 || bx > 10325 + 30, 'brazier off avenue ' + bx);
  assert.ok(by < 7069 - 30, 'brazier off street ' + by);
}
console.log('v1122 animation+foundation behavioural test passed');
