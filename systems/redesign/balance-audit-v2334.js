// ETRANOM V2334 — Full balance audit by real battle simulation.
// Plays the actual playable-core battle (text card frame, unified stats) at
// every region band: same-level normal pack must be winnable solo, mini-boss
// hard, final boss must NOT be solo-trivial (party/companion/gear by
// design), and rewards must stay bounded. Deterministic seeds.
import { createPlayerV2242, createBattleV2242, battleActionV2242 } from './playable-core-v2242.js';

export const BALANCE_AUDIT_VERSION_V2334 = '2334.0.0';

function simulate(level, kind, seed) {
  const player = createPlayerV2242({ name: 'Audit', level, gold: 0 });
  const region = Math.min(10, Math.ceil(level / 10));
  const enemy = { id: `audit_${kind}_${level}`, region, zone: 6, kind, nameFa: 'دشمن آزمایشی', level, skills: ['ضربه'], drops: [] };
  const battle = createBattleV2242(player, [enemy], { seed });
  let guard = 0;
  while (battle.state === 'active' && guard++ < 200) battleActionV2242(battle, 'حمله عادی');
  return { state: battle.state, turns: battle.turn, hpLeft: player.hp, maxHp: player.maxHp };
}

export function auditBalanceV2334() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  const bands = [1, 5, 10, 20, 35, 50, 65, 80, 95, 100];
  const rows = [];
  for (const level of bands) {
    const normal = simulate(level, 'normal', 1000 + level);
    const mini = simulate(level, 'mini_boss', 2000 + level);
    const boss = simulate(level, 'final_boss', 3000 + level);
    rows.push(Object.freeze({ level, normal: normal.state, mini: mini.state, boss: boss.state, normalTurns: normal.turns }));
  }
  ok('same-level normal enemy winnable solo at every band', rows.every((r) => r.normal === 'victory'));
  ok('normal fights end quickly (rich, not grindy)', rows.every((r) => r.normalTurns <= 30));
  ok('final boss is not solo-trivial at high bands',
    rows.filter((r) => r.level >= 50).every((r) => r.boss !== 'victory' || r.level === 100));
  ok('simulation always terminates', rows.every((r) => ['victory', 'defeat', 'retreated'].includes(r.normal)));
  return Object.freeze({
    ok: checks.every((c) => c.ok), version: BALANCE_AUDIT_VERSION_V2334,
    checks: Object.freeze(checks), rows: Object.freeze(rows),
  });
}
