// ETRANOM V2140 — Stage 3/24 geometry-driven terrain tile rendering.
// Reuses the existing V2096 authored PNGs and tile cadence; only the clipping
// footprint becomes a canonical polygon from world-geometry-v2140.js.
import { ETRANOM_WORLD_GEOMETRY_V2140, tracePolygonPathV2140 } from '../world/world-geometry-v2140.js?v=2140';

const imageCache = new Map();

function drawContinuousSafeWorldFoundation(ctx, camX, camY) {
  const ground = ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint;
  if (!ground?.points?.length) return { drawn: false, transitions: 0, textureMarks: 0 };
  ctx.save();
  if (!tracePolygonPathV2140(ctx, ground.points)) { ctx.restore(); return { drawn: false, transitions: 0, textureMarks: 0 }; }
  ctx.clip();
  ctx.fillStyle = ground.baseFill || '#343936';
  ctx.fillRect(ground.bounds.minX, ground.bounds.minY, ground.bounds.maxX-ground.bounds.minX, ground.bounds.maxY-ground.bounds.minY);
  let transitions = 0;
  for (const biome of ground.biomeTransitions || []) {
    const [cx, cy] = biome.center;
    const gradient = ctx.createRadialGradient(cx, cy, biome.radius * 0.08, cx, cy, biome.radius);
    gradient.addColorStop(0, `${biome.color}${Math.round(biome.opacity * 255).toString(16).padStart(2,'0')}`);
    gradient.addColorStop(0.62, `${biome.color}${Math.round(biome.opacity * 0.55 * 255).toString(16).padStart(2,'0')}`);
    gradient.addColorStop(1, `${biome.color}00`);
    ctx.fillStyle = gradient;
    ctx.fillRect(cx-biome.radius, cy-biome.radius, biome.radius*2, biome.radius*2);
    transitions++;
  }
  // Sparse, deterministic ground grain prevents a flat placeholder appearance
  // while keeping the full-world underlay cheap on mobile GPUs.
  const left = Math.max(ground.bounds.minX, camX - 220), right = Math.min(ground.bounds.maxX, camX + 940);
  const top = Math.max(ground.bounds.minY, camY - 180), bottom = Math.min(ground.bounds.maxY, camY + 850);
  let textureMarks = 0;
  for (let gy = Math.floor(top/44); gy <= Math.ceil(bottom/44); gy++) {
    for (let gx = Math.floor(left/52); gx <= Math.ceil(right/52); gx++) {
      const n = hash(gx, gy, 2181);
      if (n < 0.48) continue;
      const x = gx*52 + hash(gx,gy,2182)*22;
      const y = gy*44 + hash(gx,gy,2183)*18;
      ctx.fillStyle = n > 0.82 ? 'rgba(190,170,130,.075)' : 'rgba(8,12,12,.085)';
      ctx.beginPath(); ctx.ellipse(x, y, 1.2 + n*1.5, .7 + n*.65, n*2.2, 0, Math.PI*2); ctx.fill();
      textureMarks++;
    }
  }
  ctx.restore();
  return { drawn: true, transitions, textureMarks };
}

function getImage(filePath) {
  let img = imageCache.get(filePath);
  if (!img && typeof Image !== 'undefined') {
    img = new Image();
    img.decoding = 'async';
    img.src = filePath;
    imageCache.set(filePath, img);
  }
  return img;
}
function hash(a, b, seed) {
  const value = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

export function drawTerrainSpritesV2140(ctx, camX = 0, camY = 0) {
  if (!ctx || typeof ctx.drawImage !== 'function' || typeof ctx.save !== 'function') return { drawn: 0, regions: 0 };
  const left = camX - 220, right = camX + 940, top = camY - 180, bottom = camY + 850;
  let drawn = 0, regionsDrawn = 0;
  const foundation = drawContinuousSafeWorldFoundation(ctx, camX, camY);
  for (const region of ETRANOM_WORLD_GEOMETRY_V2140.terrainFootprints) {
    const bounds = region.bounds;
    if (bounds.maxX < left || bounds.minX > right || bounds.maxY < top || bounds.minY > bottom) continue;
    ctx.save();
    if (!tracePolygonPathV2140(ctx, region.points)) { ctx.restore(); continue; }
    ctx.clip();
    // V2179 Stage 35: establish a continuous biome-colored ground beneath the
    // transparent margins between diamond terrain sprites. This also prevents
    // the browser/canvas fallback surface (the pale debug-like grid) from
    // leaking through while image assets are still loading.
    ctx.fillStyle = region.baseFill || '#343b3b';
    ctx.fillRect(bounds.minX, bounds.minY, bounds.maxX - bounds.minX, bounds.maxY - bounds.minY);
    const tile = region.tilePlacement;
    const startCol = Math.floor((left - region.center.x) / tile.stepX) - 1;
    const endCol = Math.ceil((right - region.center.x) / tile.stepX) + 1;
    const startRow = Math.floor((top - region.center.y) / tile.stepY) - 1;
    const endRow = Math.ceil((bottom - region.center.y) / tile.stepY) + 1;
    let regionDrawn = 0;
    for (let row = startRow; row <= endRow; row++) {
      const y = region.center.y + row * tile.stepY;
      if (y < top - 100 || y > bottom + 100) continue;
      for (let col = startCol; col <= endCol; col++) {
        const x = region.center.x + col * tile.stepX + ((row & 1) ? tile.alternateRowOffsetX : 0);
        if (x < left - 100 || x > right + 100) continue;
        const variant = Math.floor(hash(col, row, region.variantSeed) * region.assetFiles.length);
        const image = getImage(region.assetRoot + region.assetFiles[variant]);
        if (!image || !image.complete || !image.naturalWidth) continue;
        ctx.drawImage(image, x - tile.width / 2, y - tile.height / 2, tile.width, tile.height);
        drawn++;
        regionDrawn++;
      }
    }
    if (regionDrawn) regionsDrawn++;
    ctx.restore();
  }
  return { drawn, regions: regionsDrawn, foundation };
}

export function auditTerrainSpriteCatalogV2140() {
  const regions = ETRANOM_WORLD_GEOMETRY_V2140.terrainFootprints;
  const assets = regions.flatMap((region) => region.assetFiles);
  return Object.freeze({
    ok: regions.length === 4 && !!ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint?.points?.length && assets.length === 16 && new Set(assets).size === 16 && regions.every(region => /^#[0-9a-f]{6}$/i.test(region.baseFill || '')),
    version: 2140,
    regions: regions.length,
    tileVariants: assets.length,
    continuousUnderlays: regions.filter(region => /^#[0-9a-f]{6}$/i.test(region.baseFill || '')).length,
    safeWorldFoundation: ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint?.points?.length || 0,
    biomeTransitions: ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint?.biomeTransitions?.length || 0,
    assetRoot: './assets/safe-zone/terrain-v2096/',
    placementCadence: { stepX: 100, stepY: 66, tileWidth: 200, tileHeight: 132 },
    collisionChanges: false
  });
}

export const TERRAIN_SPRITE_REGIONS_V2140 = Object.freeze(ETRANOM_WORLD_GEOMETRY_V2140.terrainFootprints.map((region) => Object.freeze({ id: region.id, tileCount: region.assetFiles.length, pointCount: region.pointCount })));
