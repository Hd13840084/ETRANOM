import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const game = await readFile(new URL('../game.js', import.meta.url), 'utf8');
const detail = await readFile(new URL('../systems/world/environmental-detail-v2163.js', import.meta.url), 'utf8');

test('V2178 uses one canonical settlement street/plaza visual pass', () => {
  assert.match(game, /ETRANOM_SETTLEMENT_LAYOUT_FRAME_V2178/);
  assert.doesNotMatch(game, /drawRoadSystemV2142\(ctx, camX, camY\)/);
  assert.doesNotMatch(game, /drawPathSystemV2143\(ctx, camX, camY\)/);
  assert.doesNotMatch(game, /drawWorldArtKitGroundV2167\(ctx, camX, camY\)/);
  assert.doesNotMatch(game, /drawSafeZoneSpriteGroundV2118\(ctx, t, camX, camY, currentWeatherV2157\.season, 'ground'\)/);
});

test('V2178 reduces excessive micro-detail density without deleting the detail system', () => {
  assert.match(detail, /step: 82, maxSamples: 220/);
  assert.match(detail, /boundedGroundSamplesPerFrame: 220/);
  assert.match(detail, /drawEnvironmentalGroundDetailV2163/);
});
