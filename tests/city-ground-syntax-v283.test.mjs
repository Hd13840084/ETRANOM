import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
/* v283: every shipped asset script must parse. A missing brace in
   city-ground-r10-v249.js (since v271) killed the tile city, settlement
   grounds and v279 collision, leaving flat-plate buildings doubled under
   separate building sprites. */
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const cg=fs.readFileSync('assets/city-ground-r10-v249.js','utf8');
assert.match(cg,/drawCity=function\(cam\)/);
assert.ok(!cg.includes('drawPlateView(cityPhoto'),'city must not draw flat plate under building sprites');
const sg=fs.readFileSync('assets/settlement-ground-v250.js','utf8');
assert.match(sg,/camera region only/);
assert.ok(!sg.includes('drawImage(settleGroundCache[scene],0,0)'),'settlement ground full-canvas blit');
const rg=fs.readFileSync('assets/region-ground-v251.js','utf8');
assert.match(rg,/camera region only/);
const out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert.match(out,/building253/,'construction must replace finished house, not overlay it');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/city-ground-syntax-v283/);
assert.match(idx,/keyPulse\[e\.code\]=performance\.now\(\)\+900/,'short key tap must not be lost between slow frames');
assert.match(idx,/keyboard walks, shift runs/);
assert.match(idx,/1200000\?\.42:\.62/);
assert.ok(!idx.includes('?v=298'),'stale script cache version');
const b=fs.readFileSync('assets/painted-buildings-monsters-v239.js','utf8');
assert.match(b,/hero\.y<box\.baseY\+10/,'whole-building fade behind base line');
const s=fs.readFileSync('assets/painted-settlements-r2-v241.js','utf8');
assert.ok(!s.includes('split=box.y'),'settlement horizontal cut fade remains');
const c=fs.readFileSync('assets/city-faults-r8-v279.js','utf8');
assert.ok(!c.includes('py>b.y-118'),'invisible roof collision block remains');
const e=fs.readFileSync('assets/fps-env-cache-v258.js','utf8');
assert.match(e,/new Map\(\)/,'env cache must be multi-key');
console.log('city-ground-syntax-v283 ok: all assets parse, one building layer, key pulse, fade');
