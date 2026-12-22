// ETRANOM V2184 — Phase 2: one continuous, globally aligned safe-world tilemap.
// Rendering-only: preserves all legacy world coordinates, collision, navigation,
// road geometry, NPC placement, saves and online player state.
import { ETRANOM_WORLD_GEOMETRY_V2140, tracePolygonPathV2140 } from './world-geometry-v2140.js?v=2140';
import { ETRANOM_WORLD_STRUCTURE_V2138 } from './world-structure-v2138.js?v=2138';

const GEOMETRY = ETRANOM_WORLD_GEOMETRY_V2140;
const GROUND = GEOMETRY.safeWorldFootprint;
const REGIONS = GEOMETRY.terrainFootprints;
const WORLD_STRUCTURE = ETRANOM_WORLD_STRUCTURE_V2138;
const TILE = Object.freeze({
  width: 200,
  height: 132,
  stepX: 100,
  stepY: 66,
  alternateRowOffsetX: 50,
  originX: 0,
  originY: 0,
  anchor: 'center',
  contract: 'one-world-global-lattice'
});
const imageCache = new Map();
const FRONTIER_REGION = Object.freeze({
  id: 'frontier', settlementId: null, name: 'inter-settlement wild ground',
  center: Object.freeze({ x: 1500, y: 1450 }), radii: Object.freeze({ x: 2100, y: 1750 }),
  baseFill: '#343b34', assetRoot: './assets/safe-zone/terrain-v2201/',
  assetFiles: Object.freeze(['frontier_01.png', 'frontier_02.png', 'frontier_03.png', 'frontier_04.png'])
});
const REGION_BY_ID = new Map([...REGIONS, FRONTIER_REGION].map((region) => [region.id, region]));

function hash01(a, b, seed = 2184) {
  const value = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453123;
  return value - Math.floor(value);
}
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

export function getSafeWorldTileAssetContractV2184() {
  return Object.freeze([...REGIONS, FRONTIER_REGION].map(region => Object.freeze({
    id: region.id,
    assetRoot: region.assetRoot,
    files: Object.freeze([...region.assetFiles])
  })));
}

export function getSafeWorldTileAnchorV2184(column, row) {
  const x = TILE.originX + column * TILE.stepX + ((row & 1) ? TILE.alternateRowOffsetX : 0);
  const y = TILE.originY + row * TILE.stepY;
  return Object.freeze({ x, y, column, row });
}

function normalizedRegionDistance(region, x, y) {
  const dx = (x - region.center.x) / Math.max(1, region.radii.x);
  const dy = (y - region.center.y) / Math.max(1, region.radii.y);
  return Math.hypot(dx, dy);
}

// A shared world lattice means biome changes never reset tile rows or create
// independent tile seams at settlement footprints. A narrow deterministic
// transition band interleaves the neighboring biome sets without hard borders.
function findNearestRegions(x, y) {
  let primary = null, secondary = null;
  let primaryDistance = Infinity, secondaryDistance = Infinity;
  for (const region of REGIONS) {
    const distance = normalizedRegionDistance(region, x, y);
    if (distance < primaryDistance) {
      secondary = primary; secondaryDistance = primaryDistance;
      primary = region; primaryDistance = distance;
    } else if (distance < secondaryDistance) {
      secondary = region; secondaryDistance = distance;
    }
  }
  return { primary, secondary, primaryDistance, secondaryDistance };
}

function nearestBiomeId(x, y) {
  return findNearestRegions(x, y).primary?.id || null;
}

