import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1105/);
assert.match(idx, /outside-city-v996\.js\?v=1105/);
for (const k of ['labelSafeBand1105:true',
  'bannerNeverOverHud1105:true',
  'npcPlatesShareLabelStack1105:true',
  'labelCollisionAfterClamp1105:true',
  'bridges50:true','approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1105:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
assert.ok(!js.includes('viewBox1028[2]+54,\n        Math.min(viewBox1028[3]-8,ly))'),
  'unlimited vertical clamp deleted');
/* Behavioural: run the shipped label999 + label wrapper.
   Viewport world box [0,1600]x[0,1200]; safe band is
   y in [150,1068] (below top HUD, above joystick/buttons). */
{
  const start = js.indexOf('  const labelSeen999=new Set();');
  const end = js.indexOf('  const hallsApi=', start);
  assert.ok(start > 0 && end > start, 'label slice');
  const blits = [], prevCalls = [];
  const mkCtx = () => ({
    font: '', fillStyle: '', strokeStyle: '', lineWidth: 0,
    textAlign: '', textBaseline: '',
    measureText: t => ({ width: t.length * 10 }),
    beginPath() {}, roundRect() {}, rect() {}, fill() {},
    stroke() {}, fillText() {},
  });
  const c = {
    console,
    scene: 'outside',
    hero: { x: 800, y: 600 },
    S: { heroName: 'Eron' },
    bridgeLift1025: () => 0,
    label: (px, py, text) => { prevCalls.push([px, py, text]);
      return true; },
    x: { globalAlpha: 1, font: '',
      measureText: t => ({ width: t.length * 10 }),
      drawImage(...a) { blits.push(a); } },
    document: { createElement: () => {
      const cv = { width: 0, height: 0,
        getContext: () => mkCtx() };
      return cv;
    } },
  };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const run = code => vm.runInContext(code, c);
  run('viewBox1028=[0,1600,0,1200]');
  const reset = () => { blits.length = 0; prevCalls.length = 0;
    run('labelSeen999.clear();labelBoxes1018.length=0'); };

  /* banner whose body is above the screen hides instead of
     being dragged to top+54 over minimap/place pill */
  reset();
  assert.equal(run("label999(800,40,'district banner','#ffe9a8',22,true)"),
    false, 'above-screen banner hides');
  assert.equal(blits.length, 0, 'no blit over HUD');

  /* banner near the top but within one row of the safe band
     shifts just below the HUD */
  reset();
  assert.equal(run("label999(800,120,'quarter banner','#ffe9a8',22,true)"),
    true, 'near-top banner draws');
  assert.equal(blits.length, 1);
  assert.ok(blits[0][2] + 22 * 1.24 + 4 >= 150,
    'plate top below HUD band, y='+blits[0][2]);

  /* two banners at the same place stack, never overlap */
  reset();
  run("label999(800,300,'banner one','#ffe9a8',22,true)");
  run("label999(800,300,'banner two','#ffe9a8',22,true)");
  assert.equal(blits.length, 2, 'both banners draw');
  assert.ok(Math.abs(blits[0][2] - blits[1][2]) >= 42,
    'stacked rows apart: '+blits.map(b => b[2]));

  /* label at the bottom hides instead of covering joystick */
  reset();
  assert.equal(run("label999(800,1150,'bottom label','#ffe9a8',22,true)"),
    false, 'bottom label hides');
  assert.equal(blits.length, 0);

  /* NPC plate shares the stack: same spot as a banner shifts */
  reset();
  run("label999(800,300,'quarter banner','#ffe9a8',22,true)");
  c.label(800, 300, 'Taraneh', '#ffe9a8', 22);
  assert.equal(prevCalls.length, 1, 'NPC plate draws');
  assert.ok(Math.abs(prevCalls[0][1] - 300) >= 42,
    'NPC plate shifted off banner, y='+prevCalls[0][1]);

  /* NPC plate above the safe band hides, never over HUD */
  reset();
  assert.equal(c.label(800, 40, 'Farhad', '#ffe9a8', 22), false,
    'above-screen NPC plate hides');
  assert.equal(prevCalls.length, 0);

  /* hero name never hides */
  reset();
  assert.equal(run("label999(800,40,'Eron','#ffe9a8',22,true)"),
    true, 'hero name draws at top');
  assert.equal(blits.length, 1);
}
console.log('outside-city-v1105 ok');
