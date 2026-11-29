// ETRANOM V2200 — consolidated runtime audit for safe-world phases 1–16.
// This reports the actual subsystem audits; it does not substitute for device QA.
const PHASES = Object.freeze([
  [1, 'پهنه و ساختار جهان امن', 'phase1WorldScope'],
  [2, 'زمین پیوسته و Tilemap', 'safeWorldTilemap'],
  [3, 'معماری ساختمان‌ها', 'buildingArchitecture'],
  [4, 'جزئیات معماری و محوطه', 'buildingDetailDressing'],
  [5, 'میدان مرکزی و فواره', 'centralFountainPlaza'],
  [6, 'ورودی شهر و گذرگاه دروازه', 'cityEntrance'],
  [7, 'درختان و پوشش گیاهی', 'vegetation'],
  [8, 'جانمایی NPCها', 'npcPlacement'],
  [9, 'حرکت و نمایش شخصیت', 'characterPresentation'],
  [10, 'لایه‌بندی و قرارداد رندر', 'worldRenderContract'],
  [11, 'نور و سایه', 'depthLighting'],
  [12, 'فضاهای داخلی و سکونت NPCها', 'npcResidency'],
  [13, 'یکپارچگی هنری', 'artDirection'],
  [14, 'دوربین و حرکت محیط', 'cameraMotion'],
  [15, 'یکپارچگی حضور آنلاین', 'onlineWorldIntegrity'],
  [16, 'بهینه‌سازی اجرای موبایل', 'mobileRuntime']
].map(([phase, name, key]) => Object.freeze({ phase, name, key })));

export function auditSafeWorldPhasesV2200(audits = {}) {
  const phases = PHASES.map(({ phase, name, key }) => {
    const audit = audits[key];
    const ok = !!audit && audit.ok === true;
    const issues = !audit ? ['audit_missing'] : (Array.isArray(audit.issues) ? audit.issues : (Array.isArray(audit.errors) ? audit.errors : []));
    return Object.freeze({ phase, name, key, ok, issues: Object.freeze([...issues]) });
  });
  const failed = phases.filter(item => !item.ok);
  return Object.freeze({
    version: 2200,
    scope: 'safe-world-phases-1-through-16',
    ok: failed.length === 0,
    total: phases.length,
    passed: phases.length - failed.length,
    failed: failed.length,
    phases: Object.freeze(phases),
    failedPhases: Object.freeze(failed.map(({ phase, name, key, issues }) => Object.freeze({ phase, name, key, issues })))
  });
}

export function getSafeWorldPhaseAuditV2200(audit, phase) {
  return audit?.phases?.find(item => item.phase === Number(phase)) || null;
}
