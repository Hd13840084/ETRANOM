// ETRANOM V2256 — area-aware live backdrop for the isometric world renderer.
// World/movement stays isometric; battle stays the text card frame (V2226).
// Pure data + selection logic, shared by game.js draw loop and Node audit.
export const LIVE_BACKDROPS_V2256 = Object.freeze({
  city: './assets/redesign/live/live-ash-city.webp',
  grain: './assets/redesign/settlements/grainfield-overview.webp',
  rootwood: './assets/redesign/settlements/rootwood-overview.webp',
  ironhollow: './assets/redesign/settlements/ironhollow-overview.webp',
  danger: './assets/redesign/world-map/region-one-burnt-forest-overview.webp',
  frontier: './assets/redesign/world-map/frontier-between-safe-and-danger.webp',
});
export function backdropKeyV2256({ inDanger = false, settlementId = null } = {}) {
  if (inDanger) return 'danger';
  return Object.prototype.hasOwnProperty.call(LIVE_BACKDROPS_V2256, settlementId) ? settlementId : 'city';
}
export function parallaxOffsetV2256(cameraX, cameraY) {
  const wrap = (v, m) => ((v % m) + m) % m;
  return { x: -(wrap(cameraX, 360) / 3) - 60, y: -(wrap(cameraY, 300) / 3) - 40, w: 840, h: 730 };
}
export function auditLiveBackdropV2256(exists) {
  const missing = Object.entries(LIVE_BACKDROPS_V2256).filter(([, p]) => !exists(p.replace('./', '')));
  const keys = ['city', 'grain', 'rootwood', 'ironhollow', 'danger'];
  const selectionOk = keys.every(k => backdropKeyV2256({ settlementId: k }) === k)
    && backdropKeyV2256({ inDanger: true, settlementId: 'city' }) === 'danger'
    && backdropKeyV2256({}) === 'city' && backdropKeyV2256({ settlementId: 'nope' }) === 'city';
  const o = parallaxOffsetV2256(-500, -700);
  const parallaxOk = o.x <= -60 && o.x > -180 && o.y <= -40 && o.y > -140 && o.w === 840 && o.h === 730;
  return { ok: missing.length === 0 && selectionOk && parallaxOk, areas: Object.keys(LIVE_BACKDROPS_V2256).length, missing: missing.map(([k]) => k), selectionOk, parallaxOk };
}
if (typeof window !== 'undefined') window.ETRANOM_LIVE_BACKDROP_V2256 = { LIVE_BACKDROPS_V2256, backdropKeyV2256, parallaxOffsetV2256, auditLiveBackdropV2256 };
