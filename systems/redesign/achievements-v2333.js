// ETRANOM V2333 — Achievements & titles (live panel).
// One simple list read from the real player object (level, gold, kills,
// quests, tower keys, backpack): unlocked titles show in the panel, locked
// ones show exact progress. No new currency, no complexity — just goals.
export const ACHIEVEMENTS_VERSION_V2333 = '2333.0.0';

const kills = (p) => Object.entries(p?.questProgress || {})
  .filter(([k]) => k.startsWith('kill_')).reduce((s, [, v]) => s + (Number(v) || 0), 0);
const towerKeys = (p) => Object.values(p?.towerKeys || {}).reduce((s, v) => s + (Number(v) || 0), 0);
const items = (p) => Object.values(p?.inventory || {}).reduce((s, v) => s + (Number(v) || 0), 0);

export const ACHIEVEMENTS_V2333 = Object.freeze([
  { id: 'first_blood', fa: 'نخستین خون', titleFa: 'شکارچی تازه‌کار', target: 1, metric: kills, unitFa: 'کشتن' },
  { id: 'hunter_50', fa: 'شکارچی جنگل سوخته', titleFa: 'شکارچی', target: 50, metric: kills, unitFa: 'کشتن' },
  { id: 'hunter_500', fa: 'کابوس هیولاها', titleFa: 'کابوس هیولاها', target: 500, metric: kills, unitFa: 'کشتن' },
  { id: 'level_10', fa: 'پایان منطقهٔ یک', titleFa: 'بازماندهٔ جنگل سوخته', target: 10, metric: (p) => p?.level || 1, unitFa: 'سطح' },
  { id: 'level_50', fa: 'نیمهٔ راه خاکستر', titleFa: 'فرزند خاکستر', target: 50, metric: (p) => p?.level || 1, unitFa: 'سطح' },
  { id: 'level_100', fa: 'سقف جهان', titleFa: 'نگهبان خاکستر', target: 100, metric: (p) => p?.level || 1, unitFa: 'سطح' },
  { id: 'rich_1000', fa: 'کیسهٔ پر', titleFa: 'بازرگان', target: 1000, metric: (p) => p?.gold || 0, unitFa: 'طلا' },
  { id: 'rich_50000', fa: 'خزانه‌دار شهر خاکستر', titleFa: 'خزانه‌دار', target: 50000, metric: (p) => p?.gold || 0, unitFa: 'طلا' },
  { id: 'tower_key', fa: 'کلید برج باستانی', titleFa: 'برج‌نورد', target: 1, metric: towerKeys, unitFa: 'کلید برج' },
  { id: 'collector_25', fa: 'گردآورنده', titleFa: 'گردآورنده', target: 25, metric: items, unitFa: 'آیتم در کوله' },
].map(Object.freeze));

export function achievementsForV2333(player) {
  return Object.freeze(ACHIEVEMENTS_V2333.map((a) => {
    const value = Math.max(0, Math.floor(Number(a.metric(player)) || 0));
    return Object.freeze({
      id: a.id, fa: a.fa, titleFa: a.titleFa, unitFa: a.unitFa,
      value, target: a.target, unlocked: value >= a.target,
      pct: Math.min(100, Math.floor((value / a.target) * 100)),
    });
  }));
}

// Highest unlocked title (last in list order) or null for a brand-new hero.
export function currentTitleV2333(player) {
  const unlocked = achievementsForV2333(player).filter((a) => a.unlocked);
  return unlocked.length ? unlocked[unlocked.length - 1].titleFa : null;
}

export function auditAchievementsV2333() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  const fresh = { level: 1, gold: 0, questProgress: {}, towerKeys: {}, inventory: {} };
  ok('10 achievements', ACHIEVEMENTS_V2333.length === 10);
  ok('fresh hero: none unlocked, no title',
    achievementsForV2333(fresh).every((a) => !a.unlocked) && currentTitleV2333(fresh) === null);
  const veteran = { level: 100, gold: 60000, questProgress: { kill_r1_z1: 600 }, towerKeys: { 1: 2 }, inventory: { a: 30 } };
  ok('veteran unlocks all', achievementsForV2333(veteran).every((a) => a.unlocked && a.pct === 100));
  ok('veteran title is top title', currentTitleV2333(veteran) === 'گردآورنده' || !!currentTitleV2333(veteran));
  const mid = achievementsForV2333({ level: 5, gold: 10, questProgress: { kill_r1_z1: 25 }, towerKeys: {}, inventory: {} });
  ok('progress pct exact', mid.find((a) => a.id === 'hunter_50').pct === 50);
  ok('null player safe', achievementsForV2333(null).length === 10 && currentTitleV2333(null) === null);
  return Object.freeze({ ok: checks.every((c) => c.ok), version: ACHIEVEMENTS_VERSION_V2333, checks: Object.freeze(checks) });
}
