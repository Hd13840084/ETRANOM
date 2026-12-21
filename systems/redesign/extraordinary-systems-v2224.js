// ETRANOM V2224 — Extraordinary systems: chests, hidden places, hidden class.
// User-requested additions 2026-12-21, inspired by Avalim systems (world/group boss,
// events, guild buildings, farming, luck) with ETRANOM identity. NOT in V2203 source:
// names are proposals until Eron locks them. Pure logic, Node-tested; not yet wired
// into game.js (next step, same pattern as V2213 integration loader).
export const EXTRAORDINARY_VERSION_V2224 = '2224.0.0';

export const CHEST_TIERS_V2224 = Object.freeze([
  Object.freeze({ id: 'common', nameFa: 'صندوق معمولی', rarity: 'معمولی', gold: [50, 150], mythicChancePct: 0 }),
  Object.freeze({ id: 'rare', nameFa: 'صندوق کمیاب', rarity: 'کمیاب', gold: [200, 500], mythicChancePct: 0 }),
  Object.freeze({ id: 'epic', nameFa: 'صندوق حماسی', rarity: 'حماسی', gold: [600, 1500], mythicChancePct: 0 }),
  Object.freeze({ id: 'legendary', nameFa: 'صندوق افسانه‌ای', rarity: 'افسانه‌ای', gold: [2000, 5000], mythicChancePct: 0 }),
  Object.freeze({ id: 'mythic', nameFa: 'صندوق اسطوره‌ای', rarity: 'اسطوره‌ای', gold: [8000, 20000], mythicChancePct: 2 }),
  Object.freeze({ id: 'hidden', nameFa: 'صندوق مخفی', rarity: 'حماسی', gold: [1000, 3000], mythicChancePct: 0, oncePerPlayer: true }),
  Object.freeze({ id: 'guild', nameFa: 'صندوق گیلد', rarity: 'کمیاب', gold: [500, 2000], mythicChancePct: 0 }),
]);
export function openChestV2224(tierId, luck = 0, roll = 0.5) {
  const tier = CHEST_TIERS_V2224.find((t) => t.id === tierId);
  if (!tier) return Object.freeze({ ok: false, error: 'unknown_chest' });
  const r = Math.min(0.999, Math.max(0, Number(roll) || 0));
  const luckBonus = 1 + Math.min(1, Math.max(0, Number(luck) || 0) / 2000);
  const gold = Math.round((tier.gold[0] + r * (tier.gold[1] - tier.gold[0])) * luckBonus);
  const mythic = tier.mythicChancePct > 0 && r * 100 < tier.mythicChancePct;
  return Object.freeze({ ok: true, tier: tier.id, nameFa: tier.nameFa, rarity: tier.rarity, gold, mythic, log: `${tier.nameFa} باز شد: ${gold} طلا${mythic ? ' و آیتم اسطوره‌ای!' : ''}` });
}

export const HIDDEN_PLACES_V2224 = Object.freeze(Array.from({ length: 10 }, (_, i) =>
  Object.freeze({ region: i + 1, id: `hidden_place_region_${i + 1}`, nameFa: `مکان مخفی منطقه ${i + 1}`, unlock: 'explore_and_mini_boss' })));
export function canEnterHiddenPlaceV2224(state, region) {
  if (!state || !HIDDEN_PLACES_V2224.some((p) => p.region === region)) return Object.freeze({ ok: false, error: 'unknown_hidden_place' });
  if (!state.discoveredHiddenPlaces?.includes(region)) return Object.freeze({ ok: false, error: 'not_discovered_yet' });
  if (!state.defeatedMiniBossRegions?.includes(region)) return Object.freeze({ ok: false, error: 'defeat_mini_boss_first' });
  return Object.freeze({ ok: true, region });
}

export const HIDDEN_CLASS_V2224 = Object.freeze({
  id: 'ash_warden', nameFa: 'نگهبان خاکستر', hidden: true,
  specs: Object.freeze(['داس‌دار خاکستر', 'نگهبان دروازه', 'شعله‌بان ارغوانی', 'وارث ویرانه']),
  unlockFa: 'تمام کردن منطقه ۱ + مکان مخفی منطقه ۱ + کوئست مخفی سوگند خاکستر',
});
export function canUnlockHiddenClassV2224(state) {
  if (!state) return Object.freeze({ ok: false, error: 'no_state' });
  if (!state.regionOneBossDefeated) return Object.freeze({ ok: false, error: 'defeat_region_one_boss_first' });
  if (!state.discoveredHiddenPlaces?.includes(1)) return Object.freeze({ ok: false, error: 'find_region_one_hidden_place_first' });
  if (!state.hiddenQuestDone) return Object.freeze({ ok: false, error: 'finish_hidden_quest_first' });
  return Object.freeze({ ok: true, classId: HIDDEN_CLASS_V2224.id, nameFa: HIDDEN_CLASS_V2224.nameFa });
}

export function auditExtraordinarySystemsV2224() {
  const chest = openChestV2224('mythic', 1000, 0.01);
  const blockedPlace = canEnterHiddenPlaceV2224({ discoveredHiddenPlaces: [], defeatedMiniBossRegions: [] }, 1);
  const okPlace = canEnterHiddenPlaceV2224({ discoveredHiddenPlaces: [1], defeatedMiniBossRegions: [1] }, 1);
  const blockedClass = canUnlockHiddenClassV2224({});
  const okClass = canUnlockHiddenClassV2224({ regionOneBossDefeated: true, discoveredHiddenPlaces: [1], hiddenQuestDone: true });
  const ok = chest.ok && chest.mythic && !blockedPlace.ok && okPlace.ok && !blockedClass.ok && okClass.ok
    && CHEST_TIERS_V2224.length === 7 && HIDDEN_PLACES_V2224.length === 10 && HIDDEN_CLASS_V2224.specs.length === 4;
  return Object.freeze({ ok, version: EXTRAORDINARY_VERSION_V2224, chests: CHEST_TIERS_V2224.length, hiddenPlaces: HIDDEN_PLACES_V2224.length, hiddenClass: HIDDEN_CLASS_V2224.nameFa, sampleChestLog: chest.log });
}
