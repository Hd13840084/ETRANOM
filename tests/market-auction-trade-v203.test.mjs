import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-market-auction-trade-v203.sql', import.meta.url), 'utf8');
const info = readFileSync(new URL('../info/MARKET-AUCTION-TRADE-FA.md', import.meta.url), 'utf8');

assert.ok(html.includes("const BUILD='2026-12-23-market-auction-trade-v203'"), 'build v203');
assert.ok(html.includes('content="2026-12-23-market-auction-trade-v203"'), 'meta build v203');
assert.equal([...html.matchAll(/<button class="qb"/g)].length, 4, 'no extra HUD buttons');

// ETRANOM identity, not a generic copy: names + ash-bond mechanic in UI.
for (const k of ['بازار خاکستر رن', 'حراج شعله', 'پیمان معامله', 'پیوند خاکستر',
  'فروش من', 'بازار بازیکنان', 'تاریخچه', 'تکه روح', 'showMarket'])
  assert.ok(html.includes(k), 'client section ' + k);
assert.ok(html.includes("showMarket('market')") || html.includes('showMarket()'),
  'market reachable from Ren service / menu row');

// Every client RPC exists in SQL and vice versa for player RPCs.
const rpcs = ['etranom_v203_market_list', 'etranom_v203_market_cancel',
  'etranom_v203_market_buy', 'etranom_v203_auction_create',
  'etranom_v203_auction_bid', 'etranom_v203_auction_settle',
  'etranom_v203_trade_create', 'etranom_v203_trade_respond',
  'etranom_v203_trade_cancel', 'etranom_v203_my_trades'];
for (const r of rpcs) {
  assert.ok(html.includes(r), 'client calls ' + r);
  assert.ok(sql.includes('create or replace function public.' + r), 'sql defines ' + r);
}

// Whitelist: skin, pot, r1..r10 with REGION_LOOT names; shard never tradable.
for (const name of ['پوست خاکستر', 'معجون جان', 'زغال روح', 'نی مه‌آلود', 'خز یخی',
  'نیش عقرب شن', 'تراشه کریستال بنفش', 'سنگ گدازه', 'استخوان گورستان',
  'صدف طوفان', 'پر ابر', 'تراشه ابسیدین'])
  assert.ok(sql.includes(name), 'whitelist name ' + name);
assert.ok(!/when 'shard'/.test(sql), 'soul shard not in whitelist');

// Ash-bond fee ladder + bond grants, escrow, expiry rules.
for (const k of ['ashBond', 'when p_bond >= 75 then 0.02', 'when p_bond >= 30 then 0.03',
  'when p_bond >= 10 then 0.04', 'else 0.05',
  "interval '7 days'", "interval '24 hours'", 'make_interval(hours => p_hours)',
  'etranom_auction_bids_v203', 'add column if not exists item_key',
  'add column if not exists ends_at', 'add column if not exists highest_bidder',
  'add column if not exists current_bid', 'for update', 'security definer',
  'set search_path = public', 'auth.uid()'])
  assert.ok(sql.includes(k), 'sql mechanic ' + k);
assert.ok(sql.trimStart().includes('begin;') || sql.includes('\nbegin;'), 'transaction wrapped');
assert.ok(sql.trimEnd().endsWith('commit;'), 'transaction committed');

// RLS + grants: authenticated reads, RPC-only writes, no anon anywhere.
for (const k of ['enable row level security', 'for select to authenticated',
  'revoke insert, update, delete', 'grant select on', 'to authenticated'])
  assert.ok(sql.includes(k), 'rls/grant ' + k);
assert.ok(!/grant[^;]*to anon/.test(sql), 'no grant to anon');
assert.ok(!/grant execute[^;]*to public/.test(sql), 'no execute grant to public');

// Info doc is honest about execution state.
assert.ok(info.includes('پیوند خاکستر') && info.includes('هنوز نه'),
  'info doc: mechanic + SQL not yet executed');
console.log('market-auction-trade-v203 ok: ash market, flame auction, trade pact, ash-bond fee ladder');
