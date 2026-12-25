import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
// served-asset truth: meta, BUILD and every game JS asset carry v1126,
// so immutable asset cache can never serve stale code on the exact link
assert.ok(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1126"'),
  'meta build synced (was stuck at v1120, badge lied + reload loop)');
assert.ok(idx.includes("const BUILD='2026-12-24-outside-reset-clash-v1126'"));
const srcs = [...idx.matchAll(/src="assets\/[^"]+\.js\?v=(\d+)"/g)];
assert.ok(srcs.length >= 140, 'game scripts found: ' + srcs.length);
assert.ok(srcs.every(m => m[1] === '1126'),
  'every game JS asset versioned to build: ' +
  srcs.filter(m => m[1] !== '1126').length + ' stale');
assert.ok(idx.includes('shown=v /* v1126'), 'badge shows served build, never want');
// facing: idle keeps front/back row, tap pulse is wall-clock
assert.ok(idx.includes("(4+st*2+(hero.face==='s'?0:1))*8"),
  'idle front/back row kept');
assert.ok(idx.includes('performance.now()<(keyPulse[c]||0)'),
  'key tap wall-clock, not substep-consumed');
assert.ok(idx.includes('joyPulseUntil1126=performance.now()+380'),
  'joystick pulse survives slicing');
const faceM = idx.match(/function face1124\(oldFace,dx,dy\)\{[\s\S]*?return oldFace\|\|'s'\}/);
const face1124 = eval('(' + faceM[0].replace('function face1124', 'function') + ')');
assert.equal(face1124('e', 0, -1), 'n');
assert.equal(face1124('e', 0, 1), 's');
assert.equal(face1124('n', 0, 0), 'n', 'idle after north keeps back');
// chunk blit exact, no out-of-source overlap strip; stale expires
const dg = out.slice(out.indexOf('function drawGround996'),
  out.indexOf('function ring996'));
assert.ok(!dg.includes('ov1124'), 'half-pixel overlap strip deleted');
assert.ok(dg.includes('ix0,iy0,ix1-ix0,iy1-iy0'), 'exact chunk blit');
assert.ok(out.includes('staleN1126>20'), 'stale chunk blit expires');
assert.ok(out.includes("'|v1126|'"), 'chunk suffix versioned');
// fringe variable walk, no 64 lattice
assert.ok(out.includes('t+=34+(h%85)'), 'fringe variable spacing');
assert.ok(!out.includes('const t=k*64+((h%81)-40)'), 'fringe lattice deleted');
// flame swing + tripod pedestal, no trapezoid silhouette
const fm = out.match(/const flame1124=\(t,seed\)=>\{[\s\S]*?alpha:[^}]*\};\};/);
assert.ok(fm);
const flame = eval('(' + fm[0].replace('const flame1124=', '').replace(/;$/, '') + ')');
let hMin = 1e9, hMax = -1e9, leanMax = 0, prev = null, maxJump = 0;
for (let t = 0; t < 4; t += 0.25) { const f = flame(t, 2.3);
  hMin = Math.min(hMin, f.height); hMax = Math.max(hMax, f.height);
  leanMax = Math.max(leanMax, Math.abs(f.lean));
  if (prev) maxJump = Math.max(maxJump, Math.abs(f.height - prev.height),
    Math.abs(f.lean - prev.lean));
  prev = f; }
assert.ok(hMax - hMin > 34, 'flame height swing: ' + (hMax - hMin).toFixed(1));
assert.ok(leanMax > 18, 'flame lean swing: ' + leanMax.toFixed(1));
assert.ok(maxJump > 6, 'flame visibly changes between screenshots: ' + maxJump.toFixed(1));
assert.ok(out.includes('lx1126'), 'tripod pedestal');
assert.ok(!out.includes('si1124'), 'stacked slab pedestal deleted');
console.log('v1126 asset-version+facing+chunk+flame behavioural test passed');
