// ETRANOM V2330 — Unified adventure loop.
// One simple daily/weekly loop over every activity (dungeon, tower, world
// boss, guild war, arena, market, crafting, chests, companions, housing,
// events, hidden places) so the game is rich but never complex: every day
// five activities are highlighted, every week seven, and rewards use the
// same level scaling for solo and party play. Pure logic, no DOM, no
// network; the live UI reads it from window.ETRANOM_ADVENTURE_LOOP_V2330.
// World/movement stays isometric; battle stays the text card frame — this
// module only decides WHAT to play today and WHAT it pays.

export const ADVENTURE_LOOP_VERSION_V2330 = '2330.0.0';

export const ACTIVITIES_V2330 = Object.freeze([
  { id: 'dungeon', fa: 'سیاه‌چال شش‌موجی', minLevel: 4, party: true, baseXp: 120, baseGold: 60 },
  { id: 'tower', fa: 'برج باستانی بیست‌طبقه', minLevel: 10, party: true, baseXp: 160, baseGold: 80 },
  { id: 'world_boss', fa: 'باس جهانی', minLevel: 20, party: true, baseXp: 300, baseGold: 200 },
  { id: 'guild_war', fa: 'جنگ انجمن', minLevel: 15, party: true, baseXp: 200, baseGold: 120 },
  { id: 'arena', fa: 'میدان نبرد', minLevel: 10, party: false, baseXp: 100, baseGold: 70 },
  { id: 'hunt', fa: 'شکار منطقهٔ خطرناک', minLevel: 1, party: false, baseXp: 80, baseGold: 40 },
  { id: 'daily_quest', fa: 'مأموریت روزانه', minLevel: 1, party: false, baseXp: 90, baseGold: 55 },
  { id: 'chest', fa: 'صندوق گنج', minLevel: 1, party: false, baseXp: 30, baseGold: 90 },
  { id: 'crafting', fa: 'ساخت‌وساز و کیمیاگری', minLevel: 1, party: false, baseXp: 50, baseGold: 45 },
  { id: 'market', fa: 'بازار بازیکنان', minLevel: 5, party: false, baseXp: 40, baseGold: 80 },
  { id: 'companion', fa: 'همراه و مرکب', minLevel: 8, party: false, baseXp: 70, baseGold: 35 },
  { id: 'housing', fa: 'خانه و قلمرو انجمن', minLevel: 12, party: false, baseXp: 60, baseGold: 50 },
  { id: 'event', fa: 'رویداد فصلی', minLevel: 1, party: true, baseXp: 150, baseGold: 110 },
  { id: 'hidden_place', fa: 'مکان مخفی و مأموریت سری', minLevel: 10, party: false, baseXp: 180, baseGold: 130 },
].map(Object.freeze));

const BY_ID = new Map(ACTIVITIES_V2330.map((a) => [a.id, a]));
const clampLevel = (level) => Math.min(100, Math.max(1, Math.floor(Number(level) || 1)));

// Deterministic rotation: same day index -> same five highlighted activities
// for every player, so guilds can plan together. No randomness, no server.
export function dailyRotationV2330(dayIndex) {
  const day = Math.abs(Math.floor(Number(dayIndex) || 0));
  const out = [];
  for (let i = 0; i < 5; i++) out.push(ACTIVITIES_V2330[(day * 5 + i * 3) % ACTIVITIES_V2330.length]);
  return Object.freeze([...new Map(out.map((a) => [a.id, a])).values()]);
}

export function weeklyRotationV2330(weekIndex) {
  const week = Math.abs(Math.floor(Number(weekIndex) || 0));
  const out = [];
  for (let i = 0; i < 7; i++) out.push(ACTIVITIES_V2330[(week * 7 + i * 2 + 1) % ACTIVITIES_V2330.length]);
  return Object.freeze([...new Map(out.map((a) => [a.id, a])).values()]);
}

