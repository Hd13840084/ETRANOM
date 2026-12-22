import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import {
  ETRANOM_NORTHERN_RIVER_V2182,
  auditSafeWorldCirculationV2182,
  drawSafeWorldRoadNetworkV2182,
  drawSafeWorldNorthernRiverV2182,
  drawSafeWorldLandmarkBridgeV2182
} from '../../systems/world/safe-world-circulation-v2182.js';
import { ETRANOM_WORLD_STRUCTURE_V2138 } from '../../systems/world/world-structure-v2138.js';
import { ETRANOM_WORLD_GEOMETRY_V2140, pointInPolygonV2140 } from '../../systems/world/world-geometry-v2140.js';
import { ETRANOM_ROAD_SYSTEM_V2142 } from '../../systems/world/road-system-v2142.js';
import { ETRANOM_PATH_SYSTEM_V2143 } from '../../systems/world/path-system-v2143.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const fakeContext = () => new Proxy({}, {
  get(target, key) {
    if (!(key in target)) target[key] = () => {};
    return target[key];
  },
  set(target, key, value) { target[key] = value; return true; }
});

test('safe-world circulation has all settlement connectors, all ten gate tracks and full landmark coverage', () => {
  const audit = auditSafeWorldCirculationV2182();
  assert.equal(audit.ok, true, audit.errors.join('; '));
  assert.equal(audit.settlementsCovered, 4);
  assert.equal(audit.connectorRoads, 3);
  assert.equal(audit.gateApproaches, 10);
  assert.equal(audit.landmarkCoverage, 8);
  assert.equal(audit.localStreetCount, 30);
  assert.equal(audit.existingWaterways, 2);
  assert.equal(audit.registeredPhysicalBridges, 2);
  assert.equal(audit.collisionOrNavigationChanged, false);
});

test('all ten approach paths and the northern landmark river stay within the safe-world envelope', () => {
  const safe = ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint.points;
  for (const approach of ETRANOM_ROAD_SYSTEM_V2142.gateApproaches) {
    assert.ok(pointInPolygonV2140(approach.start.x, approach.start.y, safe), `${approach.gateId} start outside safe ground`);
    assert.ok(pointInPolygonV2140(approach.end.x, approach.end.y, safe), `${approach.gateId} end outside safe ground`);
  }
  for (const point of ETRANOM_NORTHERN_RIVER_V2182.centerline) {
    assert.ok(pointInPolygonV2140(point[0], point[1], safe), `river point outside safe ground: ${point}`);
  }
  for (const landmarkId of ETRANOM_NORTHERN_RIVER_V2182.sourceLandmarks) {
    const landmark = ETRANOM_WORLD_STRUCTURE_V2138.regions.safeWorld.landmarks.find(item => item.id === landmarkId);
    assert.ok(landmark);
    assert.ok(ETRANOM_NORTHERN_RIVER_V2182.centerline.some(([x, y]) => x === landmark.x && y === landmark.y));
  }
});

test('renderers are camera-safe and keep new northern bridge separate from the physical bridge registry', () => {
  const ctx = fakeContext();
  const roads = drawSafeWorldRoadNetworkV2182(ctx, 0, 0);
  assert.equal(roads.drawn, true);
  assert.equal(roads.connectorRoads, 3);
  assert.equal(roads.gateApproaches >= 1, true);
  assert.equal(roads.duplicateLegacyPasses, 0);
  const river = drawSafeWorldNorthernRiverV2182(ctx, 0, 0, 1200);
  assert.equal(river.drawn, true);
  assert.equal(river.version, 2182);
  const bridge = drawSafeWorldLandmarkBridgeV2182(ctx, 0, 0);
  assert.equal(bridge.version, 2182);
  assert.ok(bridge.drawn === true || bridge.reason === 'asset-loading');
  assert.equal(ETRANOM_NORTHERN_RIVER_V2182.bridge.renderOnly, true);
});

test('the new pass is active exactly in the safe-world render stack and does not create danger-zone content', () => {
  const game = readFileSync(resolve(ROOT, 'game.js'), 'utf8');
  assert.match(game, /safe-world-circulation-v2182\.js\?v=2182/);
  assert.match(game, /drawSafeWorldRoadNetworkV2182\(ctx, camX, camY\)/);
  assert.match(game, /drawSafeWorldNorthernRiverV2182\(ctx, camX, camY, t\)/);
  assert.match(game, /drawSafeWorldLandmarkBridgeV2182\(ctx, camX, camY\)/);
  assert.match(game, /2201-phase17-terrain-road-integration-repair/);
  const riverLayer = game.indexOf('drawSafeWorldNorthernRiverV2182(ctx, camX, camY, t)');
  const localRoadLayer = game.indexOf('drawSettlementLayoutV2173(ctx, camX, camY, t, { skipLegacyPlaza: true })');
  const vegetationLayer = game.indexOf('drawTreesVegetationV2148(ctx, camX, camY, p.x');
  const landmarkBridgeLayer = game.indexOf('drawSafeWorldLandmarkBridgeV2182(ctx, camX, camY)');
  assert.ok(riverLayer >= 0 && riverLayer < localRoadLayer && riverLayer < vegetationLayer, 'river is a ground layer below roads and vegetation');
  assert.ok(landmarkBridgeLayer > vegetationLayer, 'bridge is layered above the river and world structures');
  assert.equal(ETRANOM_WORLD_STRUCTURE_V2138.regions.dangerFrontiers.length, 6);
  assert.equal(ETRANOM_PATH_SYSTEM_V2143.coverage.roadLinks, 3);
});
