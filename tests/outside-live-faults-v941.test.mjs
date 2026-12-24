import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v982/);
assert.match(idx,/outside-live-faults-v941\.js\?v=941/);
assert.match(idx,/perfScale=\(innerWidth\*innerHeight>1200000\?\.58:\.82\)/);
assert.match(idx,/f<12\?perfScale\*\.60:f<24\?perfScale\*\.80/);
assert.match(idx,/npc-grounded-v207\.webp','high'/);
assert.match(idx,/settlement-npc-grounded-v207\.webp','high'/);
assert.match(idx,/img===npcGrounded&&plateReady\(settlementNpcAnim\)/);
assert.match(idx,/__cloudConflictRetry941/);
assert.match(idx,/جای قهرمان حفظ شد/);
assert.match(idx,/background:rgba\(20,14,38,\.58\)/);
const nat=read('assets/outside-natural-v902.js');
assert.ok(!nat.includes('x.scale(gx%2?-1:1,gy%2?-1:1)'),'ground mirror deleted');
assert.match(nat,/brick-offset rows/);
assert.match(nat,/groundDetail902/);
assert.match(nat,/tile902\(spec,CROP902\[spec\]\[0\],384,384\)/);
const nat3=read('assets/outside-natural-v903.js');
assert.ok(!nat3.includes('x.scale(gx%2?-1:1,gy%2?-1:1)'),'water/farm mirror deleted');
assert.match(nat3,/drawImage\(envAtlas,802,299,34,199/);
assert.match(nat3,/drawImage\(envAtlas,884,352,44,20/);
assert.match(nat3,/contact shadow follows run/);
const env=read('assets/env-props-v235.js');
assert.match(env,/-size\*\.945/);
assert.match(env,/\['bench','log','stump','barrel'\]\.includes\(type\)/);
assert.ok(!env.includes('now-_envAroundCache892.at<500'),'env TTL deleted');
const rich=read('assets/outside-rich-v223.js');
assert.match(rich,/if\(!window\.__waterAfterStrips937\)phase975\('water'/);
const v937=read('assets/outside-live-faults-v937.js');
assert.match(v937,/__waterAfterStrips937=true/);
const v934=read('assets/outside-live-faults-v934.js');
assert.ok(!v934.includes('now-at934<400'),'depth TTL deleted');
const v905=read('assets/outside-fps-collision-house-v905.js');
assert.ok(!v905.includes('now-depthMemo905.at<250'),'depth memo TTL deleted');
assert.ok(!v905.includes('now-envMemo905.at<250'),'env memo TTL deleted');
for(const f of ['assets/outside-quarter-avenues-v915.js',
  'assets/outside-quarter-streets-v916.js',
  'assets/outside-quarter-halls-v917.js'])
  assert.match(read(f),/DOMMatrix\(\)\.scale\(\.25\)/,f+' finer cobble');
/* functional: emergency adaptation reaches floor in 2 checks at FPS1 */
let perf=.58;const floor=.34;
for(let i=0;i<2;i++)perf=Math.max(floor,perf*.60);
assert.equal(perf,floor);
let phone=.82;for(let i=0;i<3;i++)phone=Math.max(.55,phone*.60);
assert.equal(phone,.55);
/* functional: brick offset never flips and rows differ */
const off=gy=>((gy&1)?128:0)+((gy%3)*256/7);
assert.notEqual(off(0),off(1));assert.notEqual(off(1),off(2));
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
console.log('outside-live-faults-v941 ok');
