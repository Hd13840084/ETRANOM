import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { auditPhase1WorldScopeV2183 } from '../systems/world/phase1-world-scope-v2183.js';
import { ETRANOM_WORLD_STRUCTURE_V2138 } from '../systems/world/world-structure-v2138.js';
const ids = ['southern_plains','thorn_grove','ash_hills','vardash_river','burnt_forest','rootbound_ruins'];
const content = ids.map(id => ({id}));
const buildings = ['city','grain','rootwood','ironhollow'].map((zone,i)=>({id:`b${i}`,zone}));
const npcs = ['city','grain','rootwood','ironhollow'].map((zone,i)=>({id:`n${i}`,zone}));
const roads = ['city','grain','rootwood','ironhollow'].map((zone,i)=>({id:`r${i}`,zone}));
test('restart Phase 1 audits all safe settlements and the 10 x 6 danger-region contract',()=>{
 const r=auditPhase1WorldScopeV2183({worldStructure:ETRANOM_WORLD_STRUCTURE_V2138,buildings,npcs,roads,regionOneContent:content});
 assert.equal(r.ok,true); assert.equal(r.counts.settlements,4); assert.equal(r.counts.perimeterGates,10);
 assert.equal(r.counts.routeLinks,3); assert.equal(r.counts.regionOneSubzones,6);
 assert.equal(r.scope.dangerousRegions,10); assert.equal(r.scope.subzonesPerDangerRegion,6);
 assert.equal(r.counts.totalDangerSubzonesTarget,60);
 assert.equal(r.scope.otherNineDangerRegionsDetailedNow,false);
});
test('restart Phase 1 rejects missing route, bad frontier geometry and duplicate IDs',()=>{
 const w=structuredClone(ETRANOM_WORLD_STRUCTURE_V2138); w.routeLinks=w.routeLinks.filter(x=>x.to!=='rootwood');
 w.regions.dangerFrontiers[0].points=[[1,2]];
 const r=auditPhase1WorldScopeV2183({worldStructure:w,buildings:[{id:'dup',zone:'city'},{id:'dup',zone:'grain'}],regionOneContent:content});
 assert.equal(r.ok,false); assert.ok(r.errors.some(x=>x==='missing-city-link:rootwood'));
 assert.ok(r.errors.some(x=>x==='building:duplicate-id:dup'));
 assert.ok(r.errors.some(x=>x==='subzone-invalid-polygon:southern_plains'));
});
test('V2183 Phase 1 restart audit is wired into the active game build',async()=>{
 const game=await readFile(new URL('../game.js',import.meta.url),'utf8');
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
 assert.match(game,/auditPhase1WorldScopeV2183/); assert.match(game,/ETRANOM_PHASE1_WORLD_SCOPE_AUDIT_V2183/);
 assert.match(game,/auditPhase1WorldScopeV2183/); assert.match(game,/2201-phase17-terrain-road-integration-repair/); assert.match(html,/v=2201-phase17-terrain-road-integration-repair/);
});
