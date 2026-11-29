import test from 'node:test';
import assert from 'node:assert/strict';
import { ETRANOM_BUILDING_ARCHITECTURE_V2185, resolveBuildingSpritePlacementV2185, auditBuildingArchitectureV2185 } from '../../systems/safe-zone/building-architecture-v2185.js';

const ids=Object.keys(ETRANOM_BUILDING_ARCHITECTURE_V2185.assetAssignments);
const buildings=ids.map((id,i)=>({id,x:100+i*250,y:200+i*70,w:150+(i%5)*10,h:118+(i%4)*6}));

test('V2185 has one authored building sprite and structural role for each of 27 safe-zone POIs',()=>{
  assert.equal(ids.length,27);
  assert.equal(Object.keys(ETRANOM_BUILDING_ARCHITECTURE_V2185.assetMetrics).length,27);
  assert.equal(Object.keys(ETRANOM_BUILDING_ARCHITECTURE_V2185.roles).length,27);
  assert.equal(auditBuildingArchitectureV2185(buildings).ok,true);
});

test('visible alpha bottom is aligned exactly to the shared building ground anchor',()=>{
  for(const building of buildings){
    const p=resolveBuildingSpritePlacementV2185(building);
    assert.ok(p);
    assert.ok(Math.abs(p.alphaBounds.bottom-p.groundY)<0.02);
    assert.ok(Math.abs(((p.alphaBounds.left+p.alphaBounds.right)/2)-p.groundX)<0.02);
  }
});

test('building sprite scaling remains bounded and preserves native aspect ratio',()=>{
  for(const building of buildings){
    const p=resolveBuildingSpritePlacementV2185(building);
    const m=ETRANOM_BUILDING_ARCHITECTURE_V2185.assetMetrics[p.assetId];
    assert.ok(p.width>=120&&p.width<=360);
    assert.ok(Math.abs(p.height/p.width-m.height/m.width)<1e-9);
  }
});

test('audit rejects duplicate and incomplete building structures',()=>{
  const broken=[...buildings.slice(0,26),{...buildings[0]}];
  const result=auditBuildingArchitectureV2185(broken);
  assert.equal(result.ok,false);
  assert.ok(result.errors.some(x=>x.startsWith('duplicate-building:')));
});

test('live game uses the V2185 architecture contract and cache-busted sprite renderer',async()=>{
  const {readFile}=await import('node:fs/promises');
  const game=await readFile(new URL('../../game.js',import.meta.url),'utf8');
  const index=await readFile(new URL('../../index.html',import.meta.url),'utf8');
  const renderer=await readFile(new URL('../../systems/safe-zone/building-sprites-v2100.js',import.meta.url),'utf8');
  assert.match(game,/__ETRANOM_GAME_BUILD__\s*=\s*'2201-phase17-terrain-road-integration-repair'/);
  assert.match(game,/auditBuildingArchitectureV2185\(cityPOI\)/);
  assert.match(index,/game\.js\?v=2201-phase17-terrain-road-integration-repair&build=20261129-v2201-r1/);
  assert.match(game,/building-sprites-v2100\.js\?v=2185/);
  assert.match(renderer,/resolveBuildingSpritePlacementV2185/);
});

test('all live cityPOI ids are covered exactly once by the V2185 architectural registry',async()=>{
  const {readFile}=await import('node:fs/promises');
  const source=await readFile(new URL('../../game.js',import.meta.url),'utf8');
  const start=source.indexOf('const cityPOI = [');
  const end=source.indexOf('\n    ];',start);
  assert.ok(start>=0&&end>start);
  const idsInGame=[...source.slice(start,end).matchAll(/\{\s*id:\s*["']([^"']+)/g)].map(match=>match[1]);
  assert.equal(idsInGame.length,27);
  assert.deepEqual([...idsInGame].sort(),[...ids].sort());
});