// A shared world lattice means biome changes never reset tile rows or create
// independent tile seams at settlement footprints. A narrow deterministic
// transition band interleaves the neighboring biome sets without hard borders.
export function resolveSafeWorldBiomeV2184(x, y, column = 0, row = 0) {
  const { primary, secondary, primaryDistance, secondaryDistance } = findNearestRegions(x, y);
  if (!primary) return Object.freeze({ id: null, variantIndex: 0, secondaryId: null, transition: 0 });

  // The settlements occupy only part of the safe-world footprint. The former
  // resolver extended the nearest settlement biome across every interstitial
  // tile, making the whole map read as paved city floor. Fade into a dedicated
  // natural frontier surface once a tile is beyond the authored settlement rim.
  const frontierBlend = clamp((primaryDistance - 0.88) / 0.34, 0, 1);
  const useFrontier = hash01(column, row, 22011) < frontierBlend;
  const separation = secondary ? Math.max(0, secondaryDistance - primaryDistance) : 1;
  const transition = secondary ? clamp(1 - separation / 0.34, 0, 1) * 0.36 : 0;
  const chooseSecondary = !useFrontier && secondary && hash01(column, row, 21841) < transition;
  const selected = useFrontier ? FRONTIER_REGION : chooseSecondary ? secondary : primary;
  const selectedIndex = selected === FRONTIER_REGION ? 4 : REGIONS.indexOf(selected);
  const variantIndex = Math.min(selected.assetFiles.length - 1, Math.floor(hash01(column, row, 21842 + selectedIndex) * selected.assetFiles.length));
  return Object.freeze({
    id: selected.id,
    variantIndex,
    asset: selected.assetFiles[variantIndex],
    secondaryId: useFrontier ? primary.id : chooseSecondary ? primary.id : (transition > 0 ? secondary.id : null),
    transition: Number(Math.max(transition, frontierBlend).toFixed(4)),
    primaryDistance: Number(primaryDistance.toFixed(4)),
    secondaryDistance: secondary ? Number(secondaryDistance.toFixed(4)) : null,
    frontierBlend: Number(frontierBlend.toFixed(4))
  });
}

function getImage(filePath) {
  if (imageCache.has(filePath)) return imageCache.get(filePath);
  if (typeof Image === 'undefined') return null;
  const image = new Image();
  image.decoding = 'async';
  image.src = filePath;
  imageCache.set(filePath, image);
  return image;
}

