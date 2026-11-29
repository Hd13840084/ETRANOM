// ETRANOM V2202 — Stage 58 / Phase 18: final safe-world acceptance gate.
// This is a read-only conformance pass. It never mutates world geometry or gameplay.
const REQUIRED_RENDER_STACK = Object.freeze([
  'safe-world-tilemap-v2184',
  'terrain-topography-v2146',
  'terrain-depth-background',
  'safe-zone-nature-v2040',
  'world-surface-integration-v2201',
  'environmental-ground-detail-v2163',
  'safe-world-northern-river-v2182',
  'world-cast-shadows-v2154',
  'safe-world-depth-shadows-v2194',
  'settlement-layout-v2173',
  'safe-world-road-network-v2182',
  'seasonal-ground-cover-v2159',
  'environmental-anchor-detail-v2163',
  'snow-ice-v2164'
]);

export function auditSafeWorldFinalAcceptanceV2202({ phaseAudit, surfaceAudit, renderStack = REQUIRED_RENDER_STACK, registries = {} } = {}) {
  const issues = [];
  if (!phaseAudit || phaseAudit.ok !== true || phaseAudit.total !== 16 || phaseAudit.passed !== 16) {
    issues.push('phases-01-16-not-fully-conformant');
  }
  if (!surfaceAudit || surfaceAudit.ok !== true || surfaceAudit.phase !== 17) {
    issues.push('phase-17-terrain-road-integration-not-conformant');
  }
  const stack = Array.isArray(renderStack) ? renderStack : [];
  for (const pass of REQUIRED_RENDER_STACK) {
    if (!stack.includes(pass)) issues.push(`render-pass-missing:${pass}`);
  }
  const duplicates = stack.filter((pass, index) => stack.indexOf(pass) !== index);
  if (duplicates.length) issues.push(`duplicate-render-passes:${[...new Set(duplicates)].join(',')}`);
  const legacyForbidden = ['road-system-v2142-vector-render', 'path-system-v2143-render', 'legacy-road-sprite-v2118'];
  for (const pass of legacyForbidden) if (stack.includes(pass)) issues.push(`legacy-overdraw-pass-enabled:${pass}`);
  if (registries.buildingCount !== undefined && registries.buildingCount !== 27) issues.push(`building-registry-count:${registries.buildingCount}`);
  if (registries.npcCount !== undefined && registries.npcCount < 20) issues.push(`npc-registry-count:${registries.npcCount}`);
  if (registries.treeCount !== undefined && registries.treeCount !== 27) issues.push(`tree-registry-count:${registries.treeCount}`);
  if (registries.localRoadCount !== undefined && registries.localRoadCount !== 30) issues.push(`local-road-count:${registries.localRoadCount}`);
  if (registries.connectorRoadCount !== undefined && registries.connectorRoadCount !== 3) issues.push(`connector-road-count:${registries.connectorRoadCount}`);
  return Object.freeze({
    ok: issues.length === 0,
    version: 2202,
    stage: 58,
    phase: 18,
    scope: 'final-safe-world-acceptance-phases-01-through-17',
    phases01to16: Object.freeze({ total: phaseAudit?.total || 0, passed: phaseAudit?.passed || 0, failed: phaseAudit?.failed || 0 }),
    phase17: Object.freeze({ ok: surfaceAudit?.ok === true, roadJunctions: surfaceAudit?.roadJunctions || 0, frontierSurface: surfaceAudit?.frontierSurface || null }),
    renderPassCount: stack.length,
    buildingCount: registries.buildingCount ?? null,
    npcCount: registries.npcCount ?? null,
    treeCount: registries.treeCount ?? null,
    localRoadCount: registries.localRoadCount ?? null,
    connectorRoadCount: registries.connectorRoadCount ?? null,
    visualAndGameplayGeometryMutated: false,
    issues: Object.freeze(issues)
  });
}

export function getRequiredSafeWorldRenderStackV2202() {
  return Object.freeze([...REQUIRED_RENDER_STACK]);
}
