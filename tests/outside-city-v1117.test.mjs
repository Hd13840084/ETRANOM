import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1117/);
assert.match(idx, /outside-city-v996\.js\?v=1117/);
for (const k of ['bodyPlatePriority1117:true',
  'bannerDefersToBody1117:true',
  'bannerShiftsOrHides1117:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1117:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// v1116 measured-head anchoring and stack cap stay intact
assert.ok(idx.includes(
  'label(n.x-(settle?7:11)*n.dir+(f.sway||0),n.y-(settle?128:118)'));
assert.ok(js.includes('noStack?[0,-44]:[0,-44,44,-88,88]'));
{
  // behavioural: shipped label999 + label wrapper. A banner
  // queued during the entity pass must not claim the row an
  // NPC body plate needs: the plate keeps its exact measured
  // head row and the banner shifts a row instead (live v1116
  // Niloofar floated ~80px above her head the other way round)
  const a = js.indexOf('const labelSeen999');
  const b = js.indexOf('const hallsApi', a);
  assert.ok(a > 0 && b > a);
  const drawn = [];   // banner sprite blits [dx, dy]
  const plates = [];  // body plates reaching prevLabel [text, py]
  const g = () => ({
    font: '', fillStyle: '', strokeStyle: '', lineWidth: 0,
    textAlign: '', textBaseline: '',
    measureText(t) { return { width: t.length * 10 }; },
    beginPath() {}, roundRect() {}, rect() {},
    fill() {}, stroke() {}, fillText() {},
  });
  const c = {
    console,
    scene: 'outside',
    hero: { x: 900, y: 900 },
    profileName: 'ارون',
    S: { heroName: 'ارون' },
    bridgeLift1025: () => 0,
    document: {
      createElement: () => ({ width: 0, height: 0, getContext: g }),
    },
    x: {
      globalAlpha: 1, font: '',
      measureText(t) { return { width: t.length * 10 }; },
      drawImage(spr, dx, dy) { drawn.push([dx, dy]); },
    },
    label(px, py, text) { plates.push([text, py]); return true; },
  };
  vm.createContext(c);
  vm.runInContext(js.slice(a, b), c);
  const run = (code) => vm.runInContext(code, c);
  const reset = () => {
    drawn.length = 0; plates.length = 0;
    run('labelSeen999.clear();labelBoxes1018.length=0;' +
      'bannerQueue1117.length=0;deferBanners1117=false');
  };
  // frame order: hall banner entity (north) first, then the
  // NPC body plate on the very same row, then banner flush
  reset();
  run('deferBanners1117=true');
  run("label999(500,600,'🏡 محلهٔ ۴ — دیده‌بان','#d4af37',24)");
  assert.equal(drawn.length, 0, 'banner deferred, not drawn yet');
  run("label(500,600,'نیلوفر','#fff',19,true)");
  assert.deepEqual(plates, [['نیلوفر', 600]],
    'body plate keeps its exact head row');
  run('deferBanners1117=false;' +
    'for(const q of bannerQueue1117)label999(...q);' +
    'bannerQueue1117.length=0');
  assert.equal(drawn.length, 1, 'banner still draws');
  // dy = ly - fs*1.24 - 4 with fs 24: exact row would be
  // 600-33.76; shifted one stack row up is 556-33.76
  assert.ok(Math.abs(drawn[0][1] - (556 - 24 * 1.24 - 4)) < 0.01,
    'banner shifted off the body plate row, got dy=' + drawn[0][1]);
  // banner alone, no body plate: exact row, no needless shift
  reset();
  run('deferBanners1117=true');
  run("label999(500,600,'🏡 محلهٔ ۴ — دیده‌بان','#d4af37',24)");
  run('deferBanners1117=false;' +
    'for(const q of bannerQueue1117)label999(...q);' +
    'bannerQueue1117.length=0');
  assert.equal(drawn.length, 1, 'lone banner draws');
  assert.ok(Math.abs(drawn[0][1] - (600 - 24 * 1.24 - 4)) < 0.01,
    'lone banner keeps its exact row');
  // every stack row claimed by body plates: banner hides this
  // frame instead of covering a plate
  reset();
  run('for(const o of [0,-44,-88,44,-132,88,-176,132,-220])' +
    'pushLabelBox1041(500,600+o,400)');
  run('deferBanners1117=true');
  run("label999(500,600,'🏡 محلهٔ ۴ — دیده‌بان','#d4af37',24)");
  run('deferBanners1117=false;' +
    'for(const q of bannerQueue1117)label999(...q);' +
    'bannerQueue1117.length=0');
  assert.equal(drawn.length, 0, 'banner hides when no row is free');
}
console.log('outside-city-v1117 ok');
