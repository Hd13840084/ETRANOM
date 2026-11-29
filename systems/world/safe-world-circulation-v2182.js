// ETRANOM V2182 — Stage 38 / Phase 3: safe-world roads, trails, waterways and landmark bridge.
// This module completes the missing visual links between the four safe settlements and
// the ten sealed perimeter gates. It is rendering-only: no navigation, collision, saves,
// gates, combat or online state is modified here.
import { ETRANOM_WORLD_STRUCTURE_V2138 } from './world-structure-v2138.js?v=2138';
import { ETRANOM_WORLD_GEOMETRY_V2140, pointInPolygonV2140 } from './world-geometry-v2140.js?v=2140';
import { ETRANOM_ROAD_SYSTEM_V2142 } from './road-system-v2142.js?v=2142';
import { ETRANOM_PATH_SYSTEM_V2143 } from './path-system-v2143.js?v=2143';
import { ETRANOM_BRIDGE_CROSSINGS_V2162 } from './visual-physical-consistency-v2162.js?v=2162';
import { drawWorldArtKitGroundV2167 } from './world-art-kit-v2167.js?v=2167';
import { ETRANOM_SETTLEMENT_LAYOUT_V2173 } from './settlement-layout-v2173.js?v=2173';

const SAFE = ETRANOM_WORLD_GEOMETRY_V2140.safeWorldFootprint;
const VIEW = (x, y, cx, cy, pad = 160) => x >= cx - pad && x <= cx + 900 + pad && y >= cy - pad && y <= cy + 800 + pad;
const hash = (a, b, seed = 2182) => {
  const value = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
};
const line = (ctx, points) => {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
};
const polylineLength = (points) => points.slice(1).reduce((sum, point, index) => sum + Math.hypot(point[0] - points[index][0], point[1] - points[index][1]), 0);

// The north-river course is derived from two existing canonical landmarks:
// Sunbridge (explicitly described as crossing the northern river) and Willow Bank
// (explicitly described as the safe shallow bank of that same river). The intermediate
// bends are a visual survey interpolation, clearly marked render-only until a later
// physical/navigation survey registers the full crossing corridor.
export const ETRANOM_NORTHERN_RIVER_V2182 = Object.freeze({
  id: 'northern_river_sunbridge_willowbank',
  name: 'رود شمالی آفتاب',
  geometryStatus: 'landmark-derived-render-only-survey-interpolation',
  sourceLandmarks: Object.freeze(['sunbridge', 'willow_bank']),
  centerline: Object.freeze([
    [55, 440], [250, 410], [440, 355], [620, 310], [820, 274],
    [1050, 260], [1250, 272], [1450, 296], [1650, 318], [1840, 315],
    [2070, 300], [2290, 310], [2510, 350], [2730, 390], [2940, 450]
  ].map(point => Object.freeze(point))),
  waterWidth: 34,
  bankWidth: 66,
  bridge: Object.freeze({ landmarkId: 'sunbridge', x: 1050, y: 260, asset: 'stone_bridge.png', rotation: 0.08, renderOnly: true })
});

const supplementalTrailDefinitions = Object.freeze([
  Object.freeze({ id: 'sunbridge_to_windrise_trail', landmarkId: 'sunbridge', asset: 'rough_dirt_path.png', points: Object.freeze([[820, 930], [850, 740], [900, 570], [970, 410], [1050, 260]].map(point => Object.freeze(point))) }),
  Object.freeze({ id: 'wayfarer_to_quiet_circle_trail', landmarkId: 'quiet_circle', asset: 'flagstone_path.png', points: Object.freeze([[1120, 1640], [1060, 1715], [1000, 1800], [940, 1860], [900, 1900]].map(point => Object.freeze(point))) })
]);
const trailImages = Object.create(null);
if (typeof Image !== 'undefined') {
  for (const file of ['rough_dirt_path.png', 'flagstone_path.png']) {
    const image = new Image(); image.decoding = 'async';
    image.src = new URL(`../../assets/safe-zone/world-kit-v2166/${file}`, import.meta.url).href;
    trailImages[file] = image;
  }
}

const bridgeImage = (() => {
  if (typeof Image === 'undefined') return null;
  const image = new Image();
  image.decoding = 'async';
  image.src = new URL('../../assets/safe-zone/sprite-conversion-v2118/stone_bridge.png', import.meta.url).href;
  return image;
})();

