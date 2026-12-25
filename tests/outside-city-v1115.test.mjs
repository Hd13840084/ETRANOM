import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1115/);
assert.match(idx, /outside-city-v996\.js\?v=1115/);
for (const k of ['minimapTextReadable1115:true',
  'minimapTagPlate1115:true', 'minimapImportantTagsFirst1115:true',
  'minimapTitleBigger1115:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1115:true']) {
  assert.ok(idx.includes(k), 'index ' + k);
  assert.ok(js.includes(k), 'outside ' + k);
}
// title sizes: outside 24 floor 18, index 26 floor 18, never 15/22 tiny
assert.ok(js.includes('let tfs=24;'));
assert.ok(js.includes('while(tfs>18&&m.measureText(title).width>286)'));
assert.ok(idx.includes('let _tfs1115=26;'));
assert.ok(idx.includes('while(_tfs1115>18&&g.measureText(_mt).width>286)'));
// hall tag deferred after important places
assert.ok(js.indexOf('hallTag1115=[X(a.x),Y(a.baseY)-18]') <
  js.indexOf("place(W/2-800,H-1080,'برج'"));
assert.ok(js.indexOf("tag(hallTag1115[0],hallTag1115[1],'تالار'") >
  js.indexOf("place(pp.x,pp.y,'خانه تو'"));
{
  // behavioural: shipped tag() draws 23px on a dark plate,
  // overlapping and duplicate tags are dropped, far tag draws
  const a = js.indexOf('const tagSeen999=new Set()');
  const b = js.indexOf('let hallTag1115=null;', a);
  assert.ok(a > 0 && b > a);
  const texts = [], plates = [], fonts = [];
  const m = {
    save() {}, restore() {},
    measureText(t) { return { width: t.length * 12 }; },
    fillRect(x, y, w, h) { plates.push([x, y, w, h, this.fillStyle]); },
    strokeRect() {}, strokeText() {},
    fillText(t, x, y) { texts.push([t, x, y]); },
  };
  Object.defineProperty(m, 'font', {
    set(v) { fonts.push(v); }, get() { return fonts[fonts.length - 1]; },
  });
  const c = { console, m };
  vm.createContext(c);
  vm.runInContext(js.slice(a, b), c);
  vm.runInContext("tag(150,100,'برج','#cbb8ff')", c);
  assert.equal(texts.length, 1, 'first tag draws');
  assert.ok(fonts[0].includes('23px'), 'tag font is 23px, not 17px');
  assert.equal(plates.length, 1, 'dark backing plate drawn');
  assert.ok(plates[0][4].includes('rgba(10,8,20,.74)'));
  assert.ok(plates[0][2] > 24 && plates[0][3] === 27,
    'plate wraps the text');
  // overlapping tag at nearly the same spot is dropped, not stacked
  vm.runInContext("tag(158,108,'کارگاه','#ffb37a')", c);
  assert.equal(texts.length, 1, 'overlapping tag dropped');
  // duplicate text never draws twice
  vm.runInContext("tag(60,180,'برج','#cbb8ff')", c);
  assert.equal(texts.length, 1, 'duplicate tag dropped');
  // a far tag with free space draws with its own plate
  vm.runInContext("tag(70,190,'دروازه شهر','#9fe8ff')", c);
  assert.equal(texts.length, 2, 'far tag draws');
  assert.equal(plates.length, 2);
  // tag clamped inside the minimap, never clipped at the edge
  vm.runInContext("tag(295,40,'میدان مرکزی','#9fe8ff')", c);
  const last = texts[texts.length - 1];
  assert.ok(last[1] <= 280 && last[2] >= 64, 'tag clamped inside');
}
console.log('outside-city-v1115 ok');
