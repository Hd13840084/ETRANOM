import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(p,'utf8');
const idx=read('index.html');
assert.match(idx,/2026-12-24-outside-reset-clash-v981/);
assert.match(idx,/outside-connected-v952\.js\?v=958/);
assert.match(idx,/outside-city-detail-v946\.js\?v=975/);
assert.match(idx,/outside-districts-identity-v911\.js\?v=959/);
const src=read('assets/outside-connected-v952.js');
for(const k of ['districtsConnected:true','districtDistinct:true',
  'likeSettlements:true','decorativeHousesPerDistrict:10',
  'interHouseLaneOpen:true','laneWidth:80',
  'invisibleWallsDeleted:true','connectorAvenueOpen:true',
  'laneScopedToFenceBands:true','buildingBaseSolid:true',
  'districtIdentityCourts:true','extraButton:false',
  'newSql:false','richCityV291Applied:false'])
  assert.match(src,new RegExp(k.replace(':','\\s*:\\s*')));
/* district identity courts/gardens, ten distinct sets */
const detail=read('assets/outside-city-detail-v946.js');
assert.match(detail,/ID953/);
assert.match(detail,/districtIdentityCourts:true/);
assert.match(detail,/districtIdentityGardens:true/);
assert.match(detail,/decorativeBuildings:100/);
const sets=[...detail.matchAll(/\['(oak|flower|stone|grass|log|stump|lantern|bush|fence|barrel|pine|bench)','[a-z]+','[a-z]+','[a-z]+'\]/g)];
assert.ok(sets.length>=10,'ten district identity sets');
/* border crossing identity pairs, centre open */
const ident=read('assets/outside-districts-identity-v911.js');
assert.match(ident,/borderCrossingIdentity:true/);
assert.match(ident,/borderY\+dirIn\*190/);

const sandbox={console,Math,window:{},scene:'outside',
  OUT_W:20480,OUT_H:20000,
  solidAt:()=>true, /* every old layer says solid */
  outInWater:()=>false,outOnBridge:()=>false};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
const api=sandbox.window.__outsideConnected952;
assert.equal(api.decorativeHousesPerDistrict,10);
/* inter-house lane open where fences stand */
assert.equal(sandbox.solidAt(510,700),false,'lane open at fence band');
assert.equal(sandbox.solidAt(510,260),false,'lane open at street');
/* decorative house base on a lane line stays solid: no walk-through */
assert.equal(sandbox.solidAt(1650,410),true,
  'decorative house base solid, lane scoped to fence bands');
assert.equal(sandbox.solidAt(2410,2170),true,
  'south decorative house base solid');
/* connector avenue connects districts north-south across border */
assert.equal(sandbox.solidAt(2030,5000),false,'connector open');
assert.equal(sandbox.solidAt(2030,10000),false,
  'connector crosses horizontal district border');
assert.equal(sandbox.solidAt(2030,15000),false,
  'connector open in south districts');
assert.equal(sandbox.solidAt(4096+2030,10000),false,
  'connector crosses border in district 2/7');
/* fence line itself still exact solid */
assert.equal(sandbox.solidAt(462,700),true,'fence exact solid');
for(const m of idx.matchAll(/<script>([\s\S]*?)<\/script>/g))
  new Function(m[1]);
new Function(src);
new Function(detail);
new Function(ident);
console.log('outside-connected-v953 ok');
