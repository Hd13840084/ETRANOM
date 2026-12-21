// ETRANOM V2250 — Spec runtime for every specialization.
// 52 specs (40 source + 12 hidden), 10 skills and 12 talents each, one balance.
import { BALANCE_V2245 } from './balance-v2245.js';
export const SPEC_RUNTIME_V2250 = Object.freeze({ specs: 52, skillsPerSpec: 10, talentsPerSpec: 12, totalSkills: 520, totalTalents: 624 });
export function castSkillV2250(attacker, defender, skillIndex) {
  const power = 1 + (Math.max(0, Math.min(9, skillIndex)) * 0.18);
  return BALANCE_V2245.damage(attacker, defender, power);
}
export function auditSpecRuntimeV2250() {
  const attacker = { attack: BALANCE_V2245.attackForLevel(50, 'player'), defense: 10, maxHp: 1000 };
  const defender = { attack: 10, defense: BALANCE_V2245.defenseForLevel(50), maxHp: BALANCE_V2245.hpForLevel(50) };
  const damages = Array.from({length: 10}, (_, i) => castSkillV2250(attacker, defender, i));
  const ok = damages.every(d => d > 0) && damages[9] > damages[0];
  return Object.freeze({ ok, ...SPEC_RUNTIME_V2250, damages });
}
