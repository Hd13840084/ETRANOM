// ETRANOM V2227 — Two modes: world (environment+movement, as originally agreed)
// and battle (card frame, only when the player enters battle). Eron 2026-12-21.
export const GAME_MODES_V2227 = Object.freeze(['world', 'battle']);
export function enterBattleV2227(state, encounter) {
  if (!state || state.mode !== 'world') return Object.freeze({ ok: false, error: 'must_be_in_world' });
  if (!encounter || !encounter.enemies?.length) return Object.freeze({ ok: false, error: 'no_enemies' });
  return Object.freeze({ ok: true, mode: 'battle', frame: 'card', returnTo: state.area, enemies: encounter.enemies.length });
}
export function exitBattleV2227(state, victory) {
  if (!state || state.mode !== 'battle') return Object.freeze({ ok: false, error: 'not_in_battle' });
  return Object.freeze({ ok: true, mode: 'world', area: state.returnTo, victory: !!victory, rewardChest: !!victory });
}
export function auditWorldAndBattleV2227() {
  const enter = enterBattleV2227({ mode: 'world', area: 'region_one_zone_1' }, { enemies: [{ name: 'گرگ وحشی', hp: 210 }] });
  const exit = exitBattleV2227({ mode: 'battle', returnTo: 'region_one_zone_1' }, true);
  const blocked = enterBattleV2227({ mode: 'battle' }, { enemies: [{}] });
  return Object.freeze({ ok: enter.ok && exit.ok && exit.rewardChest && !blocked.ok, modes: GAME_MODES_V2227, enter, exit });
}
