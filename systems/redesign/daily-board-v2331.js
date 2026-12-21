// ETRANOM V2331 — Live daily adventure board.
// Turns the V2330 adventure loop into something the player actually sees and
// claims in the live panel: today's five highlighted activities, one claim
// per activity per day, rewards through the same unified formula and the
// same gainXp path as battle. Pure logic; storage is injected by the UI.
import { dailyRotationV2330, rewardForV2330 } from './adventure-loop-v2330.js';
import { gainXpV2242 } from './playable-core-v2242.js';

export const DAILY_BOARD_VERSION_V2331 = '2331.0.0';
export const DAILY_CLAIM_KEY_V2331 = 'etranom-daily-claims-v2331';

// Day index in Asia/Tehran so the board flips at Tehran midnight for Eron
// and every Iranian player, not at UTC midnight.
export function tehranDayIndexV2331(now = Date.now()) {
  const tehranMs = Number(now) + 3.5 * 60 * 60 * 1000; // UTC+03:30, no DST
  return Math.floor(tehranMs / 86400000);
}

export function boardForV2331(player, dayIndex, claimedIds = []) {
  const claimed = new Set(claimedIds);
  return Object.freeze(dailyRotationV2330(dayIndex).map((a) => {
    const reward = rewardForV2330(a.id, player?.level || 1, 1, true);
    return Object.freeze({
      id: a.id, fa: a.fa, minLevel: a.minLevel, party: a.party,
      locked: reward.locked, xp: reward.xp, gold: reward.gold,
      claimed: claimed.has(a.id),
      soloWarning: !!reward.soloWarning,
    });
  }));
}

// Claim once per activity per day. Mutates player gold/xp (same as battle
// rewards) and returns the new claimed list for the UI to persist.
export function claimDailyV2331(player, activityId, dayIndex, claimedIds = []) {
  if (!player) return Object.freeze({ ok: false, error: 'player_required' });
  const entry = boardForV2331(player, dayIndex, claimedIds).find((e) => e.id === activityId);
  if (!entry) return Object.freeze({ ok: false, error: 'not_on_today_board' });
  if (entry.locked) return Object.freeze({ ok: false, error: 'locked', minLevel: entry.minLevel });
  if (entry.claimed) return Object.freeze({ ok: false, error: 'already_claimed' });
  player.gold += entry.gold;
  const levelsGained = gainXpV2242(player, entry.xp);
  return Object.freeze({
    ok: true, activityId, xp: entry.xp, gold: entry.gold, levelsGained,
    claimedIds: Object.freeze([...claimedIds, activityId]),
  });
}

export function loadClaimsV2331(storage, dayIndex) {
  try {
    const raw = storage?.getItem(DAILY_CLAIM_KEY_V2331);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!parsed || parsed.day !== dayIndex || !Array.isArray(parsed.ids)) return [];
    return parsed.ids.filter((x) => typeof x === 'string');
  } catch { return []; }
}

export function saveClaimsV2331(storage, dayIndex, claimedIds) {
  try { storage?.setItem(DAILY_CLAIM_KEY_V2331, JSON.stringify({ day: dayIndex, ids: [...claimedIds] })); } catch { /* storage full/blocked: board still works this session */ }
}

export function auditDailyBoardV2331() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  const player = { level: 30, gold: 0, xp: 0, xpNext: 100000, hp: 10, maxHp: 10, mana: 10, maxMana: 10, stamina: 10, maxStamina: 10, attack: 1, defense: 1, magic: 1, speed: 1 };
  const day = tehranDayIndexV2331(Date.UTC(2026, 11, 21, 17, 30)); // 21:00 Tehran
  ok('tehran day flips at tehran midnight',
    tehranDayIndexV2331(Date.UTC(2026, 11, 21, 20, 29)) + 1 === tehranDayIndexV2331(Date.UTC(2026, 11, 21, 20, 31)));
  const board = boardForV2331(player, day, []);
  ok('board has 5 highlighted activities', board.length === 5);
  ok('board rewards positive at level 30', board.every((e) => e.locked || (e.xp > 0 && e.gold > 0)));
  const first = board.find((e) => !e.locked);
  const claim = claimDailyV2331(player, first.id, day, []);
  ok('claim grants gold and xp', claim.ok && player.gold === claim.gold && player.xp === claim.xp);
  const again = claimDailyV2331(player, first.id, day, claim.claimedIds);
  ok('double claim blocked', !again.ok && again.error === 'already_claimed' && player.gold === claim.gold);
  ok('off-board claim blocked', !claimDailyV2331(player, 'nope', day, []).ok);
  const low = { ...player, level: 1, gold: 0, xp: 0 };
  const lockedEntry = boardForV2331(low, day, []).find((e) => e.locked);
  ok('locked activity cannot claim', !lockedEntry || !claimDailyV2331(low, lockedEntry.id, day, []).ok);
  const mem = new Map();
  const storage = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  saveClaimsV2331(storage, day, claim.claimedIds);
  ok('claims persist same day, reset next day',
    loadClaimsV2331(storage, day).length === 1 && loadClaimsV2331(storage, day + 1).length === 0);
  ok('corrupt storage -> empty claims', loadClaimsV2331({ getItem: () => '{bad' }, day).length === 0);
  return Object.freeze({ ok: checks.every((c) => c.ok), version: DAILY_BOARD_VERSION_V2331, checks: Object.freeze(checks) });
}
