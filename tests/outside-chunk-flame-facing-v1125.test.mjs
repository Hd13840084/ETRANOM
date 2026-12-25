import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
assert.ok(idx.includes('outside-reset-clash-v1125'));
assert.ok(idx.includes('outside-city-v996.js?v=1125'));
// audit: v996 outermost, old layers never paint outside
assert.ok(out.includes("if(scene!=='outside')return prevDraw996(cam);"));
// grass patch tails: loop margin past largest radial radius (~404)
assert.ok(out.includes('Math.floor((y0-460)/step)'), 'patch loop margin 460');
assert.ok(out.includes('Math.floor((x0-460)/step)'));
// chunk: exact build in frame, no half-first, versioned suffix, smoothing on
const gd = out.slice(out.indexOf('function groundChunkDraw1010'),
  out.indexOf('let chunkBudget1114=1;'));
assert.ok(gd.includes('groundChunk996(cx,cy,scale)'), 'exact chunk built in frame');
assert.ok(!gd.includes('groundChunk996(cx,cy,.5)'), 'half-first build deleted');
assert.ok(out.includes("'|v1125|'"), 'chunk suffix versioned');
const dg = out.slice(out.indexOf('function drawGround996'),
  out.indexOf('function ring996'));
assert.ok(dg.includes('imageSmoothingEnabled=true'), 'chunk blit smoothed');
assert.ok(!dg.includes('imageSmoothingEnabled=false'), 'smoothing-off deleted');
// flame swing past screenshot scale
const fm = out.match(/const flame1124=\(t,seed\)=>\{[\s\S]*?alpha:[^}]*\};\};/);
assert.ok(fm);
const flame = eval('(' + fm[0].replace('const flame1124=', '').replace(/;$/, '') + ')');
let hMin = 1e9, hMax = -1e9, leanMax = 0;
for (let t = 0; t < 4; t += 0.03) { const f = flame(t, 2.3);
  hMin = Math.min(hMin, f.height); hMax = Math.max(hMax, f.height);
  leanMax = Math.max(leanMax, Math.abs(f.lean)); }
assert.ok(hMax - hMin > 26, 'flame height swing: ' + (hMax - hMin).toFixed(1));
assert.ok(leanMax > 14, 'flame lean swing: ' + leanMax.toFixed(1));
// no trapezoid bowl path
assert.ok(!out.includes('x.moveTo(bx-34,by-16)'), 'trapezoid bowl deleted');
assert.ok(out.includes('bi1125'), 'irregular rim stones');
// facing: joystick north diagonal + collision hold
const faceM = idx.match(/function face1124\(oldFace,dx,dy\)\{[\s\S]*?return oldFace\|\|'s'\}/);
const face1124 = eval('(' + faceM[0].replace('function face1124', 'function') + ')');
assert.equal(face1124('s', 0.45, -0.89), 'n', 'joystick north diagonal -> back');
assert.equal(face1124('n', 0, 0), 'n', 'collision/stop keeps back');
assert.equal(face1124('n', 0.2, -0.1), 'n', 'weak tap keeps back');
assert.equal(face1124('n', 1, -0.2), 'e', 'clear east turns');
assert.ok(idx.includes('_f1125=face1124(hero.face,dx,dy)'),
  'face updates from input before speed early-return');
// bob/foot/shadow
const gm = idx.match(/function gait1122\(phase,run\)\{[\s\S]*?\}\}/);
const gait1122 = eval('(' + gm[0].replace('function gait1122', 'function') + ')');
let bobRun = 0;
for (let p = 0; p < 2; p += 0.01) bobRun = Math.max(bobRun, gait1122(p, true).bob);
assert.ok(bobRun <= 1.91 && bobRun > 1.6, 'run bob: ' + bobRun);
assert.ok(idx.includes('py-(bob||0)+1.5'), 'foot anchor seated');
assert.ok(idx.includes('.58-f.lift*.10'), 'shadow firm running');
console.log('v1125 chunk+flame+facing+bob behavioural test passed');
