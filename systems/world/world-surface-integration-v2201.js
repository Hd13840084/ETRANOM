// ETRANOM V2201 — Stage 57 / Phase 17: terrain, paving and road-stack integration.
// Rendering-only detail pass. It never changes world coordinates, collision, nav,
// player movement, persistence or online presence.
import { ETRANOM_WORLD_GEOMETRY_V2140, pointInPolygonV2140 } from './world-geometry-v2140.js?v=2140';
import { ETRANOM_SETTLEMENT_LAYOUT_V2173, ETRANOM_ROAD_JUNCTIONS_V2201 } from './settlement-layout-v2173.js?v=2173';
import { ETRANOM_ROAD_SYSTEM_V2142 } from './road-system-v2142.js?v=2142';
import { ETRANOM_PATH_SYSTEM_V2143 } from './path-system-v2143.js?v=2143';
import { getSafeWorldTileAssetContractV2184 } from './safe-world-tilemap-v2184.js?v=2184';

const REGIONS = ETRANOM_WORLD_GEOMETRY_V2140.terrainFootprints;
const LOCAL_ROADS = ETRANOM_SETTLEMENT_LAYOUT_V2173.roads;
const CONNECTORS = ETRANOM_ROAD_SYSTEM_V2142.roads;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const hash01 = (x, y, salt = 2201) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + salt * 74.7) * 43758.5453123;
  return n - Math.floor(n);
};
function normalizedDistance(region, x, y) {
  return Math.hypot((x - region.center.x) / region.radii.x, (y - region.center.y) / region.radii.y);
}
function nearestRegion(x, y) {
  let best = null, distance = Infinity;
  for (const region of REGIONS) {
    const d = normalizedDistance(region, x, y);
    if (d < distance) { best = region; distance = d; }
  }
  return { region: best, distance };
}
function pointSegmentDistance(x, y, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], den = dx * dx + dy * dy || 1;
  const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / den, 0, 1);
  return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t);
}
function nearRoad(x, y, extra = 10) {
  for (const road of LOCAL_ROADS) {
    for (let i = 1; i < road.points.length; i++) {
      if (pointSegmentDistance(x, y, road.points[i - 1], road.points[i]) < road.width * 0.5 + extra) return true;
    }
  }
  for (const road of CONNECTORS) {
    for (let i = 1; i < road.centerline.length; i++) {
      if (pointSegmentDistance(x, y, road.centerline[i - 1], road.centerline[i]) < road.carriagewayWidth * 0.5 + extra) return true;
    }
  }
  return false;
}
function drawMark(ctx, regionId, x, y, n, fade) {
  const scale = 0.55 + hash01(x, y, 22012) * 0.9;
  ctx.save();
  if (regionId === 'farmland') {
    ctx.globalAlpha = fade * (0.16 + n * 0.18);
    ctx.strokeStyle = n > 0.72 ? '#b39a68' : '#30271c';
    ctx.lineWidth = 1 + scale * 0.5;
    ctx.beginPath(); ctx.moveTo(x - 4 * scale, y + 1); ctx.lineTo(x + 4 * scale, y - 2 * scale); ctx.stroke();
    if (n > 0.86) { ctx.fillStyle = '#8d774f'; ctx.fillRect(x + 3, y - 2, 2, 1); }
  } else if (regionId === 'rootwood') {
    ctx.globalAlpha = fade * (0.20 + n * 0.22);
    ctx.fillStyle = n > 0.7 ? '#9a8452' : '#263b2a';
    ctx.beginPath(); ctx.ellipse(x, y, 2.2 * scale, 1.2 * scale, n * 3, 0, Math.PI * 2); ctx.fill();
    if (n > 0.88) { ctx.strokeStyle = '#78865a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x - 2, y - 3); ctx.stroke(); }
  } else if (regionId === 'ironstone') {
    ctx.globalAlpha = fade * (0.22 + n * 0.2);
    ctx.fillStyle = n > 0.72 ? '#a49b89' : '#252a2c';
    ctx.beginPath(); ctx.moveTo(x - 3 * scale, y); ctx.lineTo(x - scale, y - 2 * scale); ctx.lineTo(x + 3 * scale, y - scale); ctx.lineTo(x + 2 * scale, y + 2 * scale); ctx.closePath(); ctx.fill();
  } else if (regionId === 'ashen_city') {
    ctx.globalAlpha = fade * (0.12 + n * 0.14);
    ctx.strokeStyle = n > 0.76 ? '#c0b49c' : '#171a1b';
    ctx.lineWidth = 0.8 + scale * 0.35;
    ctx.beginPath(); ctx.moveTo(x - 3 * scale, y - 1); ctx.lineTo(x - scale, y + 1); ctx.lineTo(x + 3 * scale, y); ctx.stroke();
  } else {
    ctx.globalAlpha = fade * (0.2 + n * 0.18);
    ctx.fillStyle = n > 0.74 ? '#998866' : '#222720';
    ctx.beginPath(); ctx.ellipse(x, y, 2.6 * scale, 1.35 * scale, n * Math.PI, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawWorldSurfaceIntegrationV2201(ctx, camX = 0, camY = 0, quality = 'balanced') {
  if (!ctx?.save || !ctx?.restore || !ctx?.beginPath) return Object.freeze({ ok: false, reason: 'invalid-context', marks: 0 });
  const left = Number(camX) - 80, right = Number(camX) + 1020;
  const top = Number(camY) - 80, bottom = Number(camY) + 900;
  const spacing = quality === 'low' ? 58 : quality === 'high' ? 34 : 44;
  let candidates = 0, marks = 0, roadClearanceSkips = 0, outsideLandSkips = 0;
  ctx.save();
  const footprint = ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint;
  if (!footprint?.points?.length) { ctx.restore(); return Object.freeze({ ok: false, reason: 'missing-safe-footprint', marks: 0 }); }
  ctx.beginPath(); footprint.points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip();
  const startX = Math.floor(left / spacing), endX = Math.ceil(right / spacing);
  const startY = Math.floor(top / spacing), endY = Math.ceil(bottom / spacing);
  for (let gy = startY; gy <= endY; gy++) for (let gx = startX; gx <= endX; gx++) {
    const n = hash01(gx, gy, 22013);
    if (n < (quality === 'low' ? 0.82 : 0.68)) continue;
    const x = gx * spacing + hash01(gx, gy, 22014) * spacing * 0.82;
    const y = gy * spacing + hash01(gx, gy, 22015) * spacing * 0.82;
    candidates++;
    if (!pointInPolygonV2140(x, y, footprint.points)) { outsideLandSkips++; continue; }
    if (nearRoad(x, y, 13)) { roadClearanceSkips++; continue; }
    const { region, distance } = nearestRegion(x, y);
    const regionId = distance > 1.08 ? 'frontier' : region?.id || 'frontier';
    // A soft biome-edge falloff avoids a hard rectangular/polygon overlay.
    const fade = regionId === 'frontier' ? 0.72 : clamp((1.24 - distance) / 0.34, 0.18, 1);
    drawMark(ctx, regionId, x, y, n, fade);
    marks++;
  }
  ctx.restore();
  return Object.freeze({ ok: true, version: 2201, marks, candidates, roadClearanceSkips, outsideLandSkips, spacing, quality, visualOnly: true });
}

export function auditWorldSurfaceIntegrationV2201() {
  const issues = [];
  const footprint = ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint;
  if (!footprint?.points || footprint.points.length < 12) issues.push('safe-world-footprint-invalid');
  if (REGIONS.length !== 4 || new Set(REGIONS.map(r => r.id)).size !== 4) issues.push('settlement-biome-registry-invalid');
  if (LOCAL_ROADS.length !== 30) issues.push(`local-road-count:${LOCAL_ROADS.length}`);
  if (CONNECTORS.length !== 3) issues.push(`connector-road-count:${CONNECTORS.length}`);
  const duplicateIds = LOCAL_ROADS.length - new Set(LOCAL_ROADS.map(r => r.id)).size;
  if (duplicateIds) issues.push(`duplicate-local-road-ids:${duplicateIds}`);
  for (const road of LOCAL_ROADS) {
    if (!road.points || road.points.length < 2 || !Number.isFinite(road.width) || road.width < 40) issues.push(`invalid-local-road:${road.id}`);
    if (road.points?.some(p => !p.every(Number.isFinite))) issues.push(`non-finite-local-road:${road.id}`);
  }
  for (const road of CONNECTORS) {
    if (!road.centerline || road.centerline.length < 2 || !(road.carriagewayWidth > 0)) issues.push(`invalid-connector:${road.id}`);
  }
  const assetContract = getSafeWorldTileAssetContractV2184();
  const frontierContract = assetContract.find(region => region.id === 'frontier');
  const expectedFrontierAssets = ['frontier_01.png', 'frontier_02.png', 'frontier_03.png', 'frontier_04.png'];
  const frontierAssetsPresent = frontierContract?.assetRoot === './assets/safe-zone/terrain-v2201/' &&
    JSON.stringify(frontierContract.files) === JSON.stringify(expectedFrontierAssets);
  if (!frontierAssetsPresent) issues.push('frontier-assets-contract-mismatch');
  const allBiomeAssetNames = assetContract.flatMap(region => region.files);
  if (allBiomeAssetNames.length !== 20 || new Set(allBiomeAssetNames).size !== 20) issues.push('biome-asset-registry-not-unique');
  const roadCount = LOCAL_ROADS.length + CONNECTORS.length;
  const routeIntersections = ETRANOM_ROAD_JUNCTIONS_V2201.length;
  return Object.freeze({
    ok: issues.length === 0, version: 2201, phase: 17,
    safeFootprintPoints: footprint?.points?.length || 0,
    settlementBiomes: REGIONS.length, localRoads: LOCAL_ROADS.length, connectorRoads: CONNECTORS.length,
    registeredFootpaths: ETRANOM_PATH_SYSTEM_V2143.edges.length,
    roadJunctions: routeIntersections, roadCount,
    frontierSurface: 'four-authored-natural-ground-tiles; replaces nearest-settlement-pavement-spillover',
    frontierAssetContract: frontierContract ? { assetRoot: frontierContract.assetRoot, files: [...frontierContract.files] } : null,
    roadStack: 'local streets V2173; inter-settlement connectors V2167; no legacy V2142/V2143 duplicate render',
    visualOnly: true, issues: Object.freeze(issues)
  });
}

if (typeof window !== 'undefined') window.ETRANOM_WORLD_SURFACE_INTEGRATION_AUDIT_V2201 = auditWorldSurfaceIntegrationV2201();
