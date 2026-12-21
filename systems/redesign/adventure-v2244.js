// ETRANOM V2244 — Adventure runs: dungeons, tower, chests, companions.
// World/movement stays isometric/top-down (existing renderer); ONLY battle
// is the Avalim-like text card frame (V2242/V2243). One unified stats/skill
// system for player, monster, mini-boss, boss and companion (V2228 keys).
// Locked rules kept: cap 100, 10 levels per region, each region has
// 2 dungeons x 6 waves and a 20-floor tower entered with a tower key
// (12% drop from the region final boss, V2242). Dungeon/tower/chest names
// for regions 2-10 are proposals until Eron locks them. Pure deterministic
// logic (seeded RNG); auth/Supabase/online presence are not touched here.
import {
  createPlayerV2242, createBattleV2242, battleActionV2242,
  seededRngV2242, gainXpV2242, grantRewardsV2242,
} from './playable-core-v2242.js';
import { makeStatsV2228, unifiedDamageV2228, STAT_KEYS_V2228 } from './unified-stats-v2228.js';
import { openChestV2224, CHEST_TIERS_V2224 } from './extraordinary-systems-v2224.js';
import { addItemV2243, regionUnlockedV2243 } from './live-ui-v2243.js';

export const ADVENTURE_VERSION_V2244 = '2244.0.0';
export const DUNGEON_WAVES_V2244 = 6;   // source: 2 dungeons per region, 6 waves each
export const TOWER_FLOORS_V2244 = 20;   // source: 20-floor tower per region
export const REST_BETWEEN_WAVES_PCT_V2244 = 20;

// Region 1 names are source-locked (Thorn Grove / Sun Tombs Passage dungeons);
// regions 2-10 names are theme proposals, not locked.
const DUNGEON_NAMES_FA = [
  ['سیاه‌چال خارستان', 'گذرگاه مقبره‌های خورشید'],
  ['غار یخ‌زدهٔ قله', 'معدن متروک برف'],
  ['مقبرهٔ شن‌های سوزان', 'چاه عمیق کویر'],
  ['باتلاق تاریک عمیق', 'معبد غرق‌شده'],
  ['زندان نفرین‌شده', 'تالار ارواح'],
  ['ویرانه‌های باستانی زیرین', 'گنجینهٔ پادشاهان کهن'],
  ['قلب جنگل عمیق', 'لانهٔ روح جنگل'],
  ['دهانهٔ آتشفشان', 'کورهٔ گدازه'],
  ['قصر یخی زیرین', 'غار اژدهای یخ'],
  ['زیرزمین قلعهٔ تاریک نهایی', 'تالار تخت سیاه'],
];
export const DUNGEONS_V2244 = Object.freeze(DUNGEON_NAMES_FA.flatMap((names, r) =>
  names.map((nameFa, i) => Object.freeze({
    id: `dungeon_r${r + 1}_${i + 1}`, region: r + 1, index: i + 1, nameFa,
    waves: DUNGEON_WAVES_V2244,
    minLevel: r * 10 + 1 + i * 4, // second dungeon sits deeper in the region band
    bossLevel: r * 10 + 4 + i * 5, // region 1: boss lvl 4 and lvl 9 (source)
    chestTier: r < 3 ? 'rare' : r < 7 ? 'epic' : 'legendary',
  }))));

