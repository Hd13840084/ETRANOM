import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditSafeWorldFinalAcceptanceV2202, getRequiredSafeWorldRenderStackV2202 } from '../../systems/world/safe-world-final-acceptance-v2202.js?v=2202';
import { auditWorldSurfaceIntegrationV2201 } from '../../systems/world/world-surface-integration-v2201.js?v=2201';
import { getSafeWorldTileAssetContractV2184 } from '../../systems/world/safe-world-tilemap-v2184.js?v=2184';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const phaseAudit = { ok: true, total: 16, passed: 16, failed: 0 };
const surfaceAudit = auditWorldSurfaceIntegrationV2201();
const registries = { buildingCount: 27, npcCount: 43, treeCount: 27, localRoadCount: 30, connectorRoadCount: 3 };

test('phase 18 acceptance requires every earlier phase and phase 17 to pass', () => {
  assert.equal(auditSafeWorldFinalAcceptanceV2202({ phaseAudit, surfaceAudit, registries }).ok, true);
  assert.equal(auditSafeWorldFinalAcceptanceV2202({ phaseAudit: { ...phaseAudit, passed: 15 }, surfaceAudit, registries }).ok, false);
  assert.equal(auditSafeWorldFinalAcceptanceV2202({ phaseAudit, surfaceAudit: { ...surfaceAudit, ok: false }, registries }).ok, false);
});

test('the canonical world render stack has no duplicate or legacy overdraw pass', () => {
  const stack = getRequiredSafeWorldRenderStackV2202();
  assert.equal(new Set(stack).size, stack.length);
  assert.equal(stack.includes('road-system-v2142-vector-render'), false);
  assert.equal(stack.includes('path-system-v2143-render'), false);
  assert.equal(auditSafeWorldFinalAcceptanceV2202({ phaseAudit, surfaceAudit, renderStack: [...stack, stack[0]], registries }).ok, false);
});

test('all four frontier tile images are present and match the live tilemap contract', () => {
  const frontier = getSafeWorldTileAssetContractV2184().find(item => item.id === 'frontier');
  assert.equal(frontier.assetRoot, './assets/safe-zone/terrain-v2201/');
  assert.deepEqual(frontier.files, ['frontier_01.png','frontier_02.png','frontier_03.png','frontier_04.png']);
  for (const file of frontier.files) assert.equal(fs.existsSync(path.join(ROOT, 'assets/safe-zone/terrain-v2201', file)), true, file);
});

test('phase 17 biome assets are 20 unique files and every path resolves', () => {
  const assets = getSafeWorldTileAssetContractV2184();
  const files = assets.flatMap(item => item.files);
  assert.equal(files.length, 20);
  assert.equal(new Set(files).size, 20);
  for (const biome of assets) for (const file of biome.files) {
    assert.equal(fs.existsSync(path.join(ROOT, biome.assetRoot.replace('./',''), file)), true, `${biome.id}/${file}`);
  }
});

test('phase 18 gate preserves world geometry and requires expected registries', () => {
  const result = auditSafeWorldFinalAcceptanceV2202({ phaseAudit, surfaceAudit, registries });
  assert.equal(result.visualAndGameplayGeometryMutated, false);
  assert.equal(result.buildingCount, 27);
  assert.equal(result.localRoadCount, 30);
  assert.equal(result.connectorRoadCount, 3);
});
