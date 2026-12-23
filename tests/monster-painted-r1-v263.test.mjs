import assert from 'node:assert';
import fs from 'node:fs';
const js=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/monster-painted-unified-v306/);
assert.match(idx,/monster-painted-unified-v306\.js\?v=3\d\d/);
assert.match(js,/handPaintedSheets=460/);
assert.match(js,/1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46,10:46/);
assert.match(js,/\[0,1,2,3,5,6,7,8,4,9\]/); /* zone5 slot->row */
assert.match(js,/frame=11/);assert.match(js,/frame=9/);assert.match(js,/6\+Math\.floor/);
for(let z=1;z<=5;z++){
  const p=`assets/monsters-r1z${z}-painted-v263.webp`;
  assert.ok(fs.existsSync(p),p);
  const b=fs.readFileSync(p);
  assert.equal(b.toString('ascii',0,4),'RIFF');
  assert.equal(b.toString('ascii',8,12),'WEBP');
  assert.ok(b.length>500000,p+' too small: '+b.length);
}
console.log('monster-painted-r1-v263 ok: 46/460 hand-painted sheets, 5 zone atlases');
