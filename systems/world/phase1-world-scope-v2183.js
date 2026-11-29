// ETRANOM V2183 — Phase 1 restart: authoritative world-scope and source baseline.
// Read-only audit. The six authored frontier polygons are the six subzones of
// Danger Region 1; the global design contract is ten regions with six subzones each.
const REQUIRED_SETTLEMENTS = Object.freeze(['city', 'grain', 'rootwood', 'ironhollow']);
const REGION_COUNT = 10;
const SUBZONES_PER_REGION = 6;
const finite = v => Number.isFinite(Number(v));
const idAudit = (rows, label, errors) => {
  const seen = new Set();
  for (const row of rows || []) {
    if (!row?.id) errors.push(`${label}:missing-id`);
    else if (seen.has(String(row.id))) errors.push(`${label}:duplicate-id:${row.id}`);
    else seen.add(String(row.id));
  }
  return seen.size;
};

export function auditPhase1WorldScopeV2183({
  worldStructure, buildings = [], npcs = [], roads = [], trees = [], understory = [],
  yardProps = [], authoredProps = [], environmentalProps = [], vehicles = [],
  interiors = null, terrainCatalog = null, regionOneContent = []
} = {}) {
  const errors = [], warnings = [];
  const safe = worldStructure?.regions?.safeWorld;
  const settlements = safe?.settlements || [];
  const gates = safe?.perimeterGates || [];
  const landmarks = safe?.landmarks || [];
  const frontiers = worldStructure?.regions?.dangerFrontiers || [];
  const routes = worldStructure?.routeLinks || [];
  idAudit(settlements, 'settlement', errors);
  idAudit(gates, 'gate', errors);
  idAudit(landmarks, 'landmark', errors);
  idAudit(frontiers, 'region-one-subzone', errors);
  idAudit(routes, 'route', errors);
  idAudit(buildings, 'building', errors);
  idAudit(npcs, 'npc', errors);

  const settlementIds = new Set(settlements.map(x => x.id));
  for (const id of REQUIRED_SETTLEMENTS) if (!settlementIds.has(id)) errors.push(`required-settlement-missing:${id}`);
  for (const s of settlements) {
    if (![s.cx, s.cy, s.rx, s.ry].every(finite) || Number(s.rx) <= 0 || Number(s.ry) <= 0)
      errors.push(`invalid-settlement-footprint:${s.id}`);
  }
  const coverage = Object.fromEntries(REQUIRED_SETTLEMENTS.map(id => [id, {
    buildings: buildings.filter(x => x.zone === id).length,
    npcs: npcs.filter(x => x.zone === id).length,
    localRoads: roads.filter(x => x.zone === id).length
  }]));
  for (const id of REQUIRED_SETTLEMENTS) {
    if (!coverage[id].buildings) warnings.push(`no-buildings:${id}`);
    if (!coverage[id].npcs) warnings.push(`no-npcs:${id}`);
    if (!coverage[id].localRoads) warnings.push(`no-local-roads:${id}`);
  }
  const routePairs = new Set(routes.map(r => `${r.from}->${r.to}`));
  for (const id of ['grain', 'rootwood', 'ironhollow'])
    if (!routePairs.has(`city->${id}`) && !routePairs.has(`${id}->city`)) errors.push(`missing-city-link:${id}`);
  for (const r of routes) {
    if (!settlementIds.has(r.from) || !settlementIds.has(r.to)) errors.push(`route-unknown-endpoint:${r.id}`);
    if (!Array.isArray(r.points) || r.points.length < 2 || r.points.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(finite))) errors.push(`route-invalid-geometry:${r.id}`);
    if (!finite(r.width) || Number(r.width) <= 0) errors.push(`route-invalid-width:${r.id}`);
  }
  for (const g of gates) if (![g.x, g.y].every(finite)) errors.push(`gate-invalid-position:${g.id}`);
  for (const f of frontiers) {
    if (!Array.isArray(f.points) || f.points.length < 3 || f.points.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(finite))) errors.push(`subzone-invalid-polygon:${f.id}`);
    if (!Array.isArray(f.entryPoint) || f.entryPoint.length !== 2 || !f.entryPoint.every(finite)) errors.push(`subzone-invalid-entry:${f.id}`);
  }
  if (frontiers.length !== SUBZONES_PER_REGION) errors.push(`region-one-subzone-count:${frontiers.length}-expected-${SUBZONES_PER_REGION}`);
  const regionOneIds = new Set(frontiers.map(x => x.id));
  const contentIds = new Set((regionOneContent || []).map(x => x.id));
  for (const id of regionOneIds) if (contentIds.size && !contentIds.has(id)) errors.push(`frontier-without-region-one-content:${id}`);
  for (const id of contentIds) if (!regionOneIds.has(id)) warnings.push(`region-one-content-without-frontier:${id}`);
  if (regionOneContent.length && regionOneContent.length !== SUBZONES_PER_REGION)
    warnings.push(`region-one-content-count:${regionOneContent.length}-expected-${SUBZONES_PER_REGION}`);

  const count = x => Array.isArray(x) ? x.length : null;
  return Object.freeze({
    ok: errors.length === 0,
    version: 2183,
    phase: 1,
    phaseName: 'restart-authoritative-world-scope-baseline',
    scope: Object.freeze({
      safeSettlements: REQUIRED_SETTLEMENTS,
      includesAllInterSettlementLandAndRoutes: true,
      includesAllTenSafePerimeterApproaches: true,
      dangerousRegions: REGION_COUNT,
      subzonesPerDangerRegion: SUBZONES_PER_REGION,
      totalDangerSubzones: REGION_COUNT * SUBZONES_PER_REGION,
      currentlyAuthoredFrontiersAre: 'six-subzones-of-danger-region-one-only',
      otherNineDangerRegionsDetailedNow: false
    }),
    counts: Object.freeze({
      settlements: settlements.length, buildings: buildings.length, npcs: npcs.length,
      localRoads: roads.length, routeLinks: routes.length, perimeterGates: gates.length,
      landmarks: landmarks.length, regionOneSubzones: frontiers.length,
      targetDangerRegions: REGION_COUNT, subzonesPerRegion: SUBZONES_PER_REGION,
      totalDangerSubzonesTarget: REGION_COUNT * SUBZONES_PER_REGION,
      regionOneContentEntries: regionOneContent.length,
      trees: count(trees), understory: count(understory), yardProps: count(yardProps),
      authoredProps: count(authoredProps), environmentalProps: count(environmentalProps),
      vehicles: count(vehicles), interiors: count(interiors), terrainCatalogEntries: count(terrainCatalog)
    }),
    settlementCoverage: Object.freeze(coverage),
    errors: Object.freeze(errors), warnings: Object.freeze(warnings)
  });
}
if (typeof window !== 'undefined') window.auditPhase1WorldScopeV2183 = auditPhase1WorldScopeV2183;