// ---- Companions: same unified stats, strike after the player's attack ----
export const COMPANION_ROLES_V2244 = Object.freeze([
  Object.freeze({ id: 'wolf', nameFa: 'گرگ طیفی', mods: Object.freeze({ attack: 6, speed: 6 }) }),
  Object.freeze({ id: 'golem', nameFa: 'گولم آتشین کوچک', mods: Object.freeze({ defense: 8, maxHp: 60 }) }),
  Object.freeze({ id: 'healer', nameFa: 'درمانگر کلاه‌پوش', mods: Object.freeze({ magic: 8 }) }),
]);
export function createCompanionV2244(roleId = 'wolf', level = 1, nameFa = null) {
  const role = COMPANION_ROLES_V2244.find((r) => r.id === roleId) || COMPANION_ROLES_V2244[0];
  const stats = makeStatsV2228('companion', Math.max(1, level), { ...role.mods });
  return { id: `companion:${role.id}`, role: role.id, name: nameFa || role.nameFa, kind: 'companion', ...stats };
}
function companionStrike(run, battle) {
  const c = run.companion;
  if (!c || battle.state !== 'active') return;
  const target = battle.enemies.find((e) => e.hp > 0);
  if (!target) return;
  if (c.role === 'healer' && battle.player.hp < battle.player.maxHp * 0.5) {
    const heal = Math.round(c.magic * 1.2);
    battle.player.hp = Math.min(battle.player.maxHp, battle.player.hp + heal);
    battle.log.push(`${c.name} ${heal} جون به ${battle.player.name} برگرداند.`);
    return;
  }
  const hit = unifiedDamageV2228(c, target, 0, battle.rng());
  target.hp = Math.max(0, target.hp - hit.damage);
  battle.log.push(`${c.name} به ${target.name} ${hit.damage} آسیب زد. جون ${target.name}: ${target.hp}/${target.maxHp}`);
  if (battle.enemies.every((e) => e.hp <= 0)) {
    // Companion landed the killing blow: mark victory and grant rewards
    // exactly the way battleActionV2242.finish() does.
    battle.state = 'victory'; battle.mode = 'world';
    battle.rewards = grantRewardsV2242(battle.player, battle.enemies, battle.rng);
    battle.log.push(`پیروزی! تجربه +${battle.rewards.xp}، طلا +${battle.rewards.gold}`);
  }
}

// ---- Chests: V2224 tiers become real loot in the backpack ----
const CHEST_LOOT_V2244 = Object.freeze({
  common: ['گیاه سوخته'], rare: ['پوست گرگ', 'معجون جون'], epic: ['آهن خام', 'معجون جون'],
  legendary: ['حلقه شانس', 'معجون جون'], mythic: ['حلقه شانس', 'معجون مانا'],
  hidden: ['آهن خام', 'معجون جون'], guild: ['پوست گرگ', 'معجون مانا'],
});
export function openChestForPlayerV2244(player, tierId, rng = seededRngV2242(11)) {
  const tier = CHEST_TIERS_V2224.find((t) => t.id === tierId);
  if (!tier) return Object.freeze({ ok: false, error: 'unknown_chest' });
  player.openedChests = player.openedChests || {};
  if (tier.oncePerPlayer && player.openedChests[tierId])
    return Object.freeze({ ok: false, error: 'hidden_chest_already_opened' });
  const chest = openChestV2224(tierId, player.luck || 0, rng());
  player.gold += chest.gold;
  const items = [];
  for (const item of CHEST_LOOT_V2244[tierId] || []) {
    const added = addItemV2243(player, item, 1); // respects the 50-slot backpack
    if (added.ok) items.push(item);
  }
  if (tier.mythic) { const a = addItemV2243(player, 'حلقه شانس', 1); if (a.ok) items.push('حلقه شانس (اسطوره‌ای)'); }
  player.openedChests[tierId] = (player.openedChests[tierId] || 0) + 1;
  return Object.freeze({ ok: true, tier: tierId, nameFa: chest.nameFa, gold: chest.gold, mythic: chest.mythic, items: Object.freeze(items), log: `${chest.log}${items.length ? `، آیتم: ${items.join('، ')}` : ''}` });
}