function traceGlobalGround(ctx, camX, camY) {
  if (!GROUND?.points?.length || !tracePolygonPathV2140(ctx, GROUND.points)) return { drawn: false, transitions: 0, textureMarks: 0 };
  ctx.save();
  ctx.clip();
  const bounds = GROUND.bounds;
  ctx.fillStyle = GROUND.baseFill || '#343936';
  ctx.fillRect(bounds.minX, bounds.minY, bounds.maxX - bounds.minX, bounds.maxY - bounds.minY);

  // V2193 Phase 10: continuous material substrate below every tile, road,
  // building and actor. This removes transparent pinholes between isometric
  // tile sprites and gives each settlement a readable ground material.
  const substrateLeft = Math.max(bounds.minX, camX - 220);
  const substrateRight = Math.min(bounds.maxX, camX + 940);
  const substrateTop = Math.max(bounds.minY, camY - 180);
  const substrateBottom = Math.min(bounds.maxY, camY + 850);
  const substratePalette = {
    ashen_city: ['rgba(190,178,151,.115)', 'rgba(13,16,19,.18)', 'rgba(104,104,98,.12)'],
    farmland: ['rgba(198,157,91,.14)', 'rgba(44,31,17,.16)', 'rgba(126,100,57,.12)'],
    rootwood: ['rgba(133,162,105,.13)', 'rgba(13,29,18,.18)', 'rgba(77,105,61,.13)'],
    ironstone: ['rgba(187,190,197,.14)', 'rgba(20,24,31,.18)', 'rgba(102,109,121,.13)'],
    frontier: ['rgba(145,132,103,.12)', 'rgba(16,18,16,.17)', 'rgba(93,91,74,.12)']
  };
  let substrateMarks = 0;
  for (let gy = Math.floor(substrateTop / 46); gy <= Math.ceil(substrateBottom / 46); gy++) {
    for (let gx = Math.floor(substrateLeft / 52); gx <= Math.ceil(substrateRight / 52); gx++) {
      const n = hash01(gx, gy, 21931);
      if (n < .37) continue;
      const x = gx * 52 + hash01(gx, gy, 21932) * 43;
      const y = gy * 46 + hash01(gx, gy, 21933) * 37;
      const biomeId = nearestBiomeId(x, y);
      const palette = substratePalette[biomeId] || substratePalette.frontier;
      const radius = 1.2 + hash01(gx, gy, 21934) * 4.1;
      ctx.fillStyle = n > .79 ? palette[0] : n > .57 ? palette[2] : palette[1];
      ctx.beginPath();
      if (biomeId === 'farmland') {
        ctx.ellipse(x, y, radius * 2.8, .8 + radius * .22, -.18 + hash01(gx, gy, 21935) * .36, 0, Math.PI * 2);
      } else if (biomeId === 'rootwood') {
        ctx.ellipse(x, y, radius * 1.5, radius * .62, hash01(gx, gy, 21935) * Math.PI, 0, Math.PI * 2);
      } else {
        ctx.ellipse(x, y, radius, radius * .58, hash01(gx, gy, 21935) * Math.PI, 0, Math.PI * 2);
      }
      ctx.fill();
      substrateMarks++;
    }
  }
  // A soft edge falloff gives the playable land a natural boundary rather than
  // a hard polygon cut. The clip guarantees it never spills outside safe land.
  const edge = ctx.createRadialGradient((bounds.minX + bounds.maxX) / 2, (bounds.minY + bounds.maxY) / 2, 280, (bounds.minX + bounds.maxX) / 2, (bounds.minY + bounds.maxY) / 2, Math.max(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY) * .62);
  edge.addColorStop(0, 'rgba(0,0,0,0)');
  edge.addColorStop(.72, 'rgba(0,0,0,.025)');
  edge.addColorStop(1, 'rgba(0,0,0,.22)');
  ctx.fillStyle = edge;
  ctx.fillRect(bounds.minX, bounds.minY, bounds.maxX - bounds.minX, bounds.maxY - bounds.minY);

  let transitions = 0;
  for (const biome of GROUND.biomeTransitions || []) {
    const [cx, cy] = biome.center;
    const gradient = ctx.createRadialGradient(cx, cy, biome.radius * 0.08, cx, cy, biome.radius);
    const opacity = clamp(Number(biome.opacity) || 0, 0, 1);
    gradient.addColorStop(0, `${biome.color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`);
    gradient.addColorStop(0.62, `${biome.color}${Math.round(opacity * 0.55 * 255).toString(16).padStart(2, '0')}`);
    gradient.addColorStop(1, `${biome.color}00`);
    ctx.fillStyle = gradient;
    ctx.fillRect(cx - biome.radius, cy - biome.radius, biome.radius * 2, biome.radius * 2);
    transitions++;
  }

  // Organic low-density material grain fills the transparent gaps between
  // diamond sprites without exposing the logical tile lattice or a debug grid.
  // Each settlement uses a restrained local palette; the marks are jittered and
  // hash-driven so the underlay reads as continuous hand-scattered ground.
  const left = Math.max(bounds.minX, camX - 220);
  const right = Math.min(bounds.maxX, camX + 940);
  const top = Math.max(bounds.minY, camY - 180);
  const bottom = Math.min(bounds.maxY, camY + 850);
  const grainPalettes = {
    ashen_city: ['rgba(177,168,147,.105)', 'rgba(7,10,13,.13)'],
    farmland: ['rgba(184,145,82,.12)', 'rgba(25,20,13,.14)'],
    rootwood: ['rgba(109,145,91,.12)', 'rgba(5,17,11,.16)'],
    ironstone: ['rgba(177,179,185,.12)', 'rgba(18,20,25,.15)'],
    frontier: ['rgba(150,139,110,.11)', 'rgba(13,17,14,.15)']
  };
  let textureMarks = 0;
  for (let gy = Math.floor(top / 32); gy <= Math.ceil(bottom / 32); gy++) {
    for (let gx = Math.floor(left / 36); gx <= Math.ceil(right / 36); gx++) {
      const n = hash01(gx, gy, 21843);
      if (n < 0.64) continue;
      const x = gx * 36 + hash01(gx, gy, 21844) * 31;
      const y = gy * 32 + hash01(gx, gy, 21845) * 27;
      const biomeId = nearestBiomeId(x, y);
      const palette = grainPalettes[biomeId] || grainPalettes.frontier;
      ctx.fillStyle = n > 0.84 ? palette[0] : palette[1];
      ctx.beginPath();
      if (biomeId === 'farmland') {
        const length = 2.2 + n * 4.6;
        ctx.ellipse(x, y, length, 0.65 + n * 0.45, 0.16 + hash01(gx, gy, 21846) * 0.28, 0, Math.PI * 2);
      } else if (biomeId === 'rootwood') {
        ctx.ellipse(x, y, 1.2 + n * 2.3, 0.8 + n * 1.2, hash01(gx, gy, 21846) * Math.PI, 0, Math.PI * 2);
      } else {
        ctx.ellipse(x, y, 1.1 + n * 2.6, 0.7 + n * 1.15, hash01(gx, gy, 21846) * Math.PI, 0, Math.PI * 2);
      }
      ctx.fill();
      textureMarks++;
    }
  }
  ctx.restore();
  return { drawn: true, transitions, textureMarks, substrateMarks };
}

