import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-echo-duel-v206.sql', import.meta.url), 'utf8');
const info = readFileSync(new URL('../info/ECHO-DUEL-FA.md', import.meta.url), 'utf8');

assert.ok(html.includes("const BUILD='2026-12-23-ground-contact-v207'"), 'build v206');
assert.ok(html.includes('content="2026-12-23-ground-contact-v207"'), 'meta build v206');
assert.equal([...html.matchAll(/<button class="qb"/g)].length, 4, 'no extra HUD buttons');

// Distinct ETRANOM identity: echo duel, echo strike, ash resonance shield,
// stances, echo rating + flame streak — not a generic duel copy.
for (const k of ['نبرد پژواک', 'آرنای پژواک', 'پژواک ضربه', 'سپر طنین',
  'امتیاز پژواک', 'زنجیره شعله', 'نردبان پژواک', 'مالیات خاکستر', 'showEcho'])
  assert.ok(html.includes(k), 'client section ' + k);
assert.ok(html.includes('onclick="showEcho()"'), 'echo reachable from menu / PvP hall');
assert.ok(html.includes('نبرد تمرینی'), 'training battle kept in PvP hall');

const rpcs = ['etranom_v206_create', 'etranom_v206_accept', 'etranom_v206_decline',
  'etranom_v206_cancel', 'etranom_v206_list'];
for (const r of rpcs) {
  assert.ok(html.includes(r), 'client calls ' + r);
  assert.ok(sql.includes('create or replace function public.' + r), 'sql defines ' + r);
  assert.ok(sql.includes('grant execute on function public.' + r), 'grant ' + r);
  assert.ok(sql.includes('revoke all on function public.' + r), 'revoke anon ' + r);
}

// Server rules: escrow, 48h expiry + refund, echo strike every 3rd round,
// ash-bond shield capped 30, 5% ash tax, Elo-like rating, stance set.
for (const k of ['etranom_echo_duels_v206', "interval '48 hours'",
  'rnd % 3 = 0', 'least(30,', 'floor(pot * 0.05)', 'echoRating', 'echoStreak',
  "'flame','stone','echo'", 'enable row level security',
  'revoke all on public.etranom_echo_duels_v206 from anon, authenticated',
  'etranom_v203_adjust', 'security definer'])
  assert.ok(sql.includes(k), 'sql rule ' + k);

// No death/XP penalty in echo duel; wager bounds; self-duel blocked.
assert.ok(!sql.includes('xpLoss'), 'no xp loss in echo duel');
assert.ok(sql.includes('p_wager > 100000'), 'wager cap');
assert.ok(sql.includes('self duel'), 'self duel blocked');
assert.ok(info.includes('نبرد پژواک'), 'info doc');
console.log('echo-duel-v206 ok');
