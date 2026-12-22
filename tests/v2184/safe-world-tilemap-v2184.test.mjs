import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { auditSafeWorldTilemapV2184, getSafeWorldTileAnchorV2184, resolveSafeWorldBiomeV2184, drawSafeWorldTilemapV2184 } from '../../systems/world/safe-world-tilemap-v2184.js';
import { ETRANOM_WORLD_GEOMETRY_V2140 } from '../../systems/world/world-geometry-v2140.js';

const root = new URL('../../', import.meta.url);

test('V2184 uses one shared grid over the complete continuous safe-world envelope', () => {
  const audit = auditSafeWorldTilemapV2184();
  assert.equal(audit.ok, true);
  assert.equal(audit.continuousGroundEnvelope, true);
  assert.equal(audit.settlements.length, 4);
  assert.equal(audit.tileAssetCount, 20);
  assert.equal(audit.frontierTileVariants, 4);
  assert.equal(audit.uniqueTileAssetCount, 20);
  assert.equal(audit.singleGlobalLattice, true);
  assert.equal(audit.debugGridRendered, false);
  assert.equal(audit.safePerimeterGates, 10);
  assert.equal(audit.interSettlementConnectors, 3);
  assert.equal(audit.currentDangerRegionOneSubzones, 6);
  assert.equal(audit.targetDangerRegions, 10);
  assert.equal(audit.targetSubzonesPerDangerRegion, 6);
  assert.equal(audit.targetDangerSubzonesTotal, 60);
  assert.deepEqual(audit.tileGrid, {
    width: 200, height: 132, stepX: 100, stepY: 66,
    alternateRowOffsetX: 50, originX: 0, originY: 0,
    anchor: 'center', contract: 'one-world-global-lattice'
  });
});

test('global tile anchors stay continuous between settlement boundaries', () => {
  const a = getSafeWorldTileAnchorV2184(12, 10);
  const b = getSafeWorldTileAnchorV2184(13, 10);
  const c = getSafeWorldTileAnchorV2184(12, 11);
  assert.equal(b.x - a.x, 100);
  assert.equal(b.y - a.y, 0);
  assert.equal(c.y - a.y, 66);
  assert.equal(a.x, 1200);
  assert.equal(b.x, 1300);
  assert.equal(c.x, 1250);
});

test('biome selection resolves the four authored surfaces at their settlement centers', () => {
  const expectations = [
    ['ashen_city', 1500, 1050],
    ['farmland', 490, 800],
    ['rootwood', 2480, 900],
    ['ironstone', 1900, 2140]
  ];
  for (const [expected, x, y] of expectations) {
    const resolved = resolveSafeWorldBiomeV2184(x, y, 0, 0);
    assert.equal(resolved.id, expected);
    assert.ok(resolved.variantIndex >= 0 && resolved.variantIndex < 4);
    assert.ok(resolved.asset.endsWith('.png'));
  }
});

test('all sixteen authored terrain images exist and tile crops retain supported source dimensions', async () => {
  const regions = ETRANOM_WORLD_GEOMETRY_V2140.terrainFootprints;
  const files = regions.flatMap((region) => region.assetFiles.map((file) => `${region.assetRoot}${file}`));
  assert.equal(files.length, 16);
  for (const file of files) {
    const path = new URL(file.replace(/^\.\//, ''), root);
    const info = await stat(path);
    assert.ok(info.size > 1000, `${file} is unexpectedly small`);
    const bytes = await readFile(path);
    assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    assert.ok([141, 200].includes(width), `${file} has an unreviewed width ${width}`);
    assert.equal(height, 132, `${file} height changed`);
  }
});

test('renderer establishes a clipped continuous base even before PNGs finish loading', () => {
  const calls = { saves: 0, restores: 0, clips: 0, fills: 0, gradients: 0 };
  const gradient = { addColorStop() {} };
  const ctx = {
    save() { calls.saves++; }, restore() { calls.restores++; },
    beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, clip() { calls.clips++; },
    fillRect() { calls.fills++; }, createRadialGradient() { calls.gradients++; return gradient; },
    beginPath() {}, ellipse() {}, fill() {}, drawImage() {}
  };
  const frame = drawSafeWorldTilemapV2184(ctx, 1200, 900);
  assert.equal(frame.drawn, true);
  assert.equal(frame.version, 2193);
  assert.equal(frame.renderer, 'continuous-substrate-global-biome-lattice-with-frontier-surface-v2201');
  assert.ok(frame.candidates > 50);
  assert.ok(frame.pendingTiles > 0);
  assert.equal(frame.collisionChanges, false);
  assert.equal(frame.navigationChanges, false);
  assert.equal(frame.onlineStateChanges, false);
  assert.ok(calls.clips >= 2);
  assert.ok(calls.fills >= 5);
  assert.equal(calls.gradients, 5);
  assert.ok(frame.foundation.textureMarks > 0);
  assert.ok(frame.foundation.textureMarks < 1200, 'ground grain stays bounded for mobile rendering');
  assert.equal(calls.saves, calls.restores);
});

test('renderer draws visible authored PNG tiles when image resources are ready', () => {
  const priorImage = globalThis.Image;
  globalThis.Image = class {
    constructor() { this.complete = true; this.naturalWidth = 200; this.naturalHeight = 132; }
    set src(value) { this._src = value; }
    get src() { return this._src; }
  };
  const calls = { draws: 0, saves: 0, restores: 0 };
  const gradient = { addColorStop() {} };
  const ctx = {
    save() { calls.saves++; }, restore() { calls.restores++; },
    beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, clip() {},
    fillRect() {}, createRadialGradient() { return gradient; },
    ellipse() {}, fill() {}, drawImage() { calls.draws++; }
  };
  try {
    const frame = drawSafeWorldTilemapV2184(ctx, 1450, 980);
    assert.ok(frame.drawnTiles > 0);
    assert.equal(calls.draws, frame.drawnTiles);
    assert.ok(frame.regions >= 2);
    assert.ok(frame.tileVariants > 0);
    assert.equal(calls.saves, calls.restores);
  } finally {
    if (priorImage === undefined) delete globalThis.Image;
    else globalThis.Image = priorImage;
  }
});

test('V2184 replaces the old per-settlement terrain pass in the active render loop', async () => {
  const game = await readFile(new URL('../../game.js', import.meta.url), 'utf8');
  const html = await readFile(new URL('../../index.html', import.meta.url), 'utf8');
  assert.match(game, /drawSafeWorldTilemapV2184/);
  assert.match(game, /ETRANOM_SAFE_WORLD_TILEMAP_AUDIT_V2184/);
  assert.match(game, /ETRANOM_SAFE_WORLD_TILEMAP_FRAME_V2184/);
  assert.match(game, /2201-phase17-terrain-road-integration-repair/);
  assert.doesNotMatch(game, /drawTerrainSpritesV2140\(ctx, camX, camY\)/);
  assert.match(html, /v=2201-phase17-terrain-road-integration-repair/);
});
