// ETRANOM V2180 — Phase 1: complete safe-world scope and baseline inventory.
// Audit-only by design: records the city, three hamlets, their links, perimeter
// approaches and dangerous-frontier interfaces without changing gameplay data.
const REQUIRED_SETTLEMENTS = Object.freeze(['city', 'grain', 'rootwood', 'ironhollow']);
const REQUIRED_DANGER_REGION_COUNT = 10;
const SUBZONES_PER_DANGER_REGION = 6;
const finite = value => Number.isFinite(Number(value));
const uniqueIds = (rows, kind, errors) => {
  const seen = new Set();
  for (const row of rows || []) {
    if (!row?.id) errors.push(`${kind}:missing-id`);
    else if (seen.has(row.id)) errors.push(`${kind}:duplicate-id:${row.id}`);
    else seen.add(row.id);
  }
};

export function auditPhase1WorldScopeV2180({
  worldStructure,
  buildings = [], npcs = [], roads = [], trees = [], understory = [],
  yardProps = [], authoredProps = [], environmentalProps = [], vehicles = [],
  interiors = null, terrainCatalog = null
} = {}) {
  const errors = [], warnings = [];
  const safe = worldStructure?.regions?.safeWorld;
  const settlements = safe?.settlements || [];
  const gates = safe?.perimeterGates || [];
  const landmarks = safe?.landmarks || [];
  const frontiers = worldStructure?.regions?.dangerFrontiers || [];
  const routes = worldStructure?.routeLinks || [];
  uniqueIds(settlements, 'settlement', errors);
  uniqueIds(gates, 'perimeter-gate', errors);
  uniqueIds(landmarks, 'landmark', errors);
  uniqueIds(frontiers, 'danger-frontier', errors);
  uniqueIds(routes, 'route', errors);
  uniqueIds(buildings, 'building', errors);
  uniqueIds(npcs, 'npc', errors);

  const settlementIds = new Set(settlements.map(s => s.id));
  for (const id of REQUIRED_SETTLEMENTS) if (!settlementIds.has(id)) errors.push(`required-settlement-missing:${id}`);
  for (const s of settlements) {
    if (![s.cx, s.cy, s.rx, s.ry].every(finite) || Number(s.rx) <= 0 || Number(s.ry) <= 0)
      errors.push(`settlement-invalid-footprint:${s.id}`);
  }
  const countsByZone = Object.fromEntries(REQUIRED_SETTLEMENTS.map(id => [id, {
    buildings: buildings.filter(x => x.zone === id).length,
    npcs: npcs.filter(x => x.zone === id).length,
    roads: roads.filter(x => x.zone === id).length
  }]));
  for (const id of REQUIRED_SETTLEMENTS) {
    if (!countsByZone[id].buildings) warnings.push(`settlement-no-buildings:${id}`);
    if (!countsByZone[id].npcs) warnings.push(`settlement-no-npcs:${id}`);
    if (!countsByZone[id].roads) warnings.push(`settlement-no-local-roads:${id}`);
  }

  const routePairs = new Set(routes.map(r => `${r.from}->${r.to}`));
  for (const id of ['grain', 'rootwood', 'ironhollow']) {
    if (!routePairs.has(`city->${id}`) && !routePairs.has(`${id}->city`))
      errors.push(`missing-city-village-route:${id}`);
  }
  for (const r of routes) {
    if (!settlementIds.has(r.from) || !settlementIds.has(r.to)) errors.push(`route-unknown-endpoint:${r.id}`);
    if (!Array.isArray(r.points) || r.points.length < 2 || r.points.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(finite)))
      errors.push(`route-invalid-geometry:${r.id}`);
    if (!finite(r.width) || Number(r.width) <= 0) errors.push(`route-invalid-width:${r.id}`);
  }
  for (const gate of gates) if (![gate.x, gate.y].every(finite)) errors.push(`gate-invalid-position:${gate.id}`);
  for (const f of frontiers) {
    if (!Array.isArray(f.points) || f.points.length < 3 || f.points.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(finite)))
      errors.push(`frontier-invalid-polygon:${f.id}`);
    if (!Array.isArray(f.entryPoint) || f.entryPoint.length !== 2 || !f.entryPoint.every(finite))
      errors.push(`frontier-invalid-entry:${f.id}`);
  }
  if (frontiers.length !== SUBZONES_PER_DANGER_REGION)
    warnings.push(`region-one-subzone-count:${frontiers.length}-of-${SUBZONES_PER_DANGER_REGION}-expected`);

  const assetCount = rows => (rows || []).length;
  const report = {
    ok: errors.length === 0,
    version: 2180,
    phase: 1,
    phaseName: 'world-scope-baseline-and-inventory',
    scope: Object.freeze({
      safeSettlements: Object.freeze(['city', 'grain', 'rootwood', 'ironhollow']),
      includesInterSettlementCorridors: true,
      includesSafePerimeterAndDangerFrontierInterfaces: true,
      dangerousRegionTargetCount: REQUIRED_DANGER_REGION_COUNT,
      subzonesPerDangerRegion: SUBZONES_PER_DANGER_REGION,
      totalDangerSubzoneTarget: REQUIRED_DANGER_REGION_COUNT * SUBZONES_PER_DANGER_REGION,
      currentFrontiersRepresent: 'six-subzones-of-danger-region-one-only',
      detailedDangerRegionDesignNow: false
    }),
    counts: Object.freeze({
      settlements: settlements.length, buildings: buildings.length, npcs: npcs.length,
      roads: roads.length, routeLinks: routes.length, perimeterGates: gates.length,
      landmarks: landmarks.length, currentDangerFrontiers: frontiers.length,
      regionOneSubzones: frontiers.length, subzonesPerDangerRegion: SUBZONES_PER_DANGER_REGION,
      targetDangerRegions: REQUIRED_DANGER_REGION_COUNT, totalDangerSubzonesTarget: REQUIRED_DANGER_REGION_COUNT * SUBZONES_PER_DANGER_REGION, trees: assetCount(trees),
      understory: assetCount(understory), yardProps: assetCount(yardProps),
      authoredProps: assetCount(authoredProps), environmentalProps: assetCount(environmentalProps),
      vehicles: assetCount(vehicles), interiors: interiors?.length ?? null,
      terrainCatalogEntries: terrainCatalog?.length ?? null
    }),
    settlementCoverage: Object.freeze(countsByZone),
    errors: Object.freeze(errors), warnings: Object.freeze(warnings)
  };
  return Object.freeze(report);
}

if (typeof window !== 'undefined') window.auditPhase1WorldScopeV2180 = auditPhase1WorldScopeV2180;
