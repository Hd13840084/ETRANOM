// ETRANOM V2250 — Spec runtime: every specialization actually plays.
// One execution engine for all 52 specs (40 + 12 hidden proposal) and their
// 520 menu skills. Same rules for player, companion, monster and boss:
// unlock level, mana/stamina cost, cooldown, shield, buff/debuff, crit.
// Damage always goes through the unified balance engine (V2245), so no
// spec can one-shot and no skill can do zero. Skills are menu buttons in
// the text card battle frame — never a hand of cards.
import { BALANCE_V2245 } from './balance-v2245.js';

export const SPEC_RUNTIME_V2250 = Object.freeze({
  version: '2250.0.0',
  types: Object.freeze(['attack', 'defense', 'buff', 'debuff']),
  critChance: 0.15,
  critMultiplier: 1.6,
  shieldCapPct: 0.5,
  buffPctPerTier: 0.06,
  buffCapPct: 0.3,
  effectTurns: 3,
});

export function makeCombatantV2250({ id, level = 1, kind = 'player' } = {}) {
  const maxHp = BALANCE_V2245.hpForLevel(level, kind);
  return {
    id: id || kind, level, kind,
    maxHp, hp: maxHp,
    maxMana: 60 + level * 4, mana: 60 + level * 4,
    maxStamina: 60 + level * 3, stamina: 60 + level * 3,
    attack: BALANCE_V2245.attackForLevel(level, kind),
    defense: BALANCE_V2245.defenseForLevel(level),
    shield: 0, effects: [], cooldowns: {},
  };
}

// Clamped both ways: stacking buffs/debuffs can never exceed ±30%.
const effectPct = (c, stat) => Math.max(
  -SPEC_RUNTIME_V2250.buffCapPct,
  Math.min(SPEC_RUNTIME_V2250.buffCapPct,
    c.effects.filter(e => e.stat === stat).reduce((s, e) => s + e.pct, 0)),
);
// Recasting the same skill refreshes its effect instead of stacking it.
const applyEffect = (c, stat, pct, skillId) => {
  c.effects = c.effects.filter(e => !(e.skillId === skillId && e.stat === stat));
  c.effects.push({ stat, pct, turns: SPEC_RUNTIME_V2250.effectTurns, skillId });
};
export const effectiveAttackV2250 = (c) => Math.round(c.attack * (1 + effectPct(c, 'attack')));
export const effectiveDefenseV2250 = (c) => Math.round(c.defense * (1 + effectPct(c, 'defense')));

export function castBlockReasonV2250(caster, skill) {
  if (!skill || !SPEC_RUNTIME_V2250.types.includes(skill.type)) return 'unknown_skill';
  if (caster.hp <= 0) return 'caster_dead';
  if (caster.level < (skill.unlockLevel || 1)) return 'level_locked';
  if ((caster.cooldowns[skill.id] || 0) > 0) return 'cooldown';
  if (caster.mana < (skill.mana || 0)) return 'not_enough_mana';
  if (caster.stamina < (skill.stamina || 0)) return 'not_enough_stamina';
  return null;
}

