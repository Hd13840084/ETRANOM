import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const geometry = await readFile(new URL('../../systems/world/world-geometry-v2140.js', import.meta.url), 'utf8');
const renderer = await readFile(new URL('../../systems/safe-zone/terrain-sprites-v2140.js', import.meta.url), 'utf8');
const game = await readFile(new URL('../../game.js', import.meta.url), 'utf8');
const html = await readFile(new URL('../../index.html', import.meta.url), 'utf8');

test('V2179 defines a biome underlay for every safe settlement terrain footprint', () => {
  for (const color of ['#343b3b', '#514638', '#26372d', '#414348']) assert.ok(geometry.includes(color));
  assert.match(geometry, /baseFill: definition\.baseFill/);
});

test('V2179 paints the clipped continuous ground before transparent terrain sprites', () => {
  const clip = renderer.indexOf('ctx.clip();');
  const underlay = renderer.indexOf('ctx.fillRect(bounds.minX');
  const tileLoop = renderer.indexOf('for (let row = startRow');
  assert.ok(clip >= 0 && underlay > clip && tileLoop > underlay);
  assert.match(renderer, /continuousUnderlays/);
});

test('V2179 is the active browser build and uses cache-busted terrain renderer', () => {
  assert.match(game, /drawTerrainSpritesV2140\(ctx, camX, camY\)/);
  assert.match(game, /terrain-sprites-v2140\.js\?v=2181/);
  assert.match(html, /game\.js\?v=2182-phase3-safe-world-circulation/);
});
