// ETRANOM V2213 — Live, much larger interiors.
// Source grid (interior-renderer-v2036.js): INTERIOR_GRID_V2036 = 11 x 9, start (5,7).
// Eron 2026-12-09: interiors must be ALIVE, not an image, and MUCH BIGGER.
// This module replaces the 11x9 grid with the enlarged grids from
// ETRANOM-ASH-CITY-LIVE-INTERIORS.md. Start is the south entrance (centre, rows-2).
// It is a data + movement module: the renderer still draws rooms; the grid is what
// walking, collision and NPC placement use. A room is only "live" when its grid is used.
export const LIVE_INTERIOR_OLD_GRID_V2213 = Object.freeze({ cols: 11, rows: 9, start: Object.freeze({ x: 5, y: 7 }) });
const GRIDS = {
  smith: [20, 14], inn: [24, 18], alchemy: [18, 14], guild: [22, 16], clinic: [18, 14],
  enchanter_shop: [16, 12], fire_temple: [18, 14], online_player_market: [20, 14], pvp_hall: [20, 14],
  guardhouse: [16, 12], stable: [18, 12],
  granary: [16, 12], grain_bakery: [16, 12], grain_mill: [18, 12], grain_farmstead: [16, 12],
  grain_herbgarden: [14, 10], grain_livestock: [16, 12],
  rootwood_sawmill: [18, 12], rootwood_hunters: [18, 12], rootwood_herbalist: [14, 10],
  rootwood_carpenter: [16, 12], rootwood_apiary: [14, 10],
  iron_mine: [18, 12], iron_smelter: [18, 12], iron_cartwright: [16, 12], iron_hall: [20, 14], iron_stonecutter: [16, 12],
};
export const LIVE_INTERIOR_GRIDS_V2213 = Object.freeze(Object.fromEntries(Object.entries(GRIDS).map(([id, [cols, rows]]) => [id, Object.freeze({ buildingId: id, cols, rows, start: Object.freeze({ x: Math.floor(cols / 2), y: rows - 2 }) })])));
export function getLiveInteriorGridV2213(buildingId) { return LIVE_INTERIOR_GRIDS_V2213[buildingId] || null; }
export function isInsideLiveInteriorV2213(buildingId, x, y) {
  const g = getLiveInteriorGridV2213(buildingId);
  return !!g && x >= 0 && x < g.cols && y >= 0 && y < g.rows;
}
export function moveInLiveInteriorV2213(buildingId, pos, dx, dy) {
  const next = { x: pos.x + dx, y: pos.y + dy };
  if (!isInsideLiveInteriorV2213(buildingId, next.x, next.y)) return Object.freeze({ ok: false, error: 'blocked_by_wall', pos: Object.freeze(pos) });
  return Object.freeze({ ok: true, pos: Object.freeze(next) });
}
export function auditLiveInteriorsV2213() {
  const ids = Object.keys(LIVE_INTERIOR_GRIDS_V2213);
  const tooSmall = ids.filter((id) => { const g = LIVE_INTERIOR_GRIDS_V2213[id]; return g.cols <= 11 || g.rows <= 9; });
  const badStart = ids.filter((id) => { const g = LIVE_INTERIOR_GRIDS_V2213[id]; return !isInsideLiveInteriorV2213(id, g.start.x, g.start.y); });
  const ok = ids.length === 27 && tooSmall.length === 0 && badStart.length === 0;
  return Object.freeze({ ok, buildings: ids.length, oldGrid: LIVE_INTERIOR_OLD_GRID_V2213, tooSmall: Object.freeze(tooSmall), badStart: Object.freeze(badStart) });
}
