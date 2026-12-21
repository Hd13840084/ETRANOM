import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createMobileRuntimePolicyV2199, detectMobileRuntimeProfileV2199, auditMobileRuntimePolicyV2199 } from '../../systems/world/mobile-runtime-policy-v2199.js';

test('low-end phones receive a bounded 30 FPS low-cost profile', () => {
  const profile = detectMobileRuntimeProfileV2199({ userAgent: 'Android Mobile', deviceMemory: 2, hardwareConcurrency: 2 });
  assert.equal(profile.targetFps, 30);
  assert.equal(profile.quality, 'low');
  assert.equal(profile.mobile, true);
});

test('mid-range phones receive a 45 FPS balanced profile', () => {
  const profile = detectMobileRuntimeProfileV2199({ mobile: true, deviceMemory: 4, hardwareConcurrency: 4 });
  assert.equal(profile.targetFps, 45);
  assert.equal(profile.quality, 'medium');
});


test('mobile devices with unavailable hardware hints default to balanced rather than full-cost rendering', () => {
  const profile = detectMobileRuntimeProfileV2199({ userAgent: 'iPhone Mobile' });
  assert.equal(profile.mobile, true);
  assert.equal(profile.quality, 'medium');
  assert.equal(profile.targetFps, 45);
});

test('high-end desktop/mobile hardware keeps the 60 FPS high profile', () => {
  const profile = detectMobileRuntimeProfileV2199({ mobile: false, deviceMemory: 16, hardwareConcurrency: 12 });
  assert.equal(profile.targetFps, 60);
  assert.equal(profile.quality, 'high');
});

test('save-data mode selects low-cost rendering even when hardware is unknown', () => {
  const profile = detectMobileRuntimeProfileV2199({ mobile: true, saveData: true });
  assert.equal(profile.quality, 'low');
  assert.equal(profile.targetFps, 30);
});

test('frame pacing respects profile target and allows first frame immediately', () => {
  const policy = createMobileRuntimePolicyV2199({ mobile: true, deviceMemory: 4, hardwareConcurrency: 4 });
  assert.equal(policy.shouldRender(100, 0), true);
  assert.equal(policy.shouldRender(110, 100), false);
  assert.equal(policy.shouldRender(123, 100), true);
});

test('quality governor cannot exceed the device budget', () => {
  const policy = createMobileRuntimePolicyV2199({ mobile: true, deviceMemory: 4, hardwareConcurrency: 4 });
  const quality = policy.applyQuality({ quality: 'high', detailPass: true, castShadows: true, particleScale: 1, vegetationMotion: true });
  assert.equal(quality.quality, 'medium');
  assert.equal(quality.castShadows, false);
  assert.equal(quality.particleScale, 0.72);
});

test('reduced-motion preference is preserved in the detected profile', () => {
  const profile = detectMobileRuntimeProfileV2199({ mobile: true, reducedMotion: true });
  assert.equal(profile.reducedMotion, true);
  const policy = createMobileRuntimePolicyV2199({ mobile: true, reducedMotion: true });
  const quality = policy.applyQuality({ quality: 'high' });
  assert.equal(quality.vegetationMotion, false);
  assert.equal(quality.particleScale, 0.72);
});

test('runtime audit passes', () => assert.equal(auditMobileRuntimePolicyV2199().ok, true));

test('game wiring uses adaptive quality, pacing and visibility pause without changing world projection', async () => {
  const game = await fs.readFile(new URL('../../game.js', import.meta.url), 'utf8');
  assert.match(game, /createMobileRuntimePolicyV2199/);
  assert.match(game, /mobileRuntimePolicyV2199\.shouldRender\(t, lastFrame\)/);
  assert.match(game, /mobileRuntimePolicyV2199\.applyQuality/);
  assert.match(game, /document\.addEventListener\('visibilitychange', visibilityHandlerV2199\)/);
  assert.match(game, /ctx\.translate\(-cameraPosition\.x, -cameraPosition\.y\)/);
  assert.match(game, /window\.__ETRANOM_GAME_BUILD__ = '2201-phase17-terrain-road-integration-repair'/);
});

test('index cache-bust points to current V2201 build', async () => {
  const html = await fs.readFile(new URL('../../index.html', import.meta.url), 'utf8');
  assert.match(html, /ETRANOM · V2201/);
  assert.match(html, /game\.js\?v=2201-phase17-terrain-road-integration-repair/);
});
