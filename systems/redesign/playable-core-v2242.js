// ETRANOM V2242 — Playable core runtime.
// World/movement stays isometric (existing renderer). ONLY battle is the
// Avalim-like text card frame. One unified stats/skill system for player,
// monster, mini-boss, boss, companion and NPC (V2228 keys).
// Pure deterministic logic (seeded RNG) so Node tests and the live game
// produce identical results; no auth/Supabase/online flow is changed here.
import { makeStatsV2228, unifiedDamageV2228, STAT_KEYS_V2228 } from './unified-stats-v2228.js';
import { BATTLE_BUTTONS_V2226 } from './battle-card-frame-v2226.js';

export const PLAYABLE_CORE_VERSION_V2242 = '2242.0.0';
export const LEVEL_CAP_V2242 = 100; // locked: 10 levels per region x 10 regions
export const DEATH_PENALTY_V2242 = Object.freeze({ xpPctOfLevel: 3, goldPct: 1, levelDrop: false }); // source-locked

export function seededRngV2242(seed = 1) {
  let a = seed >>> 0 || 1;
  return function rng() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function xpForLevelV2242(level) { return Math.round(100 * Math.pow(Math.max(1, level), 1.55)); }

export function createPlayerV2242({ name = 'Eron', specId = 'warrior_1', raceMods = {}, level = 1, gold = 0 } = {}) {
  const stats = makeStatsV2228('player', Math.min(LEVEL_CAP_V2242, Math.max(1, level)), { attack: 12, magic: 12, defense: 5, ...raceMods, attack: 12 + (raceMods.attack || 0), magic: 12 + (raceMods.magic || 0), defense: 5 + (raceMods.defense || 0) });
  return {
    id: `player:${name}`, name, specId, kind: 'player', ...stats,
    xp: 0, xpNext: xpForLevelV2242(stats.level), gold,
    inventory: {}, questProgress: {}, towerKeys: {}, contribution: 0,
  };
}

// 10 menu skills per spec (menu, NOT cards). Same shape for every spec/creature.
export function skillsForSpecV2242(specId = 'warrior_1') {
  return Array.from({ length: 10 }, (_, i) => Object.freeze({
    id: `${specId}_skill_${i + 1}`, specId, slot: i + 1,
    nameFa: `مهارت ${i + 1}`, card: false,
    power: 10 + i * 9, manaCost: 4 + i * 3, staminaCost: 3 + i * 2,
    cooldownTurns: i < 3 ? 0 : Math.ceil(i / 3), unlockLevel: 1 + i * 4,
  }));
}

export function createEnemyV2242(monster = {}, rng = seededRngV2242(7)) {
  const level = Math.max(1, monster.level || 1);
  const kind = monster.kind || 'normal';
  const scale = kind === 'final_boss' ? 14 : kind === 'mini_boss' ? 6 : 1;
  const stats = makeStatsV2228(kind, level, {
    // Normal monsters hit softer than a same-level player; bosses hit harder.
    attack: Math.round(scale > 1 ? level * 1.6 : -(level * 2 + 4)),
    magic: Math.round(scale > 1 ? level * 0.8 : -(level * 2 + 4)),
    defense: Math.round(level * 0.5),
  });
  const maxHp = Math.round((monster.hp || stats.maxHp) * (kind === 'normal' ? 1 : scale / 2));
  return {
    id: monster.id || `enemy_${Math.floor(rng() * 1e9)}`,
    name: monster.nameFa || monster.name || 'هیولا', kind, region: monster.region || 1,
    zone: monster.zone || 1, ...stats, maxHp, hp: maxHp,
    maxMana: monster.mp || stats.maxMana, mana: monster.mp || stats.maxMana,
    skills: (monster.skills && monster.skills.length ? monster.skills : ['ضربه هیولا']).map((s, i) =>
      typeof s === 'string' ? { nameFa: s, power: 6 + i * 7, manaCost: 5 + i * 4 } : s),
    drops: monster.drops || [], xpReward: Math.round((18 + level * 14) * scale),
    goldReward: Math.round((6 + level * 5) * scale),
  };
}

export function createBattleV2242(player, monsters, { seed = 42, party = [] } = {}) {
  if (!player) throw new Error('player_required');
  if (!Array.isArray(monsters) || monsters.length === 0) throw new Error('enemies_required');
  if (party.length > 4) throw new Error('party_max_5_including_player');
  const rng = seededRngV2242(seed);
  return {
    version: PLAYABLE_CORE_VERSION_V2242, mode: 'battle', frame: 'card',
    buttons: [...BATTLE_BUTTONS_V2226], player, party,
    enemies: monsters.map((m) => (m && m.maxHp && m.skills && m.drops ? m : createEnemyV2242(m, rng))),
    log: [`نبرد شروع شد: ${player.name} در برابر ${monsters.length} دشمن.`],
    turn: 1, state: 'active', guarding: false, cooldowns: {}, rng, rewards: null,
  };
}

function aliveEnemies(b) { return b.enemies.filter((e) => e.hp > 0); }

function enemyTurn(b) {
  for (const e of aliveEnemies(b)) {
    if (b.player.hp <= 0) break;
    const skill = e.skills[Math.floor(b.rng() * e.skills.length)] || { nameFa: 'ضربه', power: 0, manaCost: 0 };
    if (e.mana < (skill.manaCost || 0)) skill.power = 0;
    else e.mana -= skill.manaCost || 0;
    if (b.rng() * 100 < b.player.dodge + (b.guarding ? 25 : 0)) {
      b.log.push(`${b.player.name} از ${skill.nameFa} ${e.name} جاخالی داد.`);
      continue;
    }
    const hit = unifiedDamageV2228(e, b.player, skill.power || 0, b.rng());
    const dmg = b.guarding ? Math.max(1, Math.round(hit.damage / 2)) : hit.damage;
    b.player.hp = Math.max(0, b.player.hp - dmg);
    b.log.push(`${e.name} با ${skill.nameFa} به ${b.player.name} ${dmg} آسیب زد. جون ${b.player.name}: ${b.player.hp}/${b.player.maxHp}`);
  }
  b.guarding = false;
}

export function grantRewardsV2242(player, enemies, rng = seededRngV2242(99)) {
  const xp = enemies.reduce((s, e) => s + (e.xpReward || 0), 0);
  const gold = enemies.reduce((s, e) => s + (e.goldReward || 0), 0);
  const drops = [];
  for (const e of enemies) for (const d of e.drops || []) {
    if (rng() * 100 < (d.chancePct ?? 35) + player.luck * 0.2) {
      const material = d.material || d.nameFa || 'متریال';
      player.inventory[material] = (player.inventory[material] || 0) + 1;
      drops.push(material);
    }
    // Tower key: 12% from region final boss (source Region 1 rule, all regions).
    if (e.kind === 'final_boss' && rng() * 100 < 12) {
      player.towerKeys[e.region] = (player.towerKeys[e.region] || 0) + 1;
      drops.push(`کلید برج منطقه ${e.region}`);
    }
  }
  player.gold += gold;
  const levelsGained = gainXpV2242(player, xp);
  for (const e of enemies) {
    const key = `kill_r${e.region}_z${e.zone}`;
    player.questProgress[key] = (player.questProgress[key] || 0) + 1;
  }
  return Object.freeze({ xp, gold, drops: Object.freeze(drops), levelsGained });
}

export function gainXpV2242(player, xp) {
  let gained = 0;
  player.xp += Math.max(0, xp);
  while (player.level < LEVEL_CAP_V2242 && player.xp >= player.xpNext) {
    player.xp -= player.xpNext; player.level += 1; gained += 1;
    const fresh = makeStatsV2228('player', player.level);
    for (const k of ['maxHp', 'maxMana', 'maxStamina', 'attack', 'defense', 'magic', 'speed']) player[k] = Math.max(player[k], fresh[k]);
    player.hp = player.maxHp; player.mana = player.maxMana; player.stamina = player.maxStamina;
    player.xpNext = xpForLevelV2242(player.level);
  }
  if (player.level >= LEVEL_CAP_V2242) player.xp = Math.min(player.xp, player.xpNext);
  return gained;
}

export function applyDeathPenaltyV2242(player) {
  const xpLoss = Math.min(player.xp, Math.round(player.xpNext * DEATH_PENALTY_V2242.xpPctOfLevel / 100));
  const goldLoss = Math.round(player.gold * DEATH_PENALTY_V2242.goldPct / 100);
  player.xp -= xpLoss; player.gold -= goldLoss; player.hp = Math.max(1, Math.round(player.maxHp * 0.3));
  return Object.freeze({ xpLoss, goldLoss, levelDrop: false, level: player.level });
}

// action: one of BATTLE_BUTTONS_V2226, plus internal 'فرار' (retreat).
export function battleActionV2242(battle, action, { targetIndex = 0, skillSlot = 1 } = {}) {
  if (!battle || battle.state !== 'active') return Object.freeze({ ok: false, error: 'battle_not_active' });
  const p = battle.player;
  const finish = () => {
    if (aliveEnemies(battle).length === 0) {
      battle.state = 'victory'; battle.mode = 'world';
      battle.rewards = grantRewardsV2242(p, battle.enemies, battle.rng);
      battle.log.push(`پیروزی! تجربه +${battle.rewards.xp}، طلا +${battle.rewards.gold}${battle.rewards.drops.length ? `، دراپ: ${battle.rewards.drops.join('، ')}` : ''}`);
    } else if (p.hp <= 0) {
      battle.state = 'defeat'; battle.mode = 'world';
      battle.rewards = applyDeathPenaltyV2242(p);
      battle.log.push(`شکست. جریمه مرگ: تجربه -${battle.rewards.xpLoss}، طلا -${battle.rewards.goldLoss}، بدون افت سطح.`);
    }
    return Object.freeze({ ok: true, state: battle.state, mode: battle.mode, turn: battle.turn, log: [...battle.log], rewards: battle.rewards });
  };

  if (action === 'انجمن‌ها' || action === 'اجتماع با بازیکنان') {
    battle.log.push(`دکمه «${action}» باز شد.`); // social stays reachable inside battle, no turn spent
    return Object.freeze({ ok: true, state: battle.state, mode: battle.mode, turn: battle.turn, log: [...battle.log], rewards: null });
  }
  if (action === 'فرار') {
    battle.state = 'retreated'; battle.mode = 'world';
    battle.log.push(`${p.name} از نبرد فرار کرد و به جهان برگشت.`);
    return Object.freeze({ ok: true, state: battle.state, mode: battle.mode, turn: battle.turn, log: [...battle.log], rewards: null });
  }
  if (!BATTLE_BUTTONS_V2226.includes(action)) return Object.freeze({ ok: false, error: 'unknown_action' });

  if (action === 'دفاع / جاخالی') {
    if (p.stamina < 5) return Object.freeze({ ok: false, error: 'not_enough_stamina' });
    p.stamina -= 5; battle.guarding = true;
    battle.log.push(`${p.name} دفاع گرفت و آماده جاخالی شد.`);
  } else if (action === 'آیتم') {
    const potion = Object.keys(p.inventory).find((k) => k.includes('معجون') || k.toLowerCase().includes('potion'));
    if (!potion) return Object.freeze({ ok: false, error: 'no_item' });
    p.inventory[potion] -= 1; if (p.inventory[potion] <= 0) delete p.inventory[potion];
    const heal = Math.round(p.maxHp * 0.4); p.hp = Math.min(p.maxHp, p.hp + heal);
    battle.log.push(`${p.name} از ${potion} استفاده کرد و ${heal} جون گرفت.`);
  } else { // حمله عادی / مهارت‌ها
    const target = battle.enemies[targetIndex] && battle.enemies[targetIndex].hp > 0
      ? battle.enemies[targetIndex] : aliveEnemies(battle)[0];
    if (!target) return finish();
    let power = 0;
    if (action === 'مهارت‌ها') {
      const skill = skillsForSpecV2242(p.specId)[skillSlot - 1];
      if (!skill) return Object.freeze({ ok: false, error: 'unknown_skill' });
      if (p.level < skill.unlockLevel) return Object.freeze({ ok: false, error: 'skill_locked', unlockLevel: skill.unlockLevel });
      if ((battle.cooldowns[skill.id] || 0) > 0) return Object.freeze({ ok: false, error: 'skill_cooldown' });
      if (p.mana < skill.manaCost) return Object.freeze({ ok: false, error: 'not_enough_mana' });
      if (p.stamina < skill.staminaCost) return Object.freeze({ ok: false, error: 'not_enough_stamina' });
      p.mana -= skill.manaCost; p.stamina -= skill.staminaCost; power = skill.power;
      if (skill.cooldownTurns) battle.cooldowns[skill.id] = skill.cooldownTurns;
      battle.log.push(`${p.name} مهارت منویی ${skill.slot} را به کار برد.`);
    } else {
      if (p.stamina < 3) return Object.freeze({ ok: false, error: 'not_enough_stamina' });
      p.stamina -= 3;
    }
    if (battle.rng() * 100 < target.dodge) {
      battle.log.push(`${target.name} از حمله ${p.name} جاخالی داد.`);
    } else {
      const hit = unifiedDamageV2228(p, target, power, battle.rng());
      target.hp = Math.max(0, target.hp - hit.damage);
      p.contribution += hit.damage;
      battle.log.push(`${p.name} به ${target.name} ${hit.damage} آسیب زد${hit.crit ? ' (بحرانی!)' : ''}. جون ${target.name}: ${target.hp}/${target.maxHp}`);
    }
  }

  for (const k of Object.keys(battle.cooldowns)) if (battle.cooldowns[k] > 0) battle.cooldowns[k] -= 1;
  battle.turn += 1;
  if (aliveEnemies(battle).length > 0) enemyTurn(battle);
  // light regen keeps long fights playable, same for everyone
  p.mana = Math.min(p.maxMana, p.mana + 3); p.stamina = Math.min(p.maxStamina, p.stamina + 4);
  return finish();
}

export function renderBattleCardTextV2242(battle) {
  const p = battle.player;
  const lines = [
    `┌─ نبرد ─ سطح ${p.level} ─ نوبت ${battle.turn}`,
    `${p.name}  جون ${p.hp}/${p.maxHp}  مانا ${p.mana}/${p.maxMana}  استقامت ${p.stamina}/${p.maxStamina}`,
    'VS',
    ...battle.enemies.map((e) => `${e.name} سطح ${e.level}  جون ${e.hp}/${e.maxHp}`),
    '─ گزارش نبرد ─', ...battle.log.slice(-6),
    battle.buttons.join(' | '), '└─',
  ];
  return lines.join('\n');
}

export function auditPlayableCoreV2242() {
  const player = createPlayerV2242({ name: 'Eron', level: 5, gold: 1000 });
  player.inventory['معجون جون'] = 1;
  const battle = createBattleV2242(player, [
    { id: 'r1_z1_m1', region: 1, zone: 1, kind: 'normal', nameFa: 'گرگ وحشی', level: 3, hp: 120, skills: ['گاز'], drops: [{ material: 'پوست گرگ', chancePct: 100 }] },
    { id: 'r1_z1_m2', region: 1, zone: 1, kind: 'normal', nameFa: 'مرد مرده', level: 3, hp: 100, skills: ['ضربه'], drops: [] },
  ], { seed: 42 });
  const social = battleActionV2242(battle, 'انجمن‌ها');
  const guard = battleActionV2242(battle, 'دفاع / جاخالی');
  let guardSteps = 0;
  while (battle.state === 'active' && guardSteps++ < 60) {
    battleActionV2242(battle, guardSteps % 3 === 0 ? 'مهارت‌ها' : 'حمله عادی', { skillSlot: 1 });
  }
  const victory = battle.state === 'victory' && battle.mode === 'world' && battle.rewards.xp > 0;
  const dropped = (player.inventory['پوست گرگ'] || 0) >= 1;
  const quested = (player.questProgress.kill_r1_z1 || 0) === 2;

  const weak = createPlayerV2242({ name: 'ضعیف', level: 2, gold: 500 }); weak.xp = 50;
  const deathBattle = createBattleV2242(weak, [{ nameFa: 'باس', kind: 'final_boss', region: 1, zone: 6, level: 10, hp: 5000, skills: ['ضربه نهایی'] }], { seed: 3 });
  let dSteps = 0;
  while (deathBattle.state === 'active' && dSteps++ < 30) battleActionV2242(deathBattle, 'حمله عادی');
  const deathOk = deathBattle.state === 'defeat' && weak.level === 2 && deathBattle.rewards.levelDrop === false;

  const runner = createPlayerV2242({ level: 1 });
  const retreatBattle = createBattleV2242(runner, [{ nameFa: 'هیولا', level: 1, hp: 50 }], { seed: 5 });
  const retreat = battleActionV2242(retreatBattle, 'فرار');
  const cardText = renderBattleCardTextV2242(battle);
  const ok = social.ok && guard.ok && victory && dropped && quested && deathOk
    && retreat.ok && retreat.state === 'retreated' && battle.frame === 'card'
    && battle.buttons.length === 6 && cardText.includes('VS')
    && STAT_KEYS_V2228.every((k) => k in player) && skillsForSpecV2242('gunner_2').every((s) => s.card === false);
  return Object.freeze({ ok, version: PLAYABLE_CORE_VERSION_V2242, victory, dropped, quested, deathOk, retreat: retreat.state, turns: battle.turn, rewards: battle.rewards });
}
