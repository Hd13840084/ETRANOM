// ETRANOM V2213 — Region 1 (Burnt Forest) flow state machine.
// Zones, dungeons and tower are from source V2203 (world-level-map-v1980.json).
// Flow ordered by Eron 2026-12-09:
//  explore -> [Battle button] -> card battle screen
//  boss / mini-boss: walk to it -> [Attack button] -> [Attack boss/mini-boss] -> card battle
//  dungeon / tower: go beside the entrance -> [Attack / Enter] -> card battle (dungeon: 6 waves; tower: 1 floor per battle)
export const REGION_ONE_ZONES_V2213 = Object.freeze([
  Object.freeze({ zone: 1, id: 'burnt_forest', nameFa: 'جنگل سوخته', levelMin: 1, levelMax: 2 }),
  Object.freeze({ zone: 2, id: 'thorn_grove', nameFa: 'بیشه خارزار', levelMin: 3, levelMax: 4 }),
  Object.freeze({ zone: 3, id: 'ash_hills', nameFa: 'تپه‌های خاکستر', levelMin: 5, levelMax: 6 }),
  Object.freeze({ zone: 4, id: 'vardash_river', nameFa: 'رود ورداش', levelMin: 7, levelMax: 8 }),
  Object.freeze({ zone: 5, id: 'southern_plains', nameFa: 'دشت جنوبی', levelMin: 9, levelMax: 9 }),
  Object.freeze({ zone: 6, id: 'rootbound_ruins', nameFa: 'ویرانه‌های ریشه‌پوش', levelMin: 10, levelMax: 10 }),
]);
export const REGION_ONE_DUNGEONS_V2213 = Object.freeze([
  Object.freeze({ id: 'dungeon-1', zone: 2, nameFa: 'سیاه‌چاله بیشه خارزار', bossFa: 'فرمانروای ریشه‌های تباه', bossLevel: 4, bossHp: 4200, waves: 6 }),
  Object.freeze({ id: 'dungeon-2', zone: 5, nameFa: 'گذرگاه مقبره‌های آفتاب', bossFa: 'شاه‌دندانِ شن‌خفته', bossLevel: 9, bossHp: 7800, waves: 6 }),
]);
export const REGION_ONE_TOWER_V2213 = Object.freeze({ id: 'ancient-tower', zone: 6, nameFa: 'برج باستانی', floors: 20, keyDropChancePct: 12 });
export const REGION_ONE_VERSION_V2213 = '2213.0.0';

export function createRegionOneStateV2213() {
  return Object.freeze({ area: 'safe-zone', zone: null, near: null, inBattle: false, battleTarget: null, hasTowerKey: false });
}
function withState(state, patch) { return Object.freeze({ ...state, ...patch }); }
export function enterRegionOneV2213(state, zoneNumber) {
  const zone = REGION_ONE_ZONES_V2213.find((z) => z.zone === zoneNumber);
  if (!zone) return Object.freeze({ ok: false, error: 'unknown_zone', state });
  return Object.freeze({ ok: true, state: withState(state, { area: 'region-one', zone: zoneNumber, near: null, inBattle: false, battleTarget: null }) });
}
export function pressBattleButtonV2213(state) {
  if (state.area !== 'region-one' || state.inBattle) return Object.freeze({ ok: false, error: 'battle_not_available_here', state });
  return Object.freeze({ ok: true, state: withState(state, { inBattle: true, battleTarget: 'enemy' }) });
}
export function walkToV2213(state, near) {
  const allowed = ['boss', 'mini-boss', 'dungeon-1', 'dungeon-2', 'tower', null];
  if (!allowed.includes(near)) return Object.freeze({ ok: false, error: 'unknown_target', state });
  return Object.freeze({ ok: true, state: withState(state, { near }) });
}
export function attackBossV2213(state) {
  if (state.area !== 'region-one' || state.inBattle) return Object.freeze({ ok: false, error: 'not_in_region', state });
  if (state.near !== 'boss' && state.near !== 'mini-boss') return Object.freeze({ ok: false, error: 'must_stand_beside_boss_first', state });
  return Object.freeze({ ok: true, state: withState(state, { inBattle: true, battleTarget: state.near }) });
}
export function enterDungeonV2213(state, dungeonId) {
  if (state.area !== 'region-one' || state.inBattle) return Object.freeze({ ok: false, error: 'not_in_region', state });
  if (state.near !== dungeonId) return Object.freeze({ ok: false, error: 'must_stand_beside_dungeon_entrance_first', state });
  const dungeon = REGION_ONE_DUNGEONS_V2213.find((d) => d.id === dungeonId);
  if (!dungeon) return Object.freeze({ ok: false, error: 'unknown_dungeon', state });
  return Object.freeze({ ok: true, state: withState(state, { inBattle: true, battleTarget: dungeonId }), dungeon });
}
export function enterTowerV2213(state) {
  if (state.area !== 'region-one' || state.inBattle) return Object.freeze({ ok: false, error: 'not_in_region', state });
  if (state.near !== 'tower') return Object.freeze({ ok: false, error: 'must_stand_beside_tower_entrance_first', state });
  if (!state.hasTowerKey) return Object.freeze({ ok: false, error: 'tower_key_required', state });
  return Object.freeze({ ok: true, state: withState(state, { inBattle: true, battleTarget: 'tower' }) });
}
export function endBattleV2213(state) {
  return Object.freeze({ ok: true, state: withState(state, { inBattle: false, battleTarget: null }) });
}
export function auditRegionOneFlowV2213() {
  let s = createRegionOneStateV2213();
  const blockedBoss = attackBossV2213(s);
  s = enterRegionOneV2213(s, 2).state;
  const battle = pressBattleButtonV2213(s);
  s = endBattleV2213(battle.state).state;
  s = walkToV2213(s, 'boss').state;
  const boss = attackBossV2213(s);
  s = endBattleV2213(boss.state).state;
  s = walkToV2213(s, 'dungeon-1').state;
  const dungeon = enterDungeonV2213(s, 'dungeon-1');
  s = endBattleV2213(dungeon.state).state;
  s = walkToV2213(s, 'tower').state;
  const towerNoKey = enterTowerV2213(s);
  s = withState(s, { hasTowerKey: true });
  const tower = enterTowerV2213(s);
  const ok = !blockedBoss.ok && battle.ok && boss.ok && dungeon.ok && !towerNoKey.ok && tower.ok;
  return Object.freeze({ ok, zones: REGION_ONE_ZONES_V2213.length, dungeons: REGION_ONE_DUNGEONS_V2213.length, towerFloors: REGION_ONE_TOWER_V2213.floors, blockedBossError: blockedBoss.error, towerNoKeyError: towerNoKey.error });
}
