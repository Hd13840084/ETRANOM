// ETRANOM V2213 — Card battle layer on top of the existing turn-based combat runtime.
// Source contract (systems/combat/combat-contract.js): solo actions are
// ['attack', 'skill', 'item', 'guard', 'retreat']. 'guard' is the source name for
// the defence/dodge button in the reference photo. A skill is one card:
// playing it sends the existing runtime intent 'skill:<id>' — no combat logic is replaced.
// Guilds / social stay reachable from inside battle (photo: both buttons circled red).
export const CARD_BATTLE_ACTIONS_V2213 = Object.freeze(['attack', 'skill', 'item', 'guard', 'retreat']);
export const CARD_BATTLE_GUARD_STAMINA_COST_V2213 = 5;
export const CARD_BATTLE_VERSION_V2213 = '2213.0.0';

export function buildSkillCardV2213(card) {
  if (!card || typeof card.id !== 'string' || !card.id) throw new Error('card_id_required');
  if (typeof card.nameFa !== 'string' || !card.nameFa) throw new Error('card_name_fa_required');
  const manaCost = Number(card.manaCost || 0);
  const staminaCost = Number(card.staminaCost || 0);
  const damagePct = Number(card.damagePct || 0);
  if (manaCost < 0 || staminaCost < 0 || damagePct < 0) throw new Error('card_cost_negative');
  return Object.freeze({ id: card.id, nameFa: card.nameFa, type: card.type || 'single_damage', manaCost, staminaCost, damagePct, action: `skill:${card.id}` });
}
export function canPlayCardV2213(state, card) {
  if (!state || !card) return false;
  return Number(state.mana || 0) >= card.manaCost && Number(state.stamina || 0) >= card.staminaCost;
}
export function playCardV2213(state, card) {
  if (!canPlayCardV2213(state, card)) return Object.freeze({ ok: false, error: 'not_enough_mana_or_stamina', state, log: `مانای کافی برای کارت ${card ? card.nameFa : ''} نیست.` });
  const next = Object.freeze({ ...state, mana: state.mana - card.manaCost, stamina: state.stamina - card.staminaCost, lastAction: card.action });
  return Object.freeze({ ok: true, state: next, action: card.action, log: `کارت ${card.nameFa} بازی شد (${card.damagePct}٪ آسیب).` });
}
export function guardV2213(state) {
  // Defence / dodge button: 'guard' in the source contract. Costs stamina, reduces incoming damage.
  if (!state || Number(state.stamina || 0) < CARD_BATTLE_GUARD_STAMINA_COST_V2213) return Object.freeze({ ok: false, error: 'not_enough_stamina', state, log: 'استقامت کافی برای دفاع / جاخالی نیست.' });
  const next = Object.freeze({ ...state, stamina: state.stamina - CARD_BATTLE_GUARD_STAMINA_COST_V2213, guarding: true, lastAction: 'guard' });
  return Object.freeze({ ok: true, state: next, action: 'guard', log: 'دفاع / جاخالی: آسیب ورودی کم شد.' });
}
export function auditCardBattleV2213() {
  const card = buildSkillCardV2213({ id: 'warrior_basic_strike', nameFa: 'ضربه پایه', manaCost: 0, staminaCost: 0, damagePct: 105 });
  const start = Object.freeze({ hp: 121, mana: 60, stamina: 63 });
  const played = playCardV2213(start, card);
  const guarded = guardV2213(start);
  const expensive = buildSkillCardV2213({ id: 'big', nameFa: 'بزرگ', manaCost: 999, staminaCost: 0, damagePct: 200 });
  const rejected = playCardV2213(start, expensive);
  const ok = played.ok && played.action === 'skill:warrior_basic_strike' && guarded.ok && guarded.action === 'guard' && !rejected.ok && CARD_BATTLE_ACTIONS_V2213.join(',') === 'attack,skill,item,guard,retreat';
  return Object.freeze({ ok, actions: CARD_BATTLE_ACTIONS_V2213, sampleCard: card, playedLog: played.log, guardLog: guarded.log, rejected: !rejected.ok });
}
