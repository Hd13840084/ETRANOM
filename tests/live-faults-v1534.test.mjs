import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8'),settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1534'"));
const fn=main.match(/function badgeText1481\([^)]*\)\{[^}]*\}/)[0];
const badgeText1481=vm.runInNewContext(fn+';badgeText1481');
assert.equal(badgeText1481(88,87,72,11.5,144,'v1534',0.4),'FPS 88 ~87 ↓72\nتوان 87 • سقف 144 • 11.5+0.4ms • v1534');
assert(idx.includes('direction:ltr!important;text-align:left!important;unicode-bidi:plaintext!important;max-width:calc(100vw - 16px)!important'),'badge line2 never clipped left');
assert(idx.includes('window.__platePreload1527'),'saved plate in core manifest');
assert(idx.includes('await im.decode()')&&idx.includes('__coreImages1534'),'core decoded+retained before entry');
assert(main.includes('<15000&&!(window.__completeFrame1527'),'gate waits complete frame');
assert(!main.includes('<2500&&!(window.__completeFrame1527'),'no 2.5s dark escape');
assert(city.includes('guest:[.43,.90]'),'Darya open floor');
assert(settle.includes("guest:[.82,.84]"),'bakery guest off stool');
assert(settle.includes('NPC routes avoid whole drawn furniture'),'settlement routes full furniture');
/* audit: every city+settlement keeper/guest base outside full furniture rects */
for(const src of [city,settle]){
 for(const line of src.split('\n')){
  const m=line.match(/keeper:\[([\d.]+),([\d.]+)\].*?guest:\[([\d.]+),([\d.]+)\].*?solids:\[(.*)\]\}/);
  if(!m)continue;
  const rects=[...m[5].matchAll(/\[([\d.,]+)\]/g)].map(r=>r[1].split(',').map(Number));
  for(const [x,y] of [[+m[1],+m[2]],[+m[3],+m[4]]])
   for(const r of rects)assert(!(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3]),`NPC inside furniture ${x},${y} ${r}`);
 }
}
console.log('live-faults-v1534 PASS');
