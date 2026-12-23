import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sql = readFileSync(new URL('../database/etranom-market-trade-fix-v204.sql', import.meta.url), 'utf8');
const info = readFileSync(new URL('../info/MARKET-AUCTION-TRADE-FA.md', import.meta.url), 'utf8');

assert.ok(html.includes("const BUILD='2026-12-23-market-trade-fix-v204'"), 'build v204');
assert.ok(html.includes('content="2026-12-23-market-trade-fix-v204"'), 'meta build v204');
assert.ok(sql.includes('\nbegin;') && sql.trimEnd().endsWith('commit;'),
  'one transaction');

// Additive columns only: the fields v203 assumed, added if missing.
for (const k of [
  'alter table public.market_listings',
  'add column if not exists item_key text',
  'add column if not exists item_name text',
  'add column if not exists price bigint',
  'alter table public.market_transactions',
  'add column if not exists total_price bigint',
  'add column if not exists seller_net bigint',
  'add column if not exists item_id text',
  'add column if not exists item_snapshot jsonb',
  'add column if not exists total_paid bigint',
  'add column if not exists transaction_type text',
  'alter table public.player_trade_offers',
  "add column if not exists expires_at timestamptz\n    default now() + interval '24 hours'",
  'add column if not exists updated_at timestamptz default now()'])
  assert.ok(sql.includes(k), 'added column ' + k);
assert.ok(!/drop column|drop table|alter column/i.test(sql),
  'never drops or retypes existing data');

// Backfill legacy rows from the real columns.
for (const k of ['item_key = coalesce(item_key, item_id)',
  'price = coalesce(price, unit_price)',
  'total_price = coalesce(total_price, total_paid)',
  'total_paid = coalesce(total_paid, total_price)',
  'seller_net = coalesce(seller_net, total_paid, total_price)'])
  assert.ok(sql.includes(k), 'backfill ' + k);

// Market inserts fill BOTH real and added fields; reads coalesce legacy rows.
assert.ok(sql.includes(`insert into public.market_listings
    (seller_id, item_id, item_snapshot, quantity, unit_price,
     item_key, item_name, price, status, expires_at)`), 'listing insert fields');
assert.ok(sql.includes(`insert into public.market_transactions
    (listing_id, seller_id, buyer_id, item_id, item_snapshot, quantity,
     unit_price, total_paid, transaction_type,
     item_key, item_name, total_price, seller_net)`), 'transaction insert fields');
assert.ok(sql.includes("'sale'"), 'real transaction_type value');
assert.ok(sql.includes('coalesce(l.item_key, l.item_id)'), 'read item coalesce');
assert.ok(sql.includes('coalesce(l.price, l.unit_price)'), 'read price coalesce');
assert.ok(sql.includes("set status = 'sold', buyer_id = uid, sold_at = now()"),
  'buy stamps buyer + sold_at');

// Same function names/signatures as v203; auction is not touched.
for (const sig of ['etranom_v203_market_list(\n  p_item_key text, p_quantity integer, p_price bigint)',
  'etranom_v203_market_cancel(p_listing_id uuid)',
  'etranom_v203_market_buy(p_listing_id uuid)',
  'etranom_v203_trade_create(\n  p_hero_name text, p_item_key text, p_quantity integer, p_coins bigint)',
  'etranom_v203_trade_respond(\n  p_offer_id uuid, p_accept boolean)',
  'etranom_v203_trade_cancel(p_offer_id uuid)',
  'etranom_v203_my_trades()', 'etranom_v203_expire_trades()'])
  assert.ok(sql.includes('create or replace function public.' + sig), 'replaced ' + sig);
assert.ok(!/create or replace function public\.etranom_v203_auction/.test(sql),
  'flame auction functions untouched');

// Trade: real status values only, responded_at stamped, 24h expiry kept.
assert.ok(sql.includes("status = 'rejected'"), 'rejected status');
assert.ok(!sql.includes('declined'), "invalid 'declined' status gone");
for (const k of ["status = 'accepted', responded_at = now()",
  "status = 'rejected', responded_at = now()",
  "status = 'cancelled', responded_at = now()",
  "status = 'expired', responded_at = now()",
  "interval '24 hours'", "interval '7 days'"])
  assert.ok(sql.includes(k), 'trade/market rule ' + k);

// Mechanics kept: ash-bond fee ladder via v203 helper, escrow, shard bound.
for (const k of ['public.etranom_v203_fee(seller_bond, v_total)',
  'public.etranom_v203_adjust(uid, v_item, l.quantity, -v_total, 1)',
  'public.etranom_v203_adjust(l.seller_id, null, 0, v_seller_net, 1)',
  'تکه روح به روح قهرمان بسته است', 'security definer',
  'set search_path = public', 'for update'])
  assert.ok(sql.includes(k), 'mechanic ' + k);
assert.ok(!/when 'shard'/.test(sql), 'soul shard still not tradable');

// Grants re-asserted for replaced functions; nothing for anon/public.
for (const k of ['revoke all on function',
  'grant execute on function', 'to authenticated'])
  assert.ok(sql.includes(k), 'grant ' + k);
assert.ok(!/grant[^;]*to anon/.test(sql), 'no grant to anon');
assert.ok(!/grant execute[^;]*to public/.test(sql), 'no execute grant to public');

// Client: selects carry real+added columns, display coalesces legacy rows.
for (const k of [
  "select('id,seller_id,item_key,item_id,item_name,quantity,price,unit_price,status,expires_at')",
  'unit=+r.price||+r.unit_price||0',
  'mktName(r.item_key||r.item_id)',
  "select('id,seller_id,buyer_id,item_key,item_id,item_name,quantity,unit_price,total_price,total_paid,seller_net,created_at')",
  'fa(r.total_price||r.total_paid)'])
  assert.ok(html.includes(k), 'client fallback ' + k);

// Info doc records the real schema and the honest execution state.
for (const k of ['v204', 'item_snapshot', 'unit_price', 'rejected', 'هنوز نه'])
  assert.ok(info.includes(k), 'info doc ' + k);
console.log('market-trade-fix-v204 ok: real schema fields, rejected status, legacy coalesce');