export function castSkillV2250(caster, target, skill, rng = Math.random) {
  const blocked = castBlockReasonV2250(caster, skill);
  if (blocked) return Object.freeze({ ok: false, reason: blocked, skillId: skill?.id || null });
  caster.mana -= skill.mana || 0;
  caster.stamina -= skill.stamina || 0;
  if (skill.cooldownTurns > 0) caster.cooldowns[skill.id] = skill.cooldownTurns;
  const tier = Math.max(1, Math.min(10, skill.tier || 1));
  const result = { ok: true, skillId: skill.id, type: skill.type, damage: 0, shield: 0, crit: false, targetHp: target.hp };

  if (skill.type === 'attack') {
    const power = 0.7 + tier * 0.18;
    result.crit = rng() < SPEC_RUNTIME_V2250.critChance;
    let dmg = BALANCE_V2245.damage(
      { attack: effectiveAttackV2250(caster) },
      { defense: effectiveDefenseV2250(target), maxHp: target.maxHp },
      power * (result.crit ? SPEC_RUNTIME_V2250.critMultiplier : 1),
    );
    const absorbed = Math.min(target.shield, dmg);
    target.shield -= absorbed;
    dmg -= absorbed;
    target.hp = Math.max(0, target.hp - dmg);
    result.damage = dmg; result.absorbed = absorbed; result.targetHp = target.hp;
    result.killed = target.hp === 0;
  } else if (skill.type === 'defense') {
    const gain = Math.round(caster.maxHp * (0.08 + tier * 0.02));
    const before = caster.shield;
    caster.shield = Math.min(Math.round(caster.maxHp * SPEC_RUNTIME_V2250.shieldCapPct), caster.shield + gain);
    result.shield = caster.shield - before; result.targetHp = caster.hp;
  } else if (skill.type === 'buff') {
    const pct = Math.min(SPEC_RUNTIME_V2250.buffCapPct, tier * SPEC_RUNTIME_V2250.buffPctPerTier);
    applyEffect(caster, 'attack', pct, skill.id);
    applyEffect(caster, 'defense', pct / 2, skill.id);
    result.buffPct = pct; result.targetHp = caster.hp;
  } else {
    const pct = -Math.min(SPEC_RUNTIME_V2250.buffCapPct, tier * SPEC_RUNTIME_V2250.buffPctPerTier);
    applyEffect(target, 'attack', pct, skill.id);
    applyEffect(target, 'defense', pct / 2, skill.id);
    result.buffPct = pct; result.targetHp = target.hp;
  }
  return Object.freeze(result);
}

export function tickCombatantV2250(c) {
  for (const id of Object.keys(c.cooldowns)) {
    c.cooldowns[id] -= 1;
    if (c.cooldowns[id] <= 0) delete c.cooldowns[id];
  }
  c.effects = c.effects.map(e => ({ ...e, turns: e.turns - 1 })).filter(e => e.turns > 0);
  c.mana = Math.min(c.maxMana, c.mana + Math.ceil(c.maxMana * 0.08));
  c.stamina = Math.min(c.maxStamina, c.stamina + Math.ceil(c.maxStamina * 0.12));
  return c;
}

export function auditSpecRuntimeV2250(skills) {
  const list = Array.isArray(skills) ? skills : [];
  const specs = new Set(list.map(s => s.specId));
  let cast = 0, bounded = true;
  const types = {};
  for (const skill of list) {
    types[skill.type] = (types[skill.type] || 0) + 1;
    const caster = makeCombatantV2250({ id: skill.specId, level: Math.max(1, skill.unlockLevel || 1) });
    const target = makeCombatantV2250({ id: 'enemy', level: caster.level, kind: 'normal' });
    caster.mana = caster.maxMana = Math.max(caster.maxMana, skill.mana || 0);
    caster.stamina = caster.maxStamina = Math.max(caster.maxStamina, skill.stamina || 0);
    const r = castSkillV2250(caster, target, skill, () => 0.99);
    if (r.ok) cast += 1;
    if (skill.type === 'attack' && !(r.damage >= 1 && r.damage <= Math.round(target.maxHp * 0.45))) bounded = false;
    if (caster.shield > caster.maxHp * SPEC_RUNTIME_V2250.shieldCapPct) bounded = false;
  }
  const probe = makeCombatantV2250({ level: 1 });
  const locked = castBlockReasonV2250(probe, { id: 'x', type: 'attack', unlockLevel: 50, mana: 0, stamina: 0 }) === 'level_locked';
  probe.mana = 0;
  const noMana = castBlockReasonV2250(probe, { id: 'x', type: 'attack', unlockLevel: 1, mana: 10, stamina: 0 }) === 'not_enough_mana';
  probe.mana = 99; probe.cooldowns.x = 2;
  const onCd = castBlockReasonV2250(probe, { id: 'x', type: 'attack', unlockLevel: 1, mana: 0, stamina: 0 }) === 'cooldown';
  return Object.freeze({
    ok: list.length === 520 && specs.size === 52 && cast === 520 && bounded && locked && noMana && onCd,
    skills: list.length, specs: specs.size, cast, bounded, types,
  });
}
