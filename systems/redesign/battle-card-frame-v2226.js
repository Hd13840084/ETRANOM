// ETRANOM V2226 — Battle card-frame correction (Eron, 2026-12-21).
// Battle is NOT a hand of skill cards. The whole battle screen is one card frame,
// text-based like Avalim and Eron's screenshot: player HP/mana/stamina bars, VS,
// enemies with HP, a text battle log, and buttons. Skills are a menu, not cards.
export const BATTLE_BUTTONS_V2226 = Object.freeze(['حمله عادی','مهارت‌ها','دفاع / جاخالی','آیتم','انجمن‌ها','اجتماع با بازیکنان']);
export function createBattleV2226(player, enemies) {
  return { frame: 'card', player: { ...player }, enemies: enemies.map(e => ({ ...e })), log: [], turn: 1, buttons: [...BATTLE_BUTTONS_V2226] };
}
export function battleActionV2226(battle, action, targetIndex = 0, amount = 0) {
  if (!battle || !BATTLE_BUTTONS_V2226.includes(action)) return Object.freeze({ ok: false, error: 'unknown_action' });
  const enemy = battle.enemies[targetIndex];
  if (action === 'حمله عادی' || action === 'مهارت‌ها') {
    if (!enemy || enemy.hp <= 0) return Object.freeze({ ok: false, error: 'no_target' });
    enemy.hp = Math.max(0, enemy.hp - amount);
    battle.log.push(`${battle.player.name} به ${enemy.name} ${amount} آسیب زد. جون ${enemy.name}: ${enemy.hp}/${enemy.maxHp}`);
  } else if (action === 'دفاع / جاخالی') {
    battle.log.push(`${battle.player.name} دفاع گرفت و آماده جاخالی شد.`);
  } else {
    battle.log.push(`دکمه «${action}» باز شد.`);
  }
  battle.turn += 1;
  return Object.freeze({ ok: true, turn: battle.turn, log: [...battle.log], enemyHp: enemy ? enemy.hp : null });
}
export function auditBattleCardFrameV2226() {
  const b = createBattleV2226(
    { name: 'Eron', level: 1, hp: 34, maxHp: 121, mana: 60, maxMana: 60, stamina: 60, maxStamina: 63 },
    [{ name: 'مرد مرده', hp: 240, maxHp: 240 }, { name: 'گرگ وحشی', hp: 210, maxHp: 210 }, { name: 'جادوگر مرده', hp: 190, maxHp: 190 }]);
  const hit = battleActionV2226(b, 'حمله عادی', 1, 27);
  const guard = battleActionV2226(b, 'دفاع / جاخالی');
  const ok = b.frame === 'card' && b.buttons.length === 6 && hit.ok && hit.enemyHp === 183 && guard.ok && b.log.length === 2;
  return Object.freeze({ ok, frame: b.frame, buttons: b.buttons, log: b.log });
}