// ---- Run state machine (dungeon waves / tower floors share one engine) ----
function waveMonsters(run) {
  const { region } = run;
  const base = (region - 1) * 10;
  if (run.type === 'dungeon') {
    const d = run.dungeon;
    if (run.step === DUNGEON_WAVES_V2244) {
      return [{ id: `${d.id}_boss`, region, zone: 6, kind: 'mini_boss', nameFa: `باس ${d.nameFa}`,
        level: d.bossLevel, hp: 160 + region * 40, skills: ['ضربه سنگین', 'فریاد جنگ'],
        drops: [{ material: 'آهن خام', chancePct: 80 }] }];
    }
    const level = Math.min(base + 10, d.minLevel + run.step - 1);
    const count = run.step >= 4 ? 3 : 2;
    return Array.from({ length: count }, (_, i) => ({
      id: `${d.id}_w${run.step}_m${i + 1}`, region, zone: Math.min(6, run.step), kind: 'normal',
      nameFa: `نگهبان موج ${run.step}`, level, hp: 55 + level * 9, skills: ['ضربه'],
      drops: [{ material: i ? 'گیاه سوخته' : 'پوست گرگ', chancePct: 45 }],
    }));
  }
  // Tower: level climbs with the floor; every 5th floor a mini-boss,
  // floor 20 the tower final boss.
  const floor = run.step;
  const level = Math.min(base + 10, base + 1 + Math.floor(floor / 2));
  if (floor === TOWER_FLOORS_V2244) {
    return [{ id: `tower_r${region}_boss`, region, zone: 6, kind: 'final_boss', nameFa: `باس برج منطقه ${region}`,
      level: base + 10, hp: 140 + region * 35, skills: ['ضربه نهایی', 'موج خاکستر'],
      drops: [{ material: 'آهن خام', chancePct: 100 }] }];
  }
  if (floor % 5 === 0) {
    return [{ id: `tower_r${region}_f${floor}_mini`, region, zone: 5, kind: 'mini_boss', nameFa: `نگهبان طبقه ${floor}`,
      level, hp: 130 + region * 30 + floor * 4, skills: ['ضربه سنگین'],
      drops: [{ material: 'پوست گرگ', chancePct: 70 }] }];
  }
  const count = floor >= 11 ? 3 : 2;
  return Array.from({ length: count }, (_, i) => ({
    id: `tower_r${region}_f${floor}_m${i + 1}`, region, zone: Math.min(6, 1 + Math.floor(floor / 4)),
    kind: 'normal', nameFa: `نگهبان طبقه ${floor}`, level, hp: 50 + level * 8 + floor * 2,
    skills: ['ضربه'], drops: [{ material: i ? 'گیاه سوخته' : 'پوست گرگ', chancePct: 40 }],
  }));
}

function makeRun(player, type, region, opts, extra) {
  const run = {
    version: ADVENTURE_VERSION_V2244, type, region, player,
    companion: opts.companion || null, step: 1,
    totalSteps: type === 'dungeon' ? DUNGEON_WAVES_V2244 : TOWER_FLOORS_V2244,
    state: 'active', battle: null, log: [], rewards: null,
    rng: seededRngV2242(opts.seed ?? 2244), seed: opts.seed ?? 2244,
    ...extra,
  };
  return run;
}
export function startDungeonRunV2244(player, region, dungeonIndex = 1, opts = {}) {
  const dungeon = DUNGEONS_V2244.find((d) => d.region === region && d.index === dungeonIndex);
  if (!dungeon) return Object.freeze({ ok: false, error: 'unknown_dungeon' });
  if (!regionUnlockedV2243(player, region)) return Object.freeze({ ok: false, error: 'region_locked' });
  const run = makeRun(player, 'dungeon', region, opts, { dungeon });
  run.log.push(`وارد ${dungeon.nameFa} شدی؛ ${DUNGEON_WAVES_V2244} موج در پیش است.`);
  return Object.freeze({ ok: true, run });
}
export function startTowerRunV2244(player, region, opts = {}) {
  if (!regionUnlockedV2243(player, region)) return Object.freeze({ ok: false, error: 'region_locked' });
  if ((player.towerKeys[region] || 0) < 1) return Object.freeze({ ok: false, error: 'no_tower_key' });
  player.towerKeys[region] -= 1; // one key, one climb
  const run = makeRun(player, 'tower', region, opts, {});
  run.log.push(`با کلید برج وارد برج منطقه ${region} شدی؛ ${TOWER_FLOORS_V2244} طبقه تا باس نهایی.`);
  return Object.freeze({ ok: true, run, keysLeft: player.towerKeys[region] });
}

