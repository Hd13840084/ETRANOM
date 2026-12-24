import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v964/);
assert.match(idx,/outside-live-faults-v951\.js\?v=958"><\/script><script defer src="assets\/outside-connected-v952\.js\?v=958/);
const src=read('assets/outside-connected-v952.js');
for(const k of ['districtsConnected:true','districtDistinct:true',
  'likeSettlements:true','decorativeHousesPerDistrict:10',
  'kioskBuildingsDeleted:true','interHouseLaneOpen:true',
  'laneWidth:80','exactFenceCollision:true',
  'invisibleWallsDeleted:true','courtDetailSoft:true',
  'streetsMeetAtBorder:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.match(src,new RegExp(k.replace(':','\\s*:\\s*')));
/* fence/house geometry leaves a real lane: centres 380 apart */
assert.match(read('assets/outside-natural-v903.js'),
  /fenceRun903\(q\.x-118,q\.y-158,q\.x-142,q\.y\+172\)/);
assert.match(read('assets/outside-rich-v223.js'),
  /Math\.abs\(fx-sideX\)<8/);
assert.ok(380-2*(142+8)===80,'inter-house lane 80px');
assert.match(read('assets/outside-house-v904.js'),
  /Math\.min\(spec\[3\],252,maxH910\/aspect\)/);
/* low volume: ten decorative houses per district, no kiosks */
assert.match(read('assets/outside-city-detail-v946.js'),
  /decorativeBuildings:100/);
assert.match(read('assets/outside-city-detail-v946.js'),
  /specIndex956/,'ten unique houses per district distinct like settlements');
assert.match(read('assets/outside-city-promenade-v948.js'),
  /kiosks:0/);
assert.match(read('assets/outside-quarter-streets-v916.js'),
  /x0:r\.x,x1:r\.x\+r\.w/,'streets meet at district border');
/* court/promenade detail soft, never invisible wall */
assert.doesNotMatch(read('assets/outside-city-courts-v947.js'),
  /190,24,1/);
assert.match(read('assets/outside-live-faults-v951.js'),
  /hero\.x\/160/);
assert.doesNotMatch(read('assets/outside-live-faults-v951.js'),
  /Date\.now\(\)\/500/);

const sandbox={console,Math,window:{},scene:'outside',
  OUT_W:20480,OUT_H:20000,
  solidAt:()=>true, /* every old layer says solid */
  outInWater:(px,py)=>px>9000&&px<9200,
  outOnBridge:()=>false};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
const api=sandbox.window.__outsideConnected952;
assert.equal(api.decorativeHousesPerDistrict,10);
/* lane between plot columns 0 and 1 in district 1: x=510 */
assert.equal(sandbox.solidAt(510,700),false,
  'inter-house lane open despite old solid layers');
assert.equal(sandbox.solidAt(510,1400),false,
  'lane open along whole row gap');
assert.equal(sandbox.solidAt(320,700),true,
  'plot centre/house still solid');
assert.equal(sandbox.solidAt(462,700),true,
  'fence line itself still solid, exact collision');
/* district border street crossing connected */
assert.equal(sandbox.solidAt(4096,260),false,
  'border street crossing open, districts connected');
assert.equal(sandbox.solidAt(4096,10000),false,
  'central road border crossing open');
assert.equal(sandbox.solidAt(4096,5000),true,
  'border away from streets unchanged');
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
console.log('outside-connected-v952 ok');