function drawGateApproach(ctx, approach, camX, camY) {
  const points = [[approach.start.x, approach.start.y], [approach.control.x, approach.control.y], [approach.end.x, approach.end.y]];
  const minX = Math.min(...points.map(p => p[0])), maxX = Math.max(...points.map(p => p[0]));
  const minY = Math.min(...points.map(p => p[1])), maxY = Math.max(...points.map(p => p[1]));
  if (maxX < camX - 180 || minX > camX + 900 || maxY < camY - 180 || minY > camY + 800) return 0;

  const sampled = [];
  for (let step = 0; step <= 24; step++) {
    const t = step / 24, u = 1 - t;
    sampled.push([
      u * u * points[0][0] + 2 * u * t * points[1][0] + t * t * points[2][0],
      u * u * points[0][1] + 2 * u * t * points[1][1] + t * t * points[2][1]
    ]);
  }
  const width = Math.max(34, approach.width * 1.9);
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  line(ctx, sampled.map(([x, y]) => [x, y + 5])); ctx.strokeStyle = 'rgba(10,12,11,.28)'; ctx.lineWidth = width + 20; ctx.stroke();
  line(ctx, sampled); ctx.strokeStyle = approach.kind === 'stone' || approach.kind === 'ore' ? '#4d4c47' : '#514532'; ctx.lineWidth = width + 12; ctx.stroke();
  line(ctx, sampled); ctx.strokeStyle = approach.kind === 'wood' || approach.kind === 'roots' ? '#514b37' : '#6a573d'; ctx.lineWidth = width; ctx.stroke();
  line(ctx, sampled); ctx.strokeStyle = approach.kind === 'stone' || approach.kind === 'ore' ? 'rgba(166,157,139,.52)' : 'rgba(183,151,96,.42)'; ctx.lineWidth = width * .58; ctx.stroke();
  // Two shallow wheel ruts and intermittent worn edge stones make each gate approach
  // read as a travelled track, not a flat line. Positions are deterministic per gate.
  for (const side of [-.27, .27]) {
    const rut = [];
    for (let i = 0; i < sampled.length; i++) {
      const before = sampled[Math.max(0, i - 1)], after = sampled[Math.min(sampled.length - 1, i + 1)];
      const dx = after[0] - before[0], dy = after[1] - before[1], length = Math.hypot(dx, dy) || 1;
      const offset = width * side;
      rut.push([sampled[i][0] - dy / length * offset, sampled[i][1] + dx / length * offset]);
    }
    line(ctx, rut); ctx.strokeStyle = 'rgba(28,24,19,.29)'; ctx.lineWidth = 2.2; ctx.stroke();
  }
  let travelled = 0, marks = 0;
  for (let i = 1; i < sampled.length; i++) {
    const a = sampled[i - 1], b = sampled[i], dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    if (length < 1) continue;
    const nx = -dy / length, ny = dx / length;
    const steps = Math.max(1, Math.floor(length / 29));
    for (let j = 0; j <= steps; j++) {
      if ((marks++ % 2) !== 0) continue;
      const t = j / steps, x = a[0] + dx * t, y = a[1] + dy * t;
      const side = hash(i, j, 2184) > .5 ? 1 : -1;
      const offset = width * (.53 + hash(i, j, 2185) * .17);
      if (!VIEW(x + nx * offset, y + ny * offset, camX, camY, 120)) continue;
      ctx.fillStyle = hash(i, j, 2186) > .5 ? 'rgba(137,126,101,.8)' : 'rgba(75,71,60,.9)';
      ctx.beginPath(); ctx.ellipse(x + nx * offset * side, y + ny * offset * side, 3.8 + hash(i, j, 2187) * 2.5, 2.2, Math.atan2(dy, dx), 0, Math.PI * 2); ctx.fill();
    }
    travelled += length;
  }
  ctx.restore();
  return 1;
}

function samplePolyline(points, spacing) {
  const samples = [];
  let carry = 0;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i], dx = b[0] - a[0], dy = b[1] - a[1], length = Math.hypot(dx, dy);
    if (length < 1) continue;
    const tx = dx / length, ty = dy / length, nx = -ty, ny = tx;
    let distance = spacing - carry;
    while (distance < length) {
      const t = distance / length;
      samples.push({ x: a[0] + dx * t, y: a[1] + dy * t, nx, ny, tx, ty });
      distance += spacing;
    }
    carry = (carry + length) % spacing;
  }
  return samples;
}

