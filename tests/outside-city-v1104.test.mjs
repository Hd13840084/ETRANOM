import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const idx = fs.readFileSync('index.html', 'utf8');
const js = fs.readFileSync('assets/outside-city-v996.js', 'utf8');
assert.match(idx, /outside-reset-clash-v1104/);
assert.match(idx, /outside-city-v996\.js\?v=1104/);
for (const k of ['propSpriteFullBody1104:true',
  'propFeetOnGround1104:true','blackOvalRootFixed1104:true',
  'bridges50:true','approvedNew20x5:true','plotsPerDistrict:10',
  'extraButton:false','newSql:false',
  'richCityV291Applied:false','v1104:true']) {
  assert.ok(idx.includes(k), 'index '+k);
  assert.ok(js.includes(k), 'outside '+k);
}
assert.ok(!js.includes('12-size*.945+size*.055'),
  'clipping dest y deleted');
/* Behavioural: run the shipped drawProp1012 with a recording
   canvas. The atlas cell feet sit at .945 of the cell height,
   so the cached sprite must contain the full body with feet
   at 12+size, and the blit must land feet exactly on pr.y. */
{
  const start = js.indexOf('  const envSprite1012=new Map();');
  const end = js.indexOf('  function propEnt1004', start);
  assert.ok(start > 0 && end > start, 'drawProp1012 slice');
  for (const size of [165, 104, 62]) {
    const draws = [], blits = [];
    const mkCtx = () => ({
      fillStyle: '', globalAlpha: 1,
      imageSmoothingEnabled: false, imageSmoothingQuality: '',
      beginPath() {}, moveTo() {}, lineTo() {}, closePath() {},
      fill() {},
      drawImage(...a) { draws.push(a); },
    });
    const c = {
      console,
      envAtlas: { width: 1792, height: 512 },
      plateReady: () => true,
      ENV_TYPES: { pine: 1, lantern: 11, barrel: 13 },
      hero: { x: -9999, y: -9999 },
      x: { globalAlpha: 1, imageSmoothingEnabled: false,
        imageSmoothingQuality: '',
        drawImage(...a) { blits.push(a); } },
      document: { createElement: () => {
        const cv = { width: 0, height: 0,
          getContext: () => mkCtx() };
        return cv;
      } },
    };
    vm.createContext(c);
    vm.runInContext(js.slice(start, end), c);
    const pr = { type: 'pine', x: 1000, y: 2000, size, seed: 1 };
    c.drawProp1012(pr);
    assert.equal(draws.length, 1, 'one atlas draw size '+size);
    const [, , , , , dx, dy, dw, dh] = draws[0];
    assert.equal(dx, 12);
    assert.equal(dw, size); assert.equal(dh, size);
    assert.ok(dy >= 0, 'body top inside sprite, dy='+dy);
    assert.ok(Math.abs(dy - (12 + size * .055)) < 1e-9,
      'dest y seats feet, dy='+dy);
    const feetInSprite = dy + size * .945;
    assert.ok(Math.abs(feetInSprite - (12 + size)) < 1e-9,
      'feet at 12+size in sprite');
    assert.equal(blits.length, 1, 'one blit size '+size);
    const [spr, bx, by] = blits[0];
    assert.equal(spr.width, size + 24);
    assert.equal(spr.height, size + 24);
    assert.equal(bx, pr.x - spr.width / 2);
    assert.ok(Math.abs(by + feetInSprite - pr.y) < 1e-9,
      'feet land exactly on pr.y');
    /* second draw reuses the cached sprite, no rebuild */
    c.drawProp1012(pr);
    assert.equal(draws.length, 1, 'cached sprite reused');
    assert.equal(blits.length, 2, 'second blit from cache');
  }
}
console.log('outside-city-v1104 ok');
