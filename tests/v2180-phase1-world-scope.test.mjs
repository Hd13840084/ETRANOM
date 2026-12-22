import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { auditPhase1WorldScopeV2180 } from '../systems/world/phase1-world-scope-v2180.js';
import { ETRANOM_WORLD_STRUCTURE_V2138 } from '../systems/world/world-structure-v2138.js';

test('Phase 1 scope covers city, three villages, links, gates and frontier interfaces', () => {
  const result = auditPhase1WorldScopeV2180({ worldStructure: ETRANOM_WORLD_STRUCTURE_V2138,
    buildings: [
      {id:'c',zone:'city'}, {id:'g',zone:'grain'}, {id:'r',zone:'rootwood'}, {id:'i',zone:'ironhollow'}
    ], npcs: [
      {id:'nc',zone:'city'}, {id:'ng',zone:'grain'}, {id:'nr',zone:'rootwood'}, {id:'ni',zone:'ironhollow'}
    ], roads: [
      {id:'rc',zone:'city'}, {id:'rg',zone:'grain'}, {id:'rr',zone:'rootwood'}, {id:'ri',zone:'ironhollow'}
    ]
  });
  assert.equal(result.ok, true);
  assert.deepEqual(result.scope.safeSettlements, ['city','grain','rootwood','ironhollow']);
  assert.equal(result.scope.includesInterSettlementCorridors, true);
  assert.equal(result.counts.perimeterGates, 10);
  assert.equal(result.counts.routeLinks, 3);
  assert.equal(result.counts.currentDangerFrontiers, 6);
  assert.equal(result.counts.targetDangerRegions, 10);
  assert.equal(result.counts.regionOneSubzones, 6);
  assert.equal(result.counts.totalDangerSubzonesTarget, 60);
});

test('Phase 1 rejects missing village-to-capital routes and duplicate IDs', () => {
  const world = structuredClone(ETRANOM_WORLD_STRUCTURE_V2138);
  world.routeLinks = world.routeLinks.filter(x => x.to !== 'rootwood');
  const result = auditPhase1WorldScopeV2180({ worldStructure: world, buildings:[{id:'same',zone:'city'},{id:'same',zone:'grain'}] });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some(x => x === 'missing-city-village-route:rootwood'));
  assert.ok(result.errors.some(x => x === 'building:duplicate-id:same'));
});

test('V2180 Phase 1 audit remains wired into the active game build', async () => {
  const game = await readFile(new URL('../game.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(game, /auditPhase1WorldScopeV2180/);
  assert.match(game, /ETRANOM_PHASE1_WORLD_SCOPE_AUDIT_V2180/);
  assert.ok(html.includes('./game.js?v=') && html.includes('2201-phase17-terrain-road-integration-repair')); 
});