export function currentBattleV2244(run) {
  if (!run || run.state !== 'active') return null;
  if (!run.battle || run.battle.state !== 'active') {
    run.battle = createBattleV2242(run.player, waveMonsters(run),
      { seed: run.seed + run.step * 131, party: run.companion ? [run.companion] : [] });
    run.battle.log.unshift(run.type === 'dungeon'
      ? `موج ${run.step} از ${run.totalSteps} — ${run.dungeon.nameFa}`
      : `طبقه ${run.step} از ${run.totalSteps} — برج منطقه ${run.region}`);
  }
  return run.battle;
}

function restBetweenSteps(player) {
  const pct = REST_BETWEEN_WAVES_PCT_V2244 / 100;
  player.hp = Math.min(player.maxHp, player.hp + Math.round(player.maxHp * pct));
  player.mana = Math.min(player.maxMana, player.mana + Math.round(player.maxMana * pct));
  player.stamina = Math.min(player.maxStamina, player.stamina + Math.round(player.maxStamina * pct));
}

function completeRun(run) {
  const p = run.player;
  if (run.type === 'dungeon') {
    p.dungeonClears = p.dungeonClears || {};
    const firstClear = !p.dungeonClears[run.dungeon.id];
    p.dungeonClears[run.dungeon.id] = (p.dungeonClears[run.dungeon.id] || 0) + 1;
    const chest = openChestForPlayerV2244(p, run.dungeon.chestTier, run.rng);
    const bonusGold = firstClear ? 250 * run.region : 0;
    p.gold += bonusGold;
    run.rewards = Object.freeze({ chest, firstClear, bonusGold });
    run.log.push(`سیاه‌چال ${run.dungeon.nameFa} کامل شد! ${chest.log}${firstClear ? `، جایزه اولین تکمیل: ${bonusGold} طلا` : ''}`);
  } else {
    p.towerBestFloor = p.towerBestFloor || {};
    p.towerBestFloor[run.region] = TOWER_FLOORS_V2244;
    const chest = openChestForPlayerV2244(p, run.region >= 8 ? 'legendary' : 'epic', run.rng);
    const bonusXp = 400 * run.region;
    gainXpV2242(p, bonusXp);
    run.rewards = Object.freeze({ chest, bonusXp, floors: TOWER_FLOORS_V2244 });
    run.log.push(`برج منطقه ${run.region} تا طبقه ${TOWER_FLOORS_V2244} فتح شد! ${chest.log}، تجربه جایزه +${bonusXp}`);
  }
  run.state = 'completed';
}

export function runActionV2244(run, action, opts = {}) {
  if (!run || run.state !== 'active') return Object.freeze({ ok: false, error: 'run_not_active' });
  const battle = currentBattleV2244(run);
  const result = battleActionV2242(battle, action, opts);
  if (!result.ok) return result;
  if ((action === 'حمله عادی' || action === 'مهارت‌ها') && battle.state === 'active')
    companionStrike(run, battle);
  if (battle.state === 'victory') {
    run.log.push(...battle.log.slice(-2));
    if (run.type === 'tower') {
      run.player.towerBestFloor = run.player.towerBestFloor || {};
      const prev = run.player.towerBestFloor[run.region] || 0;
      if (run.step > prev) run.player.towerBestFloor[run.region] = run.step;
      if (run.step % 5 === 0 && run.step < TOWER_FLOORS_V2244) {
        const checkpointGold = 100 * run.region + run.step * 10;
        run.player.gold += checkpointGold;
        run.log.push(`چک‌پوینت طبقه ${run.step}: +${checkpointGold} طلا.`);
      }
    }
    if (run.step >= run.totalSteps) completeRun(run);
    else { run.step += 1; restBetweenSteps(run.player); run.battle = null; }
  } else if (battle.state === 'defeat' || battle.state === 'retreated') {
    run.state = battle.state === 'defeat' ? 'failed' : 'abandoned';
    run.log.push(run.type === 'dungeon'
      ? `در موج ${run.step} از ${run.dungeon.nameFa} متوقف شدی و به جهان برگشتی.`
      : `در طبقه ${run.step} برج منطقه ${run.region} متوقف شدی و به جهان برگشتی.`);
  }
  return Object.freeze({
    ok: true, runState: run.state, step: run.step, totalSteps: run.totalSteps,
    battleState: battle.state, log: [...run.log], rewards: run.rewards,
  });
}

