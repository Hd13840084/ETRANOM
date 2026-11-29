import test from 'node:test';
import assert from 'node:assert/strict';
import { createCameraMotionV2197, auditCameraMotionV2197, CAMERA_MOTION_V2197 } from '../../systems/world/camera-motion-v2197.js';

function fakeRig(initial = { x: 0, y: 0 }) {
  let p = { ...initial };
  return { update(target) { p = { x: target.x, y: target.y }; return { ...p }; }, snapshot() { return { ...p }; } };
}

test('camera initializes directly on the spawn point', () => {
  const camera = createCameraMotionV2197(fakeRig());
  assert.deepEqual(camera.update({ x: 100, y: 200 }, 0), { x: 100, y: 200 });
});
test('dead-zone prevents tiny player movement from moving the camera', () => {
  const camera = createCameraMotionV2197(fakeRig());
  camera.update({ x: 100, y: 100 }, 0);
  assert.deepEqual(camera.update({ x: 110, y: 108 }, 0.016), { x: 100, y: 100 });
});
test('camera begins following after player exits the dead-zone', () => {
  const camera = createCameraMotionV2197(fakeRig(), { lookAheadSeconds: 0 });
  camera.update({ x: 100, y: 100 }, 0);
  const next = camera.update({ x: 150, y: 100 }, 0.016);
  assert.ok(next.x > 100 && next.x <= 150);
});
test('movement lead is bounded', () => {
  const camera = createCameraMotionV2197(fakeRig(), { deadZoneX: 0, deadZoneY: 0, lookAheadSeconds: 10, maxLookAhead: 20 });
  camera.update({ x: 0, y: 0 }, 0);
  camera.update({ x: 100, y: 0 }, 0.016);
  assert.ok(camera.snapshot().target.x <= 120);
});
test('large discontinuity resets instead of dragging camera across map', () => {
  const camera = createCameraMotionV2197(fakeRig());
  camera.update({ x: 0, y: 0 }, 0);
  assert.deepEqual(camera.update({ x: 1000, y: 1000 }, 0.016), { x: 1000, y: 1000 });
});
test('invalid player values are safely normalized', () => {
  const camera = createCameraMotionV2197(fakeRig());
  const result = camera.update({ x: NaN, y: Infinity }, 0);
  assert.deepEqual(result, { x: 0, y: 0 });
});
test('audit and configuration are valid', () => {
  assert.equal(auditCameraMotionV2197().ok, true);
  assert.equal(CAMERA_MOTION_V2197.version, 2197);
});
test('game integration uses the new camera adapter without changing world transforms', async () => {
  const fs = await import('node:fs/promises');
  const game = await fs.readFile(new URL('../../game.js', import.meta.url), 'utf8');
  assert.match(game, /createCameraMotionV2197\(cameraBaseRig\)/);
  assert.match(game, /ctx\.translate\(-cameraPosition\.x, -cameraPosition\.y\)/);
  assert.match(game, /window\.ETRANOM_CAMERA_MOTION_AUDIT_V2197/);
});
