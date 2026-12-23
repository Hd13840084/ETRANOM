-- ETRANOM v204: اصلاح اسکیمای بازار خاکستر و پیمان معامله
-- (market/trade schema fix; flame auction from v203 works live, untouched here)
--
-- Root cause: v203 assumed a market/trade schema that does not exist live,
-- so market list/buy and trade respond failed (e.g. "column
-- market_listings.item_key does not exist"). Real live schema:
--   market_listings(id,seller_id,item_id text NOT NULL,
--                   item_snapshot jsonb NOT NULL,quantity,
--                   unit_price bigint NOT NULL,
--                   status check(active,sold,cancelled,expired),
--                   created_at,expires_at,buyer_id,sold_at)
--   market_transactions(id,listing_id,seller_id,buyer_id,item_id,
--                       item_snapshot,quantity,unit_price,total_paid,
--                       transaction_type check(sale,expiry_return,
--                       cancel_return),created_at)
--                       -- seller_net may or may not exist in the live variant
--   player_trade_offers(id,proposer_id,receiver_id,proposer_assets,
--                       receiver_assets,
--                       status check(pending,accepted,rejected,cancelled,
--                       expired),created_at,responded_at)
--                       -- no expires_at/updated_at; v203 rejection value invalid
--
-- Fix, additive only (never drop/alter existing data):
--   1. add the columns v203 assumed, if missing, and backfill them from the
--      real columns so legacy rows read correctly;
--   2. replace the v203 market/trade functions (same names/signatures) so
--      every insert fills BOTH the real fields and the added fields, reads
--      coalesce legacy rows, and trade rejection uses status 'rejected'.
-- Ash-bond fee ladder, escrow, soul-shard bound and Persian errors are kept
-- exactly as v203 (helpers etranom_v203_adjust/fee/item_name/... from v203
-- must already exist: run this AFTER etranom-market-auction-trade-v203.sql).
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent, one transaction.

begin;

-- ---------------------------------------------------------------------------
-- 1. Additive columns. Defaults keep plain inserts working; nothing is
--    dropped or retyped, so existing rows and the auction stay intact.
-- ---------------------------------------------------------------------------
alter table public.market_listings
  add column if not exists item_key text,
  add column if not exists item_name text,
  add column if not exists price bigint,
  add column if not exists buyer_id uuid,
  add column if not exists sold_at timestamptz,
  add column if not exists expires_at timestamptz
    default now() + interval '7 days';

alter table public.market_transactions
  add column if not exists item_key text,
  add column if not exists item_name text,
  add column if not exists total_price bigint,
  add column if not exists seller_net bigint,
  add column if not exists item_id text,
  add column if not exists item_snapshot jsonb default '{}'::jsonb,
  add column if not exists total_paid bigint,
  add column if not exists transaction_type text default 'sale';

alter table public.player_trade_offers
  add column if not exists expires_at timestamptz
    default now() + interval '24 hours',
  add column if not exists updated_at timestamptz default now();

-- Backfill from the real columns (columns added above, so every reference
-- below compiles on any live variant). Legacy rows become fully readable.
update public.market_listings
   set item_key = coalesce(item_key, item_id),
       item_name = coalesce(item_name,
                     public.etranom_v203_item_name(coalesce(item_key, item_id))),
       price = coalesce(price, unit_price)
 where item_key is null or item_name is null or price is null;

update public.market_transactions
   set item_key = coalesce(item_key, item_id),
       item_id = coalesce(item_id, item_key),
       item_name = coalesce(item_name,
                     public.etranom_v203_item_name(coalesce(item_key, item_id))),
       total_price = coalesce(total_price, total_paid),
       total_paid = coalesce(total_paid, total_price),
       seller_net = coalesce(seller_net, total_paid, total_price),
       transaction_type = coalesce(transaction_type, 'sale'),
       item_snapshot = coalesce(item_snapshot,
         jsonb_build_object('item_key', coalesce(item_key, item_id),
                            'quantity', quantity))
 where item_key is null or item_id is null or item_name is null
    or total_price is null or total_paid is null or seller_net is null
    or transaction_type is null or item_snapshot is null;

-- Pending pacts without an expiry get a fresh 24h window, never instant death.
update public.player_trade_offers
   set expires_at = coalesce(expires_at, now() + interval '24 hours'),
       updated_at = coalesce(updated_at, created_at, now())
 where expires_at is null or updated_at is null;

-- ---------------------------------------------------------------------------
-- 2. بازار خاکستر رن (market): same signatures as v203, inserts now fill the
--    real fields (item_id/item_snapshot/unit_price) AND the added fields
--    (item_key/item_name/price). 7-day listings, escrow, ash-bond fee ladder.
-- ---------------------------------------------------------------------------
create or replace function public.etranom_v203_market_list(
  p_item_key text, p_quantity integer, p_price bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid(); lid uuid; st jsonb;
        v_name text := public.etranom_v203_item_name(p_item_key);
begin
  if v_name is null then
    raise exception 'این کالا در بازار خاکستر معامله نمی‌شود؛ تکه روح به روح قهرمان بسته است. (item not tradable)';
  end if;
  perform public.etranom_v203_check_amounts(p_quantity, p_price);
  st := public.etranom_v203_adjust(uid, p_item_key, -p_quantity, 0, 0);
  insert into public.market_listings
    (seller_id, item_id, item_snapshot, quantity, unit_price,
     item_key, item_name, price, status, expires_at)
  values (uid, p_item_key,
          jsonb_build_object('item_key', p_item_key, 'item_name', v_name,
                             'quantity', p_quantity),
          p_quantity, p_price,
          p_item_key, v_name, p_price, 'active', now() + interval '7 days')
  returning id into lid;
  return jsonb_build_object('success', true, 'listing_id', lid, 'state', st);
end $$;

create or replace function public.etranom_v203_market_cancel(p_listing_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        l public.market_listings%rowtype; st jsonb; v_item text;
begin
  select * into l from public.market_listings where id = p_listing_id for update;
  v_item := coalesce(l.item_key, l.item_id);
  if not found or l.seller_id <> uid or l.status <> 'active'
     or public.etranom_v203_item_name(v_item) is null then
    raise exception 'این آگهی برای پس گرفتن در دسترس نیست. (listing unavailable)';
  end if;
  st := public.etranom_v203_adjust(uid, v_item, l.quantity, 0, 0);
  update public.market_listings set status = 'cancelled' where id = l.id;
  return jsonb_build_object('success', true, 'state', st);
end $$;

create or replace function public.etranom_v203_market_buy(p_listing_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        l public.market_listings%rowtype;
        v_item text; v_unit bigint; v_total bigint; v_fee bigint;
        v_seller_net bigint; seller_bond bigint; st jsonb;
begin
  select * into l from public.market_listings where id = p_listing_id for update;
  v_item := coalesce(l.item_key, l.item_id);
  v_unit := coalesce(l.price, l.unit_price);
  if not found or l.status <> 'active' or l.expires_at <= now()
     or v_unit is null or v_unit < 1
     or public.etranom_v203_item_name(v_item) is null then
    raise exception 'این آگهی دیگر در دسترس نیست. (listing unavailable)';
  end if;
  if l.seller_id = uid then
    raise exception 'آگهی خودت را نمی‌توانی بخری؛ از «فروش من» پسش بگیر. (own listing)';
  end if;
  v_total := v_unit * l.quantity;
  perform 1 from public.game_saves
   where user_id in (uid, l.seller_id) order by user_id for update;
  select public.etranom_v203_field(save_data, 'ashBond') into seller_bond
    from public.game_saves where user_id = l.seller_id;
  if seller_bond is null then
    raise exception 'ذخیره فروشنده پیدا نشد. (seller save missing)';
  end if;
  v_fee := public.etranom_v203_fee(seller_bond, v_total);
  v_seller_net := v_total - v_fee;
  -- Buyer pays and receives; seller receives net. Both gain +1 ash-bond.
  st := public.etranom_v203_adjust(uid, v_item, l.quantity, -v_total, 1);
  perform public.etranom_v203_adjust(l.seller_id, null, 0, v_seller_net, 1);
  update public.market_listings
     set status = 'sold', buyer_id = uid, sold_at = now() where id = l.id;
  insert into public.market_transactions
    (listing_id, seller_id, buyer_id, item_id, item_snapshot, quantity,
     unit_price, total_paid, transaction_type,
     item_key, item_name, total_price, seller_net)
  values (l.id, l.seller_id, uid, v_item,
          coalesce(l.item_snapshot,
            jsonb_build_object('item_key', v_item,
              'item_name', public.etranom_v203_item_name(v_item),
              'quantity', l.quantity)),
          l.quantity, v_unit, v_total, 'sale',
          v_item, coalesce(l.item_name, public.etranom_v203_item_name(v_item)),
          v_total, v_seller_net);
  return jsonb_build_object('success', true, 'total', v_total, 'fee', v_fee,
                            'state', st);
end $$;

-- ---------------------------------------------------------------------------
-- 3. پیمان معامله (trade pact): same signatures as v203, rejection status is
--    the real 'rejected' (never the invalid v203 value), responded_at is
--    stamped on respond/cancel/expire, expiry stays 24h with escrow return.
-- ---------------------------------------------------------------------------
create or replace function public.etranom_v203_expire_trades()
returns integer language plpgsql security definer set search_path = public as $$
declare o public.player_trade_offers%rowtype; n integer := 0;
begin
  for o in select * from public.player_trade_offers
            where status = 'pending' and expires_at <= now() for update loop
    -- Legacy offers with unknown assets expire without a return, never block.
    if public.etranom_v203_item_name(o.proposer_assets ->> 'item_key') is not null
       and coalesce((o.proposer_assets ->> 'quantity')::bigint, 0) > 0 then
      perform public.etranom_v203_adjust(o.proposer_id,
        o.proposer_assets ->> 'item_key',
        (o.proposer_assets ->> 'quantity')::bigint, 0, 0);
    end if;
    update public.player_trade_offers
       set status = 'expired', responded_at = now(), updated_at = now()
     where id = o.id;
    n := n + 1;
  end loop;
  return n;
end $$;

create or replace function public.etranom_v203_trade_create(
  p_hero_name text, p_item_key text, p_quantity integer, p_coins bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        target uuid; matches integer; oid uuid; st jsonb;
begin
  if public.etranom_v203_item_name(p_item_key) is null then
    raise exception 'این کالا در پیمان معامله نمی‌آید؛ تکه روح به روح قهرمان بسته است. (item not tradable)';
  end if;
  perform public.etranom_v203_check_amounts(p_quantity, p_coins);
  select count(*) into matches from public.player_profiles
   where lower(display_name) = lower(trim(coalesce(p_hero_name, '')));
  if matches = 0 then
    raise exception 'قهرمانی با این نام پیدا نشد؛ نام دقیق قهرمان را بنویس. (hero not found)';
  end if;
  if matches > 1 then
    raise exception 'چند قهرمان با این نام هست؛ پیمان ممکن نیست. (ambiguous hero name)';
  end if;
  select user_id into target from public.player_profiles
   where lower(display_name) = lower(trim(p_hero_name));
  if target = uid then
    raise exception 'با خودت پیمان نمی‌توانی ببندی. (self trade)';
  end if;
  st := public.etranom_v203_adjust(uid, p_item_key, -p_quantity, 0, 0);
  insert into public.player_trade_offers
    (proposer_id, receiver_id, proposer_assets, receiver_assets, status,
     expires_at, updated_at)
  values (uid, target,
    jsonb_build_object('item_key', p_item_key,
      'item_name', public.etranom_v203_item_name(p_item_key),
      'quantity', p_quantity),
    jsonb_build_object('coins', p_coins),
    'pending', now() + interval '24 hours', now())
  returning id into oid;
  return jsonb_build_object('success', true, 'offer_id', oid, 'state', st);
end $$;

create or replace function public.etranom_v203_trade_respond(
  p_offer_id uuid, p_accept boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        o public.player_trade_offers%rowtype;
        item text; qty bigint; coins bigint; st jsonb;
begin
  select * into o from public.player_trade_offers where id = p_offer_id for update;
  if not found or o.receiver_id <> uid or o.status <> 'pending' then
    raise exception 'این پیمان برای پاسخ در دسترس نیست. (offer unavailable)';
  end if;
  item := o.proposer_assets ->> 'item_key';
  qty := coalesce((o.proposer_assets ->> 'quantity')::bigint, 0);
  coins := coalesce((o.receiver_assets ->> 'coins')::bigint, 0);
  if o.expires_at <= now() then
    -- Expire inside this call (raising would roll the return back).
    perform public.etranom_v203_adjust(o.proposer_id, item, qty, 0, 0);
    update public.player_trade_offers
       set status = 'expired', responded_at = now(), updated_at = now()
     where id = o.id;
    return jsonb_build_object('success', false, 'expired', true,
      'state', public.etranom_v203_state(uid));
  end if;
  if p_accept then
    perform 1 from public.game_saves
     where user_id in (uid, o.proposer_id) order by user_id for update;
    st := public.etranom_v203_adjust(uid, item, qty, -coins, 1);
    perform public.etranom_v203_adjust(o.proposer_id, null, 0, coins, 1);
    update public.player_trade_offers
       set status = 'accepted', responded_at = now(), updated_at = now()
     where id = o.id;
  else
    perform public.etranom_v203_adjust(o.proposer_id, item, qty, 0, 0);
    update public.player_trade_offers
       set status = 'rejected', responded_at = now(), updated_at = now()
     where id = o.id;
    st := public.etranom_v203_state(uid);
  end if;
  return jsonb_build_object('success', true, 'state', st);
end $$;

create or replace function public.etranom_v203_trade_cancel(p_offer_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        o public.player_trade_offers%rowtype; st jsonb;
begin
  select * into o from public.player_trade_offers where id = p_offer_id for update;
  if not found or o.proposer_id <> uid or o.status <> 'pending' then
    raise exception 'این پیمان برای لغو در دسترس نیست. (offer unavailable)';
  end if;
  st := public.etranom_v203_adjust(uid, o.proposer_assets ->> 'item_key',
    coalesce((o.proposer_assets ->> 'quantity')::bigint, 0), 0, 0);
  update public.player_trade_offers
     set status = 'cancelled', responded_at = now(), updated_at = now()
   where id = o.id;
  return jsonb_build_object('success', true, 'state', st);
end $$;

create or replace function public.etranom_v203_my_trades()
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid(); result jsonb;
begin
  perform public.etranom_v203_expire_trades();
  select jsonb_build_object(
    'incoming', coalesce((select jsonb_agg(x order by x.created_at desc) from (
      select o.id, o.proposer_assets, o.receiver_assets, o.status,
             o.created_at, o.expires_at,
             coalesce(p.display_name, 'قهرمان') as hero_name
        from public.player_trade_offers o
        left join public.player_profiles p on p.user_id = o.proposer_id
       where o.receiver_id = uid and o.status = 'pending'
       order by o.created_at desc limit 30) x), '[]'::jsonb),
    'outgoing', coalesce((select jsonb_agg(x order by x.created_at desc) from (
      select o.id, o.proposer_assets, o.receiver_assets, o.status,
             o.created_at, o.expires_at,
             coalesce(p.display_name, 'قهرمان') as hero_name
        from public.player_trade_offers o
        left join public.player_profiles p on p.user_id = o.receiver_id
       where o.proposer_id = uid and o.status = 'pending'
       order by o.created_at desc limit 30) x), '[]'::jsonb),
    'state', public.etranom_v203_state(uid))
  into result;
  return result;
end $$;

-- ---------------------------------------------------------------------------
-- 4. Grants re-asserted for the replaced functions (RLS policies from v203
--    stay as they are; writes remain RPC-only, reads authenticated-only).
-- ---------------------------------------------------------------------------
revoke all on function public.etranom_v203_expire_trades()
  from public, anon, authenticated;

revoke all on function
  public.etranom_v203_market_list(text, integer, bigint),
  public.etranom_v203_market_cancel(uuid),
  public.etranom_v203_market_buy(uuid),
  public.etranom_v203_trade_create(text, text, integer, bigint),
  public.etranom_v203_trade_respond(uuid, boolean),
  public.etranom_v203_trade_cancel(uuid),
  public.etranom_v203_my_trades()
  from public, anon;
grant execute on function
  public.etranom_v203_market_list(text, integer, bigint),
  public.etranom_v203_market_cancel(uuid),
  public.etranom_v203_market_buy(uuid),
  public.etranom_v203_trade_create(text, text, integer, bigint),
  public.etranom_v203_trade_respond(uuid, boolean),
  public.etranom_v203_trade_cancel(uuid),
  public.etranom_v203_my_trades()
  to authenticated;

commit;
