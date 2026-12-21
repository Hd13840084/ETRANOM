// ETRANOM V2228 — ONE unified stats & skill system for everyone:
// players, classes, specs, monsters, mini-bosses, bosses, NPCs, companions.
export const STAT_KEYS_V2228 = Object.freeze(['level','hp','maxHp','mana','maxMana','stamina','maxStamina','attack','defense','magic','speed','crit','dodge','luck']);
export function makeStatsV2228(kind, level = 1, mods = {}) {
  const base = { kind, level, maxHp: 100 + level * 20, maxMana: 50 + level * 10, maxStamina: 50 + level * 5,
    attack: 10 + level * 3, defense: 5 + level * 2, magic: 10 + level * 3, speed: 10 + level, crit: 5, dodge: 5, luck: 0 };
  for (const [k, v] of Object.entries(mods)) if (k in base) base[k] += v;
  base.hp = base.maxHp; base.mana = base.maxMana; base.stamina = base.maxStamina;
  return base;
}
export function unifiedDamageV2228(attacker, defender, skillPower = 0, roll = 0.5) {
  const raw = attacker.attack + attacker.magic / 2 + skillPower;
  const reduced = Math.max(1, Math.round(raw - defender.defense * 0.6));
  const crit = roll * 100 < attacker.crit;
  return Object.freeze({ damage: crit ? Math.round(reduced * 1.5) : reduced, crit, log: `${attacker.kind} به ${defender.kind} ${crit ? Math.round(reduced * 1.5) : reduced} آسیب زد${crit ? ' (بحرانی!)' : ''}` });
}
export function auditUnifiedStatsV2228() {
  const player = makeStatsV2228('player', 10, { luck: 10 });
  const monster = makeStatsV2228('monster', 10);
  const boss = makeStatsV2228('boss', 10, { hp: 5000, attack: 50 });
  const hit1 = unifiedDamageV2228(player, monster, 100, 0.9);
  const hit2 = unifiedDamageV2228(monster, player, 0, 0.9);
  const ok = STAT_KEYS_V2228.every(k => k in player && k in monster && k in boss) && hit1.damage > 0 && hit2.damage > 0;
  return Object.freeze({ ok, statKeys: STAT_KEYS_V2228, playerHit: hit1, monsterHit: hit2 });
}
