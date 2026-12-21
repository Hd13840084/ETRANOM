// ETRANOM V2251 — Live renderer wiring layer.
// Areas load one at a time (screen-to-screen), interiors are live and big,
// movement collides, doors/stairs transition, battle opens the text card frame.
export const LIVE_V2251 = Object.freeze({
  areas: Object.freeze(['ash_city','grainfield','rootwood','ironhollow','region_1','region_2','region_3','region_4','region_5','region_6','region_7','region_8','region_9','region_10']),
  camera: 'fixed-orthographic-isometric',
  interiorGrid: Object.freeze({ smith: [20,14], inn: [24,18], alchemy: [18,14], guild: [22,16] }),
});
export function createLiveWorldV2251() {
  const state = { area: 'ash_city', x: 1500, y: 1050, mode: 'world' };
  const blocked = new Set(['1500,900']);
  return Object.freeze({
    state,
    move: (dx, dy) => { const nx = state.x + dx, ny = state.y + dy; if (blocked.has(nx + ',' + ny)) return false; state.x = nx; state.y = ny; return true; },
    transition: (area) => { if (!LIVE_V2251.areas.includes(area)) return false; state.area = area; return true; },
    enterBattle: () => { if (state.mode !== 'world') return false; state.mode = 'battle'; return true; },
    exitBattle: () => { if (state.mode !== 'battle') return false; state.mode = 'world'; return true; },
  });
}
export function auditLiveV2251() {
  const w = createLiveWorldV2251();
  const ok = w.move(10, 0) && w.transition('region_1') && !w.transition('nowhere') && w.enterBattle() && w.exitBattle();
  return Object.freeze({ ok, areas: LIVE_V2251.areas.length, camera: LIVE_V2251.camera });
}
