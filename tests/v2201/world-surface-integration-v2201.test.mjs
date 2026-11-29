import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveSafeWorldBiomeV2184, auditSafeWorldTilemapV2184 } from '../../systems/world/safe-world-tilemap-v2184.js?v=2184';
import { auditWorldSurfaceIntegrationV2201, drawWorldSurfaceIntegrationV2201 } from '../../systems/world/world-surface-integration-v2201.js?v=2201-phase17-surface-integration';
import { ETRANOM_WORLD_GEOMETRY_V2140 } from '../../systems/world/world-geometry-v2140.js?v=2140';
import { ETRANOM_SETTLEMENT_LAYOUT_V2173 } from '../../systems/world/settlement-layout-v2173.js?v=2173';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fakeContext = () => {
  const noop = () => {};
  return { save: noop, restore: noop, beginPath: noop, moveTo: noop, lineTo: noop, closePath: noop, clip: noop,
    fill: noop, stroke: noop, fillRect: noop, ellipse: noop, setLineDash: noop };
};

test('frontier tiles are real project assets and all biome tile references resolve', () => {
  const audit = auditSafeWorldTilemapV2184();
  assert.equal(audit.ok, true);
  for (const name of ['frontier_01.png','frontier_02.png','frontier_03.png','frontier_04.png']) {
    assert.equal(fs.existsSync(path.join(ROOT, 'assets/safe-zone/terrain-v2201', name)), true, name);
  }
  for (const region of ETRANOM_WORLD_GEOMETRY_V2140.terrainFootprints) {
    for (const name of region.assetFiles) assert.equal(fs.existsSync(path.join(ROOT, 'assets/safe-zone/terrain-v2096', name)), true, `${region.id}/${name}`);
  }
});

test('settlement centers keep their authored biome identity', () => {
  for (const [x,y,id] of [[1500,1050,'ashen_city'],[490,800,'farmland'],[2480,900,'rootwood'],[1900,2140,'ironstone']]) {
    assert.equal(resolveSafeWorldBiomeV2184(x,y,3,5).id, id);
  }
});

test('inter-settlement land no longer inherits an oversized paved settlement surface', () => {
  const samples = [[100,2000],[3000,1500],[2900,2200],[1500,300],[1500,2500]];
  const frontier = samples.filter(([x,y],i) => resolveSafeWorldBiomeV2184(x,y,i+10,i+20).id === 'frontier');
  assert.ok(frontier.length >= 4, `frontier sample count ${frontier.length}`);
});

test('settlement road graph is unique and integration audit passes', () => {
  assert.equal(ETRANOM_SETTLEMENT_LAYOUT_V2173.roads.length, 30);
  assert.equal(new Set(ETRANOM_SETTLEMENT_LAYOUT_V2173.roads.map(r => r.id)).size, 30);
  const audit = auditWorldSurfaceIntegrationV2201();
  assert.equal(audit.ok, true, JSON.stringify(audit.issues));
  assert.equal(audit.localRoads, 30);
  assert.equal(audit.connectorRoads, 3);
  assert.ok(audit.roadJunctions > 0);
});

test('ground accents are clipped to safe land and avoid road corridors', () => {
  const frame = drawWorldSurfaceIntegrationV2201(fakeContext(), 1050, 650, 'medium');
  assert.equal(frame.ok, true);
  assert.ok(frame.marks > 0);
  assert.ok(frame.roadClearanceSkips > 0);
  assert.equal(frame.visualOnly, true);
});

test('world geometry remains immutable after visual surface pass', () => {
  assert.equal(Object.isFrozen(ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint.points), true);
  assert.equal(Object.isFrozen(ETRANOM_SETTLEMENT_LAYOUT_V2173.roads), true);
});
