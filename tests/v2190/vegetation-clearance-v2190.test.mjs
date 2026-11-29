import test from 'node:test';
import assert from 'node:assert/strict';
import { ETRANOM_TREES_VEGETATION_V2148 as registry, auditTreesVegetationV2148 } from '../../systems/safe-zone/trees-vegetation-v2148.js';
import { ETRANOM_SETTLEMENT_LAYOUT_V2173 as layout } from '../../systems/world/settlement-layout-v2173.js';

const distance=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=dx*dx+dy*dy,t=d?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/d)):0;return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t);};
const roads=layout.roads.flatMap(r=>r.points.slice(1).map((p,i)=>({road:r,a:r.points[i],b:p})));

test('registry keeps unique deterministic placements and all four safe biomes',()=>{
  const audit=auditTreesVegetationV2148();
  assert.equal(audit.ok,true); assert.equal(audit.version,2190);
  assert.equal(new Set(registry.placements.map(p=>p.id)).size,registry.placements.length);
  assert.deepEqual([...new Set(registry.placements.map(p=>p.biome))].sort(),['ashen_city','farmland','ironstone','rootwood']);
  assert.ok(registry.trees.length>=24); assert.ok(registry.understory.length>=28);
});

test('tree trunks and understory anchors stay clear of all authored road centerlines',()=>{
  for(const p of registry.placements){
    const margin=p.kind==='tree'?p.width*.34+14:p.width*.28+10;
    for(const r of roads) assert.ok(distance(p.x,p.y,r.a,r.b)>=r.road.width/2+margin-1e-6,`${p.id} intrudes into ${r.road.id}`);
  }
});

test('city plaza and tapered main-gate throat remain vegetation-free',()=>{
  for(const p of registry.placements.filter(x=>x.biome==='ashen_city')){
    assert.ok(Math.hypot(p.x-1500,p.y-1050)>=218,`${p.id} overlaps plaza clearance`);
    if(p.y>=205&&p.y<=675){const half=46+66*((p.y-205)/470);assert.ok(Math.abs(p.x-1500)>=half+(p.kind==='tree'?p.width*.34+14:p.width*.28+10),`${p.id} enters gate throat`);}
  }
});

test('tree and understory spacing avoids duplicate or crowded anchors',()=>{
  for(const [items,factor] of [[registry.trees,.52],[registry.understory,.42]]) for(let i=0;i<items.length;i++) for(let j=i+1;j<items.length;j++){
    const a=items[i],b=items[j]; assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>=(a.width+b.width)*factor-1e-6,`${a.id} crowded with ${b.id}`);
  }
});

test('existing rendering exports and seasonal/wind integration remain available',()=>{
  assert.equal(typeof registry.trees[0].elevation,'number');
  assert.ok(registry.placements.every(p=>p.groundAnchor));
  assert.ok(auditTreesVegetationV2148().treeWindAnimation);
  assert.ok(auditTreesVegetationV2148().seasonalFoliageIntegration);
});
