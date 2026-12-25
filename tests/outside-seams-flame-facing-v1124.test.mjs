import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
assert.ok(idx.includes('outside-reset-clash-v1124'));
assert.ok(idx.includes('outside-city-v996.js?v=1124'));
// grass: soft radial multi-scale, no hard patch polygon, expanded loop
assert.ok(out.includes('tone1124') && out.includes('createRadialGradient'));
assert.ok(out.includes('Math.floor((y0-step)/step)'), 'patch tails cross chunk borders');
const gd = out.slice(out.indexOf('function groundDetail1010'), out.indexOf('function bedPath1020'));
assert.ok(!gd.includes('sunlit1110?.13:.10'), 'hard alpha patch deleted');
// chunk blit: source+dest expand equally, no stretch strip
assert.ok(out.includes('const ov1124=.5'));
assert.ok(!out.includes('ovx1123'), 'stretch overlap deleted');
// fringe variation
assert.ok(out.includes('const tufts=h%9'));
assert.ok(out.includes('h%7===3'), 'broken fringe rows');
// brazier: radial pool, wall-clock flame, no hard shadow polygon
assert.ok(out.includes('pool1124') && out.includes('Date.now()/1000'));
assert.ok(!out.includes('flame1123'), 'old flame deleted');
// flame behaviour extracted: height/lean/glow really move over time
const fm = out.match(/const flame1124=\(t,seed\)=>\{[\s\S]*?alpha:[^}]*\};\};/);
assert.ok(fm, 'flame1124 present');
const flame = eval('(' + fm[0].replace('const flame1124=', '').replace(/;$/, '') + ')');
const hs = new Set(), leans = new Set(), glows = new Set();
let hMin = 1e9, hMax = -1e9;
for (let t = 0; t < 4; t += 0.04) { const f = flame(t, 2.3);
  hs.add(Math.round(f.height)); leans.add(Math.round(f.lean));
  glows.add(Math.round(f.glow * 50));
  hMin = Math.min(hMin, f.height); hMax = Math.max(hMax, f.height);
  assert.ok(f.height > 36 && f.height < 84);
  assert.ok(Math.abs(f.lean) <= 15.01); }
assert.ok(hs.size > 14 && leans.size > 12 && glows.size > 6,
  'flame height/lean/glow visibly move: ' + hs.size + '/' + leans.size + '/' + glows.size);
assert.ok(hMax - hMin > 16, 'flame height swing wide: ' + (hMax - hMin).toFixed(1));
const fA = flame(10.0, 2.3), fB = flame(10.23, 2.3);
assert.ok(Math.abs(fA.height - fB.height) + Math.abs(fA.lean - fB.lean) > 1,
  'flame changes between nearby frames');
// facing hysteresis extracted
const faceM = idx.match(/function face1124\(oldFace,dx,dy\)\{[\s\S]*?return oldFace\|\|'s'\}/);
assert.ok(faceM, 'face1124 present');
const face1124 = eval('(' + faceM[0].replace('function face1124', 'function') + ')');
assert.equal(face1124('s', 0, -1), 'n', 'north input -> back');
assert.equal(face1124('n', 0.7, -0.7), 'n', 'north-east diagonal keeps back');
assert.equal(face1124('n', 0.2, -0.1), 'n', 'short/weak tap keeps back');
assert.equal(face1124('n', 0, 0), 'n', 'stop/collision keeps back');
assert.equal(face1124('n', 1, -0.2), 'e', 'clear east input turns side');
assert.equal(face1124('e', 0, 1), 's', 'south input -> front');
assert.equal(face1124('s', -0.7, 0.7), 's', 'south-west diagonal keeps front');
assert.equal(face1124('w', -1, 0.1), 'w', 'west stays side');
assert.ok(idx.includes('const face=face1124(oldFace,dx,dy)'), 'face from input');
// bob/foot: gait amplitude + drawFrame anchor keep planted foot on ground
const gm = idx.match(/function gait1122\(phase,run\)\{[\s\S]*?\}\}/);
assert.ok(gm);
const gait1122 = eval('(' + gm[0].replace('function gait1122', 'function') + ')');
let bobWalk = 0, bobRun = 0;
for (let p = 0; p < 2; p += 0.01) {
  bobWalk = Math.max(bobWalk, gait1122(p, false).bob);
  bobRun = Math.max(bobRun, gait1122(p, true).bob); }
assert.ok(bobWalk <= 1.51 && bobWalk > 1.2, 'walk bob natural: ' + bobWalk);
assert.ok(bobRun <= 2.81 && bobRun > 2.4, 'run bob natural: ' + bobRun);
assert.ok(idx.includes('py-(bob||0)+.5'), 'foot anchor at ground point');
// sprite bottom offset: translate py-bob+.5, cell bottom -0.015h
for (const h of [96, 132]) for (const bob of [0, bobWalk, bobRun]) {
  const bottom = -bob + 0.5 - 0.015 * h;
  assert.ok(bottom > -4.6 && bottom < 0.1,
    'planted foot within ring band h=' + h + ' bob=' + bob.toFixed(2) + ' bottom=' + bottom.toFixed(2)); }
assert.ok(idx.includes('h*.145,h*.042'), 'firm contact shadow');
console.log('v1124 seams+flame+facing+bob behavioural test passed');
