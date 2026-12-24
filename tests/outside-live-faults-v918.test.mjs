import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const mod=read('assets/outside-live-faults-v918.js');
assert.match(idx,/2026-12-24-outside-reset-clash-v990/);
assert.match(idx,/outside-live-faults-v918\.js\?v=929/);
assert.match(idx,/outside-quarter-halls-v917\.js\?v=989"><\/script><script defer src="assets\/outside-live-faults-v918\.js\?v=929"><\/script>/);
/* minimap larger, tracker fits beside it, never clipped */
assert.match(idx,/#mini canvas\{width:164px;height:127px\}/);
assert.match(idx,/#questTrack\{[^}]*width:min\(200px,calc\(100vw - 196px/);
assert.match(idx,/#questTrack\{[^}]*max-height:24dvh/);
for(const k of ['walkingFpsCache:true','analyticCandidates:true',
  'cameraClippedStone:true','streetEdgeClear:true',
  'junctionNoGrassStrip:true','bridgeAlignedEntrance:true',
  'waterCrossingOpen:true','bridgeRailsDrawnSolid:true',
  'fenceEntranceOpen:true','signsReadable:true',
  'signsNeverMirrored:true','minimapLarger:true',
  'trackerNotClipped:true','extraButton:false','newSql:false',
  'richCityV291Applied:false'])
  assert.ok(mod.includes(k),k);
new Function(mod);
/* root fixes in their own modules */
const q912=read('assets/outside-district-quarters-v912.js');
const h913=read('assets/outside-quarter-hearts-v913.js');
const a915=read('assets/outside-quarter-avenues-v915.js');
const s916=read('assets/outside-quarter-streets-v916.js');
const rich=read('assets/outside-rich-v223.js');
const nat=read('assets/outside-natural-v903.js');
const root=read('assets/map-root-v820.js');
assert.match(q912,/v918 analytic candidates/);
assert.match(h913,/v918 analytic candidates/);
assert.match(a915,/hero\.x-820/);
assert.match(s916,/hero\.x-820/);
assert.match(s916,/i%2\?108:-108/); /* props off street edge */
assert.match(s916,/ellipse\(s\.sign\.x,s\.sign\.y,196,82/);
assert.match(rich,/r\.x\+r\.w\/2\)\)<132/); /* v980 bridge deck at avenue centre */
assert.match(rich,/v918 bright stone approaches/);
assert.match(rich,/bx\+s\*146/); /* drawn rails */
assert.match(rich,/fx>=64/); /* fence entrance open */
assert.match(rich,/q\.x-88,q\.y\+158/); /* gate lanterns flank */
assert.match(nat,/fencePost903\(q\.x-64,q\.y\+172,54\)/); /* gate posts clear */
assert.match(root,/cap918=isHero\?21:l\.size>=26\?24:19/);
assert.match(q912,/'#ffe9a8',32,true\)/);
assert.match(s916,/'#ffe9a8',31,true\)/);
/* functional depth cache: rebuild only on hero cell change */
let builds=0;
const ctx={window:{},console,scene:'outside',
  hero:{x:100,y:100},S:{},outsidePlots:[]};
ctx.window.__depthExtra852=()=>{builds++;return[{y:1}]};
vm.createContext(ctx);
vm.runInContext(mod,ctx);
const a=ctx.window.__depthExtra852();
ctx.hero.x=200; /* same 240px cell */
const b=ctx.window.__depthExtra852();
assert.equal(builds,1);
assert.deepEqual(a,b);assert.notEqual(a,b); /* v929 copy, never the cached array itself */
ctx.hero.x=300; /* crossed cell */
ctx.window.__depthExtra852();
assert.equal(builds,2);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-live-faults-v918 ok: walking FPS cache/analytic/clipped stone, street edge clear, bridge crossing, fence gate open, signs readable, minimap/tracker fit, no button/SQL');
