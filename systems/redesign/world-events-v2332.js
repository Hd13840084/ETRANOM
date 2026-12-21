// ETRANOM V2332 — World event schedule (live, deterministic).
// World boss every 4 hours, guild war twice a week, arena season weekly,
// seasonal event rotating monthly — same schedule for every player with no
// server clock needed, shown in the live panel with a Tehran countdown.
// Contribution rewards split by share with a floor so small helpers still
// get paid (Avalim-style group life, ETRANOM rules).
export const WORLD_EVENTS_VERSION_V2332 = '2332.0.0';

export const WORLD_EVENTS_V2332 = Object.freeze([
  { id: 'world_boss', fa: 'باس جهانی', minLevel: 20, everyHours: 4, durationMin: 45 },
  { id: 'guild_war', fa: 'جنگ انجمن', minLevel: 15, everyHours: 84, durationMin: 120 },
  { id: 'arena_season', fa: 'فصل میدان نبرد', minLevel: 10, everyHours: 168, durationMin: 10080 },
  { id: 'seasonal', fa: 'رویداد فصلی خاکستر', minLevel: 1, everyHours: 720, durationMin: 20160 },
].map(Object.freeze));

const HOUR = 3600000;

// Next start (epoch ms) strictly after `now`, aligned to epoch multiples so
// every client agrees without a server.
export function nextStartV2332(eventId, now = Date.now()) {
  const e = WORLD_EVENTS_V2332.find((x) => x.id === eventId);
  if (!e) return null;
  const period = e.everyHours * HOUR;
  return (Math.floor(Number(now) / period) + 1) * period;
}

export function isLiveV2332(eventId, now = Date.now()) {
  const e = WORLD_EVENTS_V2332.find((x) => x.id === eventId);
  if (!e) return false;
  const period = e.everyHours * HOUR;
  const into = Number(now) % period;
  return into < e.durationMin * 60000;
}

export function scheduleForV2332(player, now = Date.now()) {
  return Object.freeze(WORLD_EVENTS_V2332.map((e) => Object.freeze({
    id: e.id, fa: e.fa, minLevel: e.minLevel,
    locked: (player?.level || 1) < e.minLevel,
    live: isLiveV2332(e.id, now),
    nextStart: nextStartV2332(e.id, now),
    minutesUntil: Math.max(0, Math.round((nextStartV2332(e.id, now) - Number(now)) / 60000)),
  })).sort((a, b) => a.minutesUntil - b.minutesUntil));
}

// Split a reward pool by contribution share; everyone who helped gets at
// least 5% of an equal share, total never exceeds the pool.
export function splitContributionV2332(pool, contributions) {
  const entries = Object.entries(contributions || {}).filter(([, v]) => Number(v) > 0);
  if (!entries.length || !(pool > 0)) return Object.freeze({});
  const total = entries.reduce((s, [, v]) => s + Number(v), 0);
  const floorShare = Math.floor((pool / entries.length) * 0.05);
  const out = {};
  let paid = 0;
  for (const [id, v] of entries) {
    out[id] = Math.max(floorShare, Math.floor(pool * (Number(v) / total)));
    paid += out[id];
  }
  if (paid > pool) { // trim the largest share, never below the floor
    const top = entries.sort((a, b) => out[b[0]] - out[a[0]])[0][0];
    out[top] = Math.max(floorShare, out[top] - (paid - pool));
  }
  return Object.freeze(out);
}

export function formatCountdownFaV2332(minutes) {
  const m = Math.max(0, Math.floor(Number(minutes) || 0));
  if (m < 60) return `${m} دقیقه`;
  if (m < 1440) return `${Math.floor(m / 60)} ساعت و ${m % 60} دقیقه`;
  return `${Math.floor(m / 1440)} روز و ${Math.floor((m % 1440) / 60)} ساعت`;
}

export function auditWorldEventsV2332() {
  const checks = [];
  const ok = (name, cond) => checks.push({ name, ok: !!cond });
  const now = Date.UTC(2026, 11, 21, 17, 30);
  ok('4 world events', WORLD_EVENTS_V2332.length === 4);
  ok('world boss next start within 4h', nextStartV2332('world_boss', now) - now <= 4 * HOUR && nextStartV2332('world_boss', now) > now);
  ok('schedule sorted by soonest', (() => { const s = scheduleForV2332({ level: 50 }, now); return s.every((e, i) => i === 0 || s[i - 1].minutesUntil <= e.minutesUntil); })());
  ok('level locks respected', scheduleForV2332({ level: 1 }, now).find((e) => e.id === 'world_boss').locked === true);
  ok('live window works', isLiveV2332('world_boss', 10 * 60000) === true && isLiveV2332('world_boss', 2 * HOUR) === false);
  const split = splitContributionV2332(1000, { a: 90, b: 9, c: 1 });
  ok('contribution split pays everyone, within pool',
    split.a > split.b && split.b >= split.c && split.c > 0 && split.a + split.b + split.c <= 1000);
  ok('empty contribution -> empty split', Object.keys(splitContributionV2332(1000, {})).length === 0);
  ok('countdown formats fa', formatCountdownFaV2332(90).includes('ساعت') && formatCountdownFaV2332(2000).includes('روز'));
  ok('unknown event -> null/false', nextStartV2332('nope', now) === null && isLiveV2332('nope', now) === false);
  return Object.freeze({ ok: checks.every((c) => c.ok), version: WORLD_EVENTS_VERSION_V2332, checks: Object.freeze(checks) });
}
