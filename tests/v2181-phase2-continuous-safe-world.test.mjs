import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ETRANOM_WORLD_GEOMETRY_V2140 } from '../systems/world/world-geometry-v2140.js';
import { ETRANOM_WORLD_STRUCTURE_V2138 } from '../systems/world/world-structure-v2138.js';
import { auditPhase1WorldScopeV2180 } from '../systems/world/phase1-world-scope-v2180.js';

test('continuous safe-world envelope contains all four settlements and all ten gate coordinates', () => {
  const g = ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint;
  assert.ok(g && g.points.length >= 20);
  for (const gate of ETRANOM_WORLD_STRUCTURE_V2138.regions.safeWorld.perimeterGates) {
    assert.ok(gate.x >= g.bounds.minX && gate.x <= g.bounds.maxX);
    assert.ok(gate.y >= g.bounds.minY && gate.y <= g.bounds.maxY);
  }
  for (const s of ETRANOM_WORLD_STRUCTURE_V2138.regions.safeWorld.settlements) {
    assert.ok(s.cx >= g.bounds.minX && s.cx <= g.bounds.maxX);
    assert.ok(s.cy >= g.bounds.minY && s.cy <= g.bounds.maxY);
  }
  assert.equal(g.biomeTransitions.length, 4);
});

test('the six existing danger polygons are region one subzones, not six of ten regions', () => {
  const result = auditPhase1WorldScopeV2180({ worldStructure: ETRANOM_WORLD_STRUCTURE_V2138 });
  assert.equal(result.counts.regionOneSubzones, 6);
  assert.equal(result.counts.subzonesPerDangerRegion, 6);
  assert.equal(result.counts.targetDangerRegions, 10);
  assert.equal(result.counts.totalDangerSubzonesTarget, 60);
  assert.equal(result.scope.currentFrontiersRepresent, 'six-subzones-of-danger-region-one-only');
  assert.ok(!result.warnings.some(x => x.includes('6-of-10')));
});

test('V2181 ground foundation remains active through the V2184 global tilemap and exposes frame diagnostics', async () => {
  const game = await readFile(new URL('../game.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const renderer = await readFile(new URL('../systems/world/safe-world-tilemap-v2184.js', import.meta.url), 'utf8');
  assert.match(game, /2201-phase17-terrain-road-integration-repair/);
  assert.match(game, /ETRANOM_SAFE_WORLD_TILEMAP_FRAME_V2184/);
  assert.match(renderer, /traceGlobalGround/); assert.match(renderer, /one-world-global-lattice/);
  assert.match(html, /v=2201-phase17-terrain-road-integration-repair/);
});
