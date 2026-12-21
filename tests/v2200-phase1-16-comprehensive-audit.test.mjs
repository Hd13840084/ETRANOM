import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { auditSafeWorldPhasesV2200, getSafeWorldPhaseAuditV2200 } from '../systems/world/phase1-16-comprehensive-audit-v2200.js';

const root = process.cwd();
const good = Object.fromEntries([
  'phase1WorldScope','safeWorldTilemap','buildingArchitecture','buildingDetailDressing',
  'centralFountainPlaza','cityEntrance','vegetation','npcPlacement','characterPresentation',
  'worldRenderContract','depthLighting','npcResidency','artDirection','cameraMotion',
  'onlineWorldIntegrity','mobileRuntime'
].map(key => [key, { ok: true, issues: [] }]));

test('V2200 aggregates exactly sixteen phase audits and passes only when all are healthy', () => {
  const result = auditSafeWorldPhasesV2200(good);
  assert.equal(result.ok, true);
  assert.equal(result.total, 16);
  assert.equal(result.passed, 16);
  assert.equal(result.failed, 0);
  assert.equal(getSafeWorldPhaseAuditV2200(result, 16).key, 'mobileRuntime');
});

test('V2200 reports missing and failed audits by phase without hiding the source issue', () => {
  const audits = { ...good, cameraMotion: { ok: false, issues: ['camera_bounds'] } };
  delete audits.onlineWorldIntegrity;
  const result = auditSafeWorldPhasesV2200(audits);
  assert.equal(result.ok, false);
  assert.equal(result.failed, 2);
  assert.deepEqual(result.failedPhases.map(x => x.phase), [14, 15]);
  assert.deepEqual(result.failedPhases[0].issues, ['camera_bounds']);
  assert.deepEqual(result.failedPhases[1].issues, ['audit_missing']);
});

test('V2200 is wired to the live runtime audits and the active game entry', () => {
  const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(game, /auditSafeWorldPhasesV2200/);
  assert.match(game, /ETRANOM_SAFE_WORLD_PHASES_AUDIT_V2200/);
  assert.match(game, /auditSafeWorldFinalAcceptanceV2202/);
  assert.match(game, /ETRANOM_SAFE_WORLD_FINAL_ACCEPTANCE_V2202/);
  assert.match(game, /auditWorldPresenceIntegrityV2198/);
  assert.match(game, /ETRANOM_SAFE_WORLD_DEPTH_LIGHTING_AUDIT_V2194/);
  assert.match(html, /2202-phase18-final-safe-world-acceptance/);
});