export function drawSafeWorldTilemapV2184(ctx, camX = 0, camY = 0) {
  if (!ctx || typeof ctx.drawImage !== 'function' || typeof ctx.save !== 'function') {
    return Object.freeze({ drawn: false, version: 2184, reason: 'invalid-canvas-context' });
  }
  const left = camX - 220;
  const right = camX + 940;
  const top = camY - 180;
  const bottom = camY + 850;
  const foundation = traceGlobalGround(ctx, camX, camY);
  if (!foundation.drawn) return Object.freeze({ drawn: false, version: 2184, reason: 'safe-world-footprint-unavailable', foundation });

  let candidates = 0;
  let drawn = 0;
  let pending = 0;
  const usedBiomes = new Set();
  const usedAssets = new Set();
  const startRow = Math.floor((top - TILE.height) / TILE.stepY);
  const endRow = Math.ceil((bottom + TILE.height) / TILE.stepY);

  // The lattice is global (origin 0,0), not re-created around each settlement.
  // The polygon clip keeps tiles and the ground foundation inside the safe world.
  ctx.save();
  if (!tracePolygonPathV2140(ctx, GROUND.points)) {
    ctx.restore();
    return Object.freeze({ drawn: false, version: 2184, reason: 'invalid-safe-world-polygon', foundation });
  }
  ctx.clip();
  for (let row = startRow; row <= endRow; row++) {
    const rowOffset = (row & 1) ? TILE.alternateRowOffsetX : 0;
    const startColumn = Math.floor((left - TILE.width - rowOffset) / TILE.stepX);
    const endColumn = Math.ceil((right + TILE.width - rowOffset) / TILE.stepX);
    for (let column = startColumn; column <= endColumn; column++) {
      const anchor = getSafeWorldTileAnchorV2184(column, row);
      if (anchor.x < left - TILE.width || anchor.x > right + TILE.width || anchor.y < top - TILE.height || anchor.y > bottom + TILE.height) continue;
      candidates++;
      const biome = resolveSafeWorldBiomeV2184(anchor.x, anchor.y, column, row);
      const region = REGION_BY_ID.get(biome.id);
      if (!region || !biome.asset) continue;
      const path = region.assetRoot + biome.asset;
      const image = getImage(path);
      if (!image || !image.complete || !image.naturalWidth) {
        pending++;
        continue;
      }
      // Source dimensions are normalized to the fixed logical tile footprint;
      // this compensates for two legacy 141px-wide crops without changing grid pitch.
      ctx.drawImage(image, anchor.x - TILE.width / 2, anchor.y - TILE.height / 2, TILE.width, TILE.height);
      drawn++;
      usedBiomes.add(region.id);
      usedAssets.add(biome.asset);
    }
  }
  ctx.restore();
  return Object.freeze({
    drawn: true,
    version: 2193,
    renderer: 'continuous-substrate-global-biome-lattice-with-frontier-surface-v2201',
    candidates,
    drawnTiles: drawn,
    pendingTiles: pending,
    regions: usedBiomes.size,
    regionIds: [...usedBiomes],
    tileVariants: usedAssets.size,
    grid: { ...TILE },
    foundation,
    collisionChanges: false,
    navigationChanges: false,
    onlineStateChanges: false
  });
}