export function leaveRunV2244(run) {
  if (!run || run.state !== 'active') return Object.freeze({ ok: false, error: 'run_not_active' });
  run.state = 'abandoned';
  run.log.push('با غنیمت‌های به‌دست‌آمده به جهان برگشتی.');
  return Object.freeze({ ok: true, runState: run.state, step: run.step, log: [...run.log] });
}

// Deterministic auto-play used by the audit (and usable for balance tests):
// potion under 35% HP, otherwise alternate menu skill / normal attack.
export function autoFightRunV2244(run, maxActions = 600) {
  let actions = 0;
  while (run.state === 'active' && actions < maxActions) {
    const p = run.player;
    const hasPotion = Object.keys(p.inventory).some((k) => k.includes('معجون جون'));
    let action = 'حمله عادی';
    if (p.hp < p.maxHp * 0.35 && hasPotion) action = 'آیتم';
    else if (actions % 2 === 0 && p.mana >= 4) action = 'مهارت‌ها';
    const r = runActionV2244(run, action, { skillSlot: 1 });
    if (!r.ok) { // fall back to a plain attack once, then stop if still stuck
      const retry = runActionV2244(run, 'حمله عادی');
      if (!retry.ok) break;
    }
    actions += 1;
  }
  return Object.freeze({ state: run.state, step: run.step, actions });
}

export function auditAdventureV2244() {
  // Dungeon: region 1, first dungeon, full 6-wave clear with a companion.
  const hero = createPlayerV2242({ name: 'Eron', level: 10, gold: 500 });
  hero.inventory['معجون جون'] = 5;
  const companion = createCompanionV2244('wolf', 10);
  const started = startDungeonRunV2244(hero, 1, 1, { seed: 42, companion });
  const dungeonResult = autoFightRunV2244(started.run);
  const dungeonOk = started.ok && dungeonResult.state === 'completed'
    && hero.dungeonClears['dungeon_r1_1'] === 1 && started.run.rewards.firstClear === true
    && started.run.rewards.chest.ok;
  const lockedDungeon = startDungeonRunV2244(hero, 5, 1); // level 10 < 41

  // Tower: key consumed, climb, checkpoint gold, best floor recorded.
  const climber = createPlayerV2242({ name: 'Eron', level: 25, gold: 0 });
  climber.inventory['معجون جون'] = 10;
  climber.towerKeys[1] = 1;
  const noKey = startTowerRunV2244(createPlayerV2242({ level: 5 }), 1);
  const towerStart = startTowerRunV2244(climber, 1, { seed: 7, companion: createCompanionV2244('healer', 25) });
  const towerResult = autoFightRunV2244(towerStart.run, 1200);
  const towerOk = towerStart.ok && towerStart.keysLeft === 0 && !noKey.ok
    && towerResult.state === 'completed' && climber.towerBestFloor[1] === TOWER_FLOORS_V2244;

  // Chests: loot lands in backpack, hidden chest opens only once.
  const looter = createPlayerV2242({ level: 5, gold: 0 });
  const chest = openChestForPlayerV2244(looter, 'epic', seededRngV2242(3));
  const hidden1 = openChestForPlayerV2244(looter, 'hidden', seededRngV2242(4));
  const hidden2 = openChestForPlayerV2244(looter, 'hidden', seededRngV2242(5));
  const chestOk = chest.ok && chest.gold > 0 && chest.items.length > 0
    && hidden1.ok && !hidden2.ok && looter.gold > 0;

  const companionStatsOk = STAT_KEYS_V2228.every((k) => k in companion);
  const ok = dungeonOk && !lockedDungeon.ok && towerOk && chestOk && companionStatsOk
    && DUNGEONS_V2244.length === 20 && DUNGEONS_V2244.every((d) => d.waves === 6);
  return Object.freeze({
    ok, version: ADVENTURE_VERSION_V2244, dungeons: DUNGEONS_V2244.length,
    dungeon: dungeonResult, tower: towerResult, chestGold: chest.gold,
    heroGold: hero.gold, climberLevel: climber.level,
  });
}
