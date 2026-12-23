import assert from 'node:assert';
import fs from 'node:fs';
const js=fs.readFileSync('assets/monster-painted-r1-v263.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/fps-adapt-v262|painted-r1-v263/);
assert.match(idx,/monster-painted-r1-v263\.js\?v=263/);
assert.match(js,/handPaintedSheets=46/);
assert.match(js,/handPaintedRegions=\{1:46\}/);
assert.match(js,/\[0,1,2,3,5,6,7,8,4,9\]/); /* zone5 slot->row */
assert.match(js,/f=11/);assert.match(js,/f=9/);assert.match(js,/6\+Math\.floor/);
for(let z=1;z<=5;z++){
  const p=`assets/monsters-r1z${z}-painted-v263.webp`;
  assert.ok(fs.existsSync(p),p);
  const b=fs.readFileSync(p);
  assert.equal(b.toString('ascii',0,4),'RIFF');
  assert.equal(b.toString('ascii',8,12),'WEBP');
  assert.ok(b.length>500000,p+' too small: '+b.length);
}
console.log('monster-painted-r1-v263 ok: 46/460 hand-painted sheets, 5 zone atlases');
