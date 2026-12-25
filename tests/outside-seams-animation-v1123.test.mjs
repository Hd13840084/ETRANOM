import assert from 'node:assert';
import fs from 'node:fs';
const idx = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = fs.readFileSync(new URL('../assets/outside-city-v996.js', import.meta.url), 'utf8');
const v239 = fs.readFileSync(new URL('../assets/painted-buildings-monsters-v239.js', import.meta.url), 'utf8');
assert.ok(idx.includes('outside-reset-clash-v1123'));
assert.ok(idx.includes('outside-city-v996.js?v=1123'));
// seams: wavy world-space edge, no straight edge strokes in stone996
assert.ok(out.includes('function edgeWave1123'));
const stone = out.slice(out.indexOf('function stone996'), out.indexOf('function stonePath1017'));
assert.ok(!stone.includes("['rgba(84,66,38,.38)',13,3]"), 'straight ruler strokes deleted');
assert.ok(!stone.includes('g.rect(ax0,ay0'), 'rect clip deleted');
assert.ok(stone.includes('kerb1123') && stone.includes('h%5===0'), 'varied kerb with gaps');
const wm = out.match(/function edgeWave1123[\s\S]*?\n  \}/);
const wave = eval('(' + wm[0].replace('function edgeWave1123', 'function') + ')');
let mn = 1e9, mx = -1e9, straight = 0, prev = null;
for (let t = 0; t < 4096; t += 16) { const w = wave(t, 3.1); mn = Math.min(mn, w); mx = Math.max(mx, w);
  if (prev !== null && Math.abs(w - prev) < 0.01) straight++; prev = w; }
assert.ok(mx - mn > 12, 'edge really waves: ' + (mx - mn).toFixed(1));
assert.ok(straight < 20, 'edge not straight');
// chunk border sampling seam overlap
assert.ok(out.includes('ovx1123'));
// flame behaviour extracted
const fm = out.match(/const flame1123=\(t,seed\)=>\{[\s\S]*?glowR:[^}]*\};\};/);
assert.ok(fm, 'flame1123 present');
const flame = eval('(' + fm[0].replace('const flame1123=', '').replace(/;$/, '') + ')');
const hs = new Set(), leans = new Set();
for (let t = 0; t < 3; t += 0.05) { const f = flame(t, 1.7); hs.add(Math.round(f.height)); leans.add(Math.round(f.lean * 2));
  assert.ok(f.height > 38 && f.height < 78); assert.ok(f.glow > 0.2 && f.glow < 0.46); }
assert.ok(hs.size > 8 && leans.size > 6, 'flame height/lean really move');
// notice unoccluded placement + collision follows
assert.ok(out.includes('push(W/2+560,H-1060'));
assert.ok(out.includes('Math.abs(px-(W/2+560))<70'));
// hero painted gait: bob/blend reach hero, front/back alternate
assert.ok(v239.includes('gait1122(hero.phase,hero.running)'));
assert.ok(!v239.includes('bob:0,sway:hero.sway'), 'flat override deleted');
const hm = v239.match(/heroFrame=function\(\)\{[\s\S]*?sx:1-breath\*\.004\}\};/);
assert.ok(hm);
let hero = { actionT: 0, moving: true, phase: 0.1, running: false, face: 's', dir: 1, sway: 0 };
const gait1122 = (phase, run) => { const a = phase * Math.PI * 2;
  return { fr: Math.floor(phase * 8) % 8, next: (Math.floor(phase * 8) + 1) % 8,
    mix: 0.4, bob: Math.abs(Math.sin(a)) * (run ? 4.6 : 2.7),
    sway: Math.sin(a) * 1.7, sy: 1, sx: 1 }; };
const paintedWarriorActive = () => true, _heroFrame239 = () => null, T = 1;
const heroFrame = eval('(' + hm[0].replace('heroFrame=', '').replace(/;$/, '') + ')');
const south = new Set(); let bobMax = 0, blends = 0;
for (let p = 0; p < 2; p += 0.02) { hero.phase = p; hero.face = 's';
  const f = heroFrame(); south.add(f.idx); bobMax = Math.max(bobMax, f.bob); if (f.mix > 0) blends++; }
assert.deepEqual([...south].sort((a, b) => a - b), [16, 37], 'south alternates front cells');
assert.ok(bobMax > 2.5, 'south bob lives');
assert.ok(blends > 0, 'south blend at footfall change');
hero.face = 'n'; const north = new Set();
for (let p = 0; p < 2; p += 0.02) { hero.phase = p; north.add(heroFrame().idx); }
assert.deepEqual([...north].sort((a, b) => a - b), [18, 38], 'north alternates back cells');
hero.face = 'e'; hero.running = true; hero.phase = 0.3;
const runF = heroFrame();
assert.ok(runF.idx >= 8 && runF.idx < 16 && runF.mix > 0 && runF.bob > 0, 'run row with blend+bob');
// arrow keys: key-only events normalize to movement codes
const km = idx.match(/window\.__keyCode1123=e=>[^;]+;/);
assert.ok(km);
const keyCode = eval('(' + km[0].replace('window.__keyCode1123=', '').replace(/;$/, '') + ')');
assert.equal(keyCode({ key: 'ArrowUp' }), 'ArrowUp');
assert.equal(keyCode({ key: 'ArrowLeft' }), 'ArrowLeft');
assert.equal(keyCode({ code: 'KeyW', key: 'w' }), 'KeyW');
assert.ok(idx.includes("kd('ArrowUp')") && idx.includes("kd('ArrowLeft')"));
// firmer foot contact
assert.ok(idx.includes('h*.105,h*.034'));
console.log('v1123 seams+animation+flame behavioural test passed');
