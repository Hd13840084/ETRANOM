// ETRANOM V2245 — Unified balance engine. One balance for every creature.
// Rich content, simple rules: same formulas for player, monster, boss, NPC, companion.
export const BALANCE_V2245 = Object.freeze({
  levelCap: 100,
  xpForLevel: (level) => Math.round(80 * Math.pow(Math.max(1, level), 1.55)),
  hpForLevel: (level, kind = 'normal') => Math.round((kind === 'final_boss' ? 520 : kind === 'mini_boss' ? 260 : kind === 'player' ? 165 : 120) * Math.max(1, level) ** 0.92),
  attackForLevel: (level, kind = 'normal') => Math.round((kind === 'final_boss' ? 22 : kind === 'mini_boss' ? 19 : kind === 'player' ? 34 : 16) * Math.max(1, level) ** 0.92),
  defenseForLevel: (level) => Math.round(4 * Math.max(1, level) ** 0.85),
  // Damage: attack vs defense, bounded so nothing one-shots or does zero.
  damage: (attacker, defender, skillPower = 1) => {
    const raw = attacker.attack * skillPower * (100 / (100 + Math.max(0, defender.defense)));
    return Math.max(1, Math.min(Math.round(raw), Math.round(defender.maxHp * 0.45)));
  },
  goldReward: (level, kind = 'normal') => Math.round((kind === 'final_boss' ? 220 : kind === 'mini_boss' ? 90 : 18) * Math.max(1, level) ** 1.1),
  xpReward: (level, kind = 'normal') => Math.round((kind === 'final_boss' ? 420 : kind === 'mini_boss' ? 170 : 42) * Math.max(1, level) ** 1.25),
  // Economy sinks keep gold meaningful: repair, market fee 5%, sell back 50%.
  repairCost: (level) => Math.round(6 * Math.max(1, level) ** 1.15),
  marketFeePct: 5, sellBackPct: 50,
  // Drop pity: rare drops guaranteed after N dry kills, no endless bad luck.
  pityLimit: { rare: 30, epic: 60, legendary: 120, mythic: 250 },
  deathPenalty: Object.freeze({ xpPct: 3, goldPct: 1, levelDrop: false }),
});
export function simulateBattleV2245(level, kind = 'normal') {
  const player = { attack: BALANCE_V2245.attackForLevel(level, 'player'), defense: BALANCE_V2245.defenseForLevel(level), maxHp: BALANCE_V2245.hpForLevel(level, 'player') };
  const enemy = { attack: BALANCE_V2245.attackForLevel(level, kind), defense: BALANCE_V2245.defenseForLevel(level), maxHp: BALANCE_V2245.hpForLevel(level, kind) };
  let php = player.maxHp, ehp = enemy.maxHp, turns = 0;
  while (php > 0 && ehp > 0 && turns < 500) {
    turns++;
    ehp -= BALANCE_V2245.damage(player, enemy, turns % 3 === 0 ? 1.8 : 1);
    if (ehp <= 0) break;
    php -= BALANCE_V2245.damage(enemy, player);
  }
  return Object.freeze({ level, kind, turns, playerWon: ehp <= 0 && php > 0, playerHpLeftPct: Math.max(0, Math.round(php / player.maxHp * 100)) });
}
export function auditBalanceV2245() {
  const rows = [];
  for (const level of [1, 10, 25, 50, 75, 100]) for (const kind of ['normal', 'mini_boss', 'final_boss']) rows.push(simulateBattleV2245(level, kind));
  const sane = rows.every(r => Number.isFinite(r.turns) && r.turns > 0 && r.turns < 500);
  const normalWins = rows.filter(r => r.kind === 'normal').every(r => r.playerWon);
  const fastLoop = rows.filter(r => r.kind === 'normal').every(r => r.turns <= 12);
  const xpMonotonic = [1,10,50,100].every((l,i,a) => i === 0 || BALANCE_V2245.xpForLevel(l) > BALANCE_V2245.xpForLevel(a[i-1]));
  return Object.freeze({ ok: sane && normalWins && fastLoop && xpMonotonic, rows });
}
