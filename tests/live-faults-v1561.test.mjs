import assert from 'node:assert';import fs from 'node:fs';
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
// Darya guest on open west-aisle floor, clear of arch frame (pillars x584/824,y>1580)
const m=ci.match(/market:\{keeper:\[([\d.]+),([\d.]+)\][\s\S]*?guest:\[([\d.]+),([\d.]+)\]/);
assert(m,'market layout');const gx=+m[3]*1408,gy=+m[4]*1760;
assert(gx<520&&gy>1430&&gy<1520,`Darya open floor ${gx},${gy}`);
assert(Math.abs(gx-584)>120,'Darya clear of arch pillar');
// saved hero on arch relocates to open floor on entry
assert(ci.includes("b.id==='market'&&hero.y>=1520&&Math.abs(hero.x-704)<210"),'arch relocation guard');
assert(ci.includes('hero.x=704;hero.y=1490'),'arch relocation landing');
// backdrop/plate overscan: rebuild far less while walking, identical pixels
assert(ci.includes('const PAD1420=192'),'interior overscan');
assert(main.includes('const PAD1420=192'),'plate overscan');
assert((ci.match(/>160\|\|Math\.abs\(dy1420\)>160/g)||[]).length>=1,'interior drift threshold');
assert(main.includes('Math.abs(dx1420)>160'),'plate drift threshold');
// full save deferred off movement frames
assert(main.includes('_posFullDue1561'),'deferred full save');
assert(main.includes('!hero.moving||now-frame._posFullDue1561>15000'),'deferred save executes on stop');
// version + login/signup unchanged form ids
assert(main.includes("BUILD='2026-12-27-etranom-v1561'"),'build');
assert(idx.includes('etranom-v1561')&&idx.includes('id="authEmail"')&&idx.includes('id="signupBtn"'),'entry form as before');
console.log('live-faults-v1561 PASS Darya',Math.round(gx),Math.round(gy));