function drawSupplementalLandmarkTrails(ctx, camX, camY) {
  let trails = 0, stamps = 0;
  for (const trail of supplementalTrailDefinitions) {
    const xs = trail.points.map(p => p[0]), ys = trail.points.map(p => p[1]);
    if (Math.max(...xs) < camX - 160 || Math.min(...xs) > camX + 900 || Math.max(...ys) < camY - 160 || Math.min(...ys) > camY + 800) continue;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    line(ctx, trail.points); ctx.strokeStyle = 'rgba(10,12,10,.27)'; ctx.lineWidth = 36; ctx.stroke();
    line(ctx, trail.points); ctx.strokeStyle = trail.landmarkId === 'sunbridge' ? '#5b4c35' : '#4e5046'; ctx.lineWidth = 29; ctx.stroke();
    line(ctx, trail.points); ctx.strokeStyle = trail.landmarkId === 'sunbridge' ? '#96794f' : '#817d6d'; ctx.lineWidth = 20; ctx.stroke();
    const image = trailImages[trail.asset];
    if (image?.complete && image.naturalWidth) {
      for (const sample of samplePolyline(trail.points, 118)) {
        if (!VIEW(sample.x, sample.y, camX, camY, 100)) continue;
        ctx.save(); ctx.translate(sample.x, sample.y); ctx.rotate(Math.atan2(sample.ty, sample.tx) + .61);
        ctx.drawImage(image, -82, -60, 164, 120); ctx.restore(); stamps++;
      }
    }
    ctx.restore(); trails++;
  }
  return { trails, stamps };
}

function drawNorthernRiver(ctx, camX, camY, time) {
  const river = ETRANOM_NORTHERN_RIVER_V2182;
  const bounds = { minX: Math.min(...river.centerline.map(p => p[0])), maxX: Math.max(...river.centerline.map(p => p[0])), minY: Math.min(...river.centerline.map(p => p[1])), maxY: Math.max(...river.centerline.map(p => p[1])) };
  if (bounds.maxX < camX - 180 || bounds.minX > camX + 900 || bounds.maxY < camY - 180 || bounds.minY > camY + 800) return { drawn: false, bankMarks: 0, waterGlints: 0 };

  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  line(ctx, river.centerline); ctx.strokeStyle = 'rgba(20,25,22,.44)'; ctx.lineWidth = river.bankWidth + 18; ctx.stroke();
  line(ctx, river.centerline); ctx.strokeStyle = '#514b3c'; ctx.lineWidth = river.bankWidth; ctx.stroke();
  line(ctx, river.centerline); ctx.strokeStyle = '#77715b'; ctx.lineWidth = river.bankWidth - 15; ctx.stroke();
  line(ctx, river.centerline); ctx.strokeStyle = '#263e3f'; ctx.lineWidth = river.waterWidth + 12; ctx.stroke();
  line(ctx, river.centerline); ctx.strokeStyle = '#315d60'; ctx.lineWidth = river.waterWidth; ctx.stroke();
  line(ctx, river.centerline); ctx.strokeStyle = 'rgba(114,164,157,.48)'; ctx.lineWidth = river.waterWidth * .36; ctx.stroke();

  const samples = samplePolyline(river.centerline, 43);
  let bankMarks = 0;
  for (let i = 0; i < samples.length; i++) {
    const p = samples[i];
    for (const side of [-1, 1]) {
      const offset = river.bankWidth * (.5 + hash(i, side, 2190) * .16);
      const x = p.x + p.nx * offset * side, y = p.y + p.ny * offset * side;
      if (!VIEW(x, y, camX, camY, 80)) continue;
      ctx.fillStyle = ['#777263', '#918a75', '#5e6158'][Math.floor(hash(i, side, 2191) * 3)];
      ctx.beginPath(); ctx.ellipse(x, y, 5 + hash(i, side, 2192) * 3.8, 3.3, Math.atan2(p.ty, p.tx), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(218,209,181,.32)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - 2, y - 1); ctx.lineTo(x + 2, y - 2); ctx.stroke();
      bankMarks++;
      if (i % 3 === 0) {
        const rx = x + p.nx * side * 9, ry = y + p.ny * side * 9;
        ctx.strokeStyle = 'rgba(111,133,78,.88)'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(rx, ry + 4); ctx.quadraticCurveTo(rx - 4, ry - 3, rx + Math.sin(i) * 2, ry - 11); ctx.stroke();
      }
    }
  }

  let waterGlints = 0;
  for (let i = 0; i < 9; i++) {
    const progress = (time / 5600 + i / 9) % 1;
    const total = polylineLength(river.centerline), target = progress * total;
    let left = target, a = river.centerline[0], b = river.centerline[1];
    for (let j = 1; j < river.centerline.length; j++) {
      a = river.centerline[j - 1]; b = river.centerline[j];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (left <= len) break;
      left -= len;
    }
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, f = Math.max(0, Math.min(1, left / len));
    const x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
    if (!VIEW(x, y, camX, camY, 60)) continue;
    ctx.strokeStyle = 'rgba(202,231,214,.58)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x, y, 7 + (i % 3) * 2, 1.8, Math.atan2(b[1] - a[1], b[0] - a[0]), 0, Math.PI * 2); ctx.stroke();
    waterGlints++;
  }
  ctx.restore();
  return { drawn: true, bankMarks, waterGlints };
}