export function auditSafeWorldTilemapV2184() {
  const allAssets = [...REGIONS, FRONTIER_REGION].flatMap((region) => region.assetFiles);
  const polygonValid = Array.isArray(GROUND?.points) && GROUND.points.length >= 12 &&
    GROUND.points.every((point) => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite));
  const boundsValid = GROUND?.bounds && GROUND.bounds.minX < GROUND.bounds.maxX && GROUND.bounds.minY < GROUND.bounds.maxY;
  const regionsValid = REGIONS.length === 4 && new Set(REGIONS.map((region) => region.id)).size === 4 &&
    REGIONS.every((region) => region.assetFiles?.length === 4 && region.assetFiles.every((file) => file.endsWith('.png')) &&
      /^#[0-9a-f]{6}$/i.test(region.baseFill || '') && region.radii.x > 0 && region.radii.y > 0);
  const safeGateCount = WORLD_STRUCTURE.regions.safeWorld.perimeterGates.length;
  const connectorCount = WORLD_STRUCTURE.routeLinks.length;
  const currentFrontierCount = WORLD_STRUCTURE.regions.dangerFrontiers.length;
  const gridValid = TILE.width === 200 && TILE.height === 132 && TILE.stepX === 100 && TILE.stepY === 66 &&
    TILE.alternateRowOffsetX === 50 && TILE.contract === 'one-world-global-lattice';
  return Object.freeze({
    ok: polygonValid && boundsValid && regionsValid && allAssets.length === 20 && new Set(allAssets).size === 20 && gridValid && safeGateCount === 10 && connectorCount === 3 && currentFrontierCount === 6,
    version: 2184,
    phase: 2,
    scope: 'all-four-safe-settlements-plus-interstitial-land-and-safe-perimeter',
    continuousGroundEnvelope: polygonValid && boundsValid,
    settlements: REGIONS.map((region) => region.settlementId),
    biomeSurfaces: REGIONS.map((region) => ({ id: region.id, variants: region.assetFiles.length, baseFill: region.baseFill })),
    tileAssetCount: allAssets.length,
    settlementBiomeCount: REGIONS.length,
    frontierTileVariants: FRONTIER_REGION.assetFiles.length,
    interSettlementSurface: 'dedicated-natural-frontier-with-feathered-biome-rim',
    surfaceRevision: 2201,
    uniqueTileAssetCount: new Set(allAssets).size,
    tileGrid: { ...TILE },
    safePerimeterGates: safeGateCount,
    interSettlementConnectors: connectorCount,
    currentDangerRegionOneSubzones: currentFrontierCount,
    targetDangerRegions: 10,
    targetSubzonesPerDangerRegion: 6,
    targetDangerSubzonesTotal: 60,
    singleGlobalLattice: true,
    debugGridRendered: false,
    roadAndBuildingLayers: 'unchanged-existing-render-order',
    movementCollisionNavigationOnline: 'unchanged',
    dangerWorldContent: 'unchanged; 10 regions x 6 subzones contract remains deferred to later world-design phases'
  });
}