// One reward formula for everything: base * (1 + level/20), party bonus
// +10% per extra member capped at +40%, highlighted-today bonus x1.5.
// Bounded and monotonic in level, so balance holds from 1 to 100.
export function rewardForV2330(activityId, level, partySize = 1, highlighted = false) {
  const a = BY_ID.get(activityId);
  if (!a) return null;
  const lv = clampLevel(level);
  if (lv < a.minLevel) return Object.freeze({ locked: true, minLevel: a.minLevel, xp: 0, gold: 0 });
  const party = Math.min(5, Math.max(1, Math.floor(Number(partySize) || 1)));
  const partyBonus = a.party ? 1 + Math.min(0.4, (party - 1) * 0.1) : 1;
  const scale = (1 + lv / 20) * partyBonus * (highlighted ? 1.5 : 1);
  return Object.freeze({
    locked: false,
    xp: Math.round(a.baseXp * scale),
    gold: Math.round(a.baseGold * scale),
    soloWarning: a.party && party === 1 && (a.id === 'world_boss' || a.id === 'guild_war'),
  });
}

// Chest pity: legendary chance grows after 30 dry chests, guaranteed at 50.
// Same rule for every chest tier; counter resets on a legendary drop.
export function chestLegendaryChanceV2330(dryChests) {
  const dry = Math.max(0, Math.floor(Number(dryChests) || 0));
  if (dry >= 50) return 1;
  return Math.min(0.5, 0.02 + Math.max(0, dry - 30) * 0.02);
}

// Stamina: full bar 100 + level, +1 per 2 minutes offline, capped.
export function staminaAfterRestV2330(level, current, minutesAway) {
  const max = 100 + clampLevel(level);
  const cur = Math.min(max, Math.max(0, Number(current) || 0));
  const regen = Math.floor(Math.max(0, Number(minutesAway) || 0) / 2);
  return Object.freeze({ current: Math.min(max, cur + regen), max });
}

export function auditAdventureLoopV2330() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  ok('14 activities, unique ids', ACTIVITIES_V2330.length === 14 && BY_ID.size === 14);
  ok('daily rotation = 5 unique, deterministic',
    dailyRotationV2330(7).length === 5 && dailyRotationV2330(7)[0].id === dailyRotationV2330(7)[0].id);
  ok('weekly rotation = 7 unique', weeklyRotationV2330(3).length === 7);
  ok('rotation covers all activities in 14 days',
    new Set(Array.from({ length: 14 }, (_, d) => dailyRotationV2330(d).map((a) => a.id)).flat()).size === 14);
  let monotonic = true; let bounded = true;
  for (const a of ACTIVITIES_V2330) {
    let prev = -1;
    for (let lv = a.minLevel; lv <= 100; lv++) {
      const r = rewardForV2330(a.id, lv, 5, true);
      if (r.xp < prev) monotonic = false;
      if (r.xp > 5000 || r.gold > 5000) bounded = false;
      prev = r.xp;
    }
  }
  ok('rewards monotonic in level 1-100', monotonic);
  ok('rewards bounded (no economy explosion)', bounded);
  ok('locked below min level', rewardForV2330('world_boss', 5).locked === true);
  ok('party bonus capped at +40%',
    rewardForV2330('dungeon', 50, 5).xp <= Math.round(rewardForV2330('dungeon', 50, 1).xp * 1.41));
  ok('highlighted bonus x1.5', rewardForV2330('hunt', 10, 1, true).xp > rewardForV2330('hunt', 10, 1).xp);
  ok('solo world boss warns', rewardForV2330('world_boss', 50, 1).soloWarning === true);
  ok('chest pity guaranteed at 50', chestLegendaryChanceV2330(50) === 1 && chestLegendaryChanceV2330(0) === 0.02);
  ok('stamina capped at max', staminaAfterRestV2330(100, 0, 100000).current === 200);
  ok('unknown activity -> null', rewardForV2330('nope', 10) === null);
  return Object.freeze({ ok: checks.every((c) => c.ok), version: ADVENTURE_LOOP_VERSION_V2330, checks: Object.freeze(checks) });
}