export function drawSafeWorldRoadNetworkV2182(ctx, camX = 0, camY = 0) {
  if (!ctx || typeof ctx.save !== 'function') return Object.freeze({ drawn: false, version: 2182 });
  // The existing reviewed world-art kit supplies the three canonical town-to-village
  // roads, its two connected spurs, and all eight landmark footpaths. Stage 34 disabled
  // its duplicate passes; this single reactivation is safe because local streets remain
  // exclusively rendered by V2173 and the old V2142/V2143/V2118 ground passes stay off.
  const authored = drawWorldArtKitGroundV2167(ctx, camX, camY);
  const supplementalTrails = drawSupplementalLandmarkTrails(ctx, camX, camY);
  let gateApproaches = 0;
  for (const approach of ETRANOM_ROAD_SYSTEM_V2142.gateApproaches) gateApproaches += drawGateApproach(ctx, approach, camX, camY);
  return Object.freeze({ drawn: true, version: 2182, localStreetRenderer: 'v2173-only', connectorRoads: ETRANOM_ROAD_SYSTEM_V2142.roads.length, authored, supplementalTrails, gateApproaches, duplicateLegacyPasses: 0 });
}

export function drawSafeWorldNorthernRiverV2182(ctx, camX = 0, camY = 0, time = 0) {
  if (!ctx || typeof ctx.save !== 'function') return Object.freeze({ drawn: false, version: 2182 });
  return Object.freeze({ version: 2182, ...drawNorthernRiver(ctx, camX, camY, Number(time) || 0) });
}

export function drawSafeWorldLandmarkBridgeV2182(ctx, camX = 0, camY = 0) {
  const bridge = ETRANOM_NORTHERN_RIVER_V2182.bridge;
  if (!ctx || !VIEW(bridge.x, bridge.y, camX, camY, 180)) return Object.freeze({ drawn: false, version: 2182, reason: 'outside-view' });
  if (!bridgeImage || !bridgeImage.complete || !bridgeImage.naturalWidth) return Object.freeze({ drawn: false, version: 2182, reason: 'asset-loading' });
  ctx.save(); ctx.translate(bridge.x, bridge.y); ctx.rotate(bridge.rotation);
  ctx.drawImage(bridgeImage, -88, -70, 176, 140);
  ctx.restore();
  return Object.freeze({ drawn: true, version: 2182, bridgeId: 'sunbridge', asset: bridge.asset, renderOnly: true, physicalBridgeRegistryUnchanged: ETRANOM_BRIDGE_CROSSINGS_V2162.length === 2 });
}

export function auditSafeWorldCirculationV2182() {
  const errors = [], warnings = [];
  const routeIds = new Set(ETRANOM_ROAD_SYSTEM_V2142.roads.map(route => route.id));
  const expectedRoutes = ['capital_to_farmland', 'capital_to_rootwood', 'capital_to_ironstone'];
  for (const id of expectedRoutes) if (!routeIds.has(id)) errors.push(`missing_connector:${id}`);
  const gates = ETRANOM_WORLD_STRUCTURE_V2138.regions.safeWorld.perimeterGates;
  if (ETRANOM_ROAD_SYSTEM_V2142.gateApproaches.length !== 10) errors.push(`gate_approach_count:${ETRANOM_ROAD_SYSTEM_V2142.gateApproaches.length}`);
  const gateIds = new Set(ETRANOM_ROAD_SYSTEM_V2142.gateApproaches.map(row => row.gateId));
  for (const gate of gates) {
    if (!gateIds.has(gate.id)) errors.push(`gate_without_approach:${gate.id}`);
    const approach = ETRANOM_ROAD_SYSTEM_V2142.gateApproaches.find(row => row.gateId === gate.id);
    if (approach && (approach.start.x !== gate.x || approach.start.y !== gate.y)) errors.push(`gate_anchor_mismatch:${gate.id}`);
    if (approach && !pointInPolygonV2140(approach.end.x, approach.end.y, SAFE.points)) errors.push(`approach_outside_safe_ground:${gate.id}`);
  }
  const landmarkPaths = ETRANOM_PATH_SYSTEM_V2143.edges.filter(edge => edge.kind === 'landmark-footpath');
  const coveredLandmarks = new Set(landmarkPaths.map(edge => edge.landmarkId));
  for (const edge of ETRANOM_PATH_SYSTEM_V2143.edges.filter(row => row.kind === 'road-branch')) {
    if (edge.to === 'landmark_willow_bank') coveredLandmarks.add('willow_bank');
  }
  for (const trail of supplementalTrailDefinitions) coveredLandmarks.add(trail.landmarkId);
  const missingLandmarks = ETRANOM_WORLD_STRUCTURE_V2138.regions.safeWorld.landmarks.filter(landmark => !coveredLandmarks.has(landmark.id));
  if (missingLandmarks.length) errors.push(`landmark_path_coverage_missing:${missingLandmarks.map(row => row.id).join(',')}`);
  for (const edge of landmarkPaths) if (edge.points.some(([x, y]) => !pointInPolygonV2140(x, y, SAFE.points))) warnings.push(`landmark_path_leaves_safe_footprint:${edge.id}`);
  for (const trail of supplementalTrailDefinitions) if (trail.points.some(([x, y]) => !pointInPolygonV2140(x, y, SAFE.points))) errors.push(`supplemental_trail_outside_safe_footprint:${trail.id}`);
  const river = ETRANOM_NORTHERN_RIVER_V2182;
  for (const landmarkId of river.sourceLandmarks) {
    const landmark = ETRANOM_WORLD_STRUCTURE_V2138.regions.safeWorld.landmarks.find(row => row.id === landmarkId);
    if (!landmark || !river.centerline.some(([x, y]) => Math.hypot(x - landmark.x, y - landmark.y) <= 1)) errors.push(`river_landmark_not_anchored:${landmarkId}`);
  }
  if (!pointInPolygonV2140(river.bridge.x, river.bridge.y, SAFE.points)) errors.push('sunbridge_outside_safe_ground');
  if (ETRANOM_BRIDGE_CROSSINGS_V2162.length !== 2 || ETRANOM_BRIDGE_CROSSINGS_V2162.some(row => row.status !== 'registered-to-waterway')) errors.push('existing_physical_bridge_registry_changed_or_invalid');
  warnings.push('northern_river_and_sunbridge_are_render_only_until_physical_waterway_and_navigation_survey');
  warnings.push('two_supplemental_landmark_trails_are_visual_only; existing navigation graph is unchanged');
  return Object.freeze({
    ok: errors.length === 0, version: 2182, stage: 38,
    settlementsCovered: 4, connectorRoads: expectedRoutes.length, gateApproaches: gateIds.size,
    landmarkFootpaths: landmarkPaths.length + supplementalTrailDefinitions.length, landmarkCoverage: coveredLandmarks.size, localStreetCount: ETRANOM_SETTLEMENT_LAYOUT_V2173.roads.length,
    existingWaterways: ETRANOM_WORLD_GEOMETRY_V2140.waterways.length, northernRiver: river.id,
    registeredPhysicalBridges: ETRANOM_BRIDGE_CROSSINGS_V2162.length, visualLandmarkBridge: 'sunbridge',
    collisionOrNavigationChanged: false, dangerRegionsDesigned: 0,
    errors: Object.freeze(errors), warnings: Object.freeze(warnings)
  });
}

if (typeof window !== 'undefined') {
  window.ETRANOM_NORTHERN_RIVER_V2182 = ETRANOM_NORTHERN_RIVER_V2182;
  window.ETRANOM_SAFE_WORLD_CIRCULATION_AUDIT_V2182 = auditSafeWorldCirculationV2182();
}
