-- ETRANOM v203: «بازار خاکستر رن» + «حراج شعله» + «پیمان معامله»
-- Player market, flame auction and trade pact for the ashCityV150 save shape.
-- Only the system IDEA is inspired by generic bot-game markets; the rules are
-- ETRANOM's own: ash-bond (پیوند خاکستر) loyalty points stored server-side in
-- save_data.ashCityV150.ashBond, a seller-bond fee ladder (5% -> 4% at 10
-- bond -> 3% at 30 -> 2% at 75), soul shards bound forever (never tradable),
-- escrow (امانت) on every listing/offer/bid, and atomic Postgres transfers.
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent, one transaction.
-- Until this file is executed the client panel shows an honest error.
--
-- Live schema this targets (verified 2026-12-23):
--   market_listings(id,seller_id,item_key,item_name,quantity,price,status,
--                   created_at,expires_at,buyer_id)  -- price = per-unit price
--   market_transactions(id,listing_id,seller_id,buyer_id,item_key,item_name,
--                       quantity,unit_price,total_price,seller_net,created_at)
--   etranom_auction_listings(id,seller_id,item_name,price,fee,sold,created_at)
--   player_trade_offers(id,proposer_id,receiver_id,proposer_assets,
--                       receiver_assets,status,created_at,expires_at,updated_at)
--   game_saves(user_id,save_data,updated_at)  -- coins/items in ashCityV150
--   player_profiles(user_id,username,display_name,...)

begin;

-- ---------------------------------------------------------------------------
-- Auction columns + bid ledger (new). No FK on auction_id: the live id type
-- of etranom_auction_listings is not re-verified here, so keep it loose.
-- ---------------------------------------------------------------------------
alter table public.etranom_auction_listings
  add column if not exists item_key text,
  add column if not exists quantity integer not null default 1,
  add column if not exists ends_at timestamptz,
  add column if not exists highest_bidder uuid,
  add column if not exists current_bid bigint;

create table if not exists public.etranom_auction_bids_v203 (
  id uuid primary key default gen_random_uuid(),
  auction_id uuid not null,
  bidder_id uuid not null,
  amount bigint not null check (amount > 0),
  created_at timestamptz not null default now()
);
create index if not exists etranom_auction_bids_v203_auction_idx
  on public.etranom_auction_bids_v203 (auction_id, created_at desc);
create index if not exists market_listings_v203_active_idx
  on public.market_listings (status, expires_at, created_at desc);
create index if not exists player_trade_offers_v203_receiver_idx
  on public.player_trade_offers (receiver_id, status, created_at desc);
create index if not exists player_trade_offers_v203_proposer_idx
  on public.player_trade_offers (proposer_id, status, created_at desc);

-- ---------------------------------------------------------------------------
-- Whitelist: skin, pot, loot r1..r10. Names/prices match REGION_LOOT in
-- index.html. 'shard' (تکه روح) is deliberately absent: soul-bound forever.
-- ---------------------------------------------------------------------------
create or replace function public.etranom_v203_item_name(p_item text)
returns text language sql immutable as $$
  select case p_item
    when 'skin' then 'پوست خاکستر'
    when 'pot'  then 'معجون جان'
    when 'r1'   then 'زغال روح'
    when 'r2'   then 'نی مه‌آلود'
    when 'r3'   then 'خز یخی'
    when 'r4'   then 'نیش عقرب شن'
    when 'r5'   then 'تراشه کریستال بنفش'
    when 'r6'   then 'سنگ گدازه'
    when 'r7'   then 'استخوان گورستان'
    when 'r8'   then 'صدف طوفان'
    when 'r9'   then 'پر ابر'
    when 'r10'  then 'تراشه ابسیدین'
    else null end
$$;

-- Numeric field inside ashCityV150: coins/skin/pot/ashBond at top level,
-- loot keys under ashCityV150.loot. Non-numeric or missing reads as 0.
create or replace function public.etranom_v203_field(p_save jsonb, p_key text)
returns bigint language plpgsql immutable as $$
declare v text;
begin
  if p_key in ('coins','skin','pot','ashBond') then
    v := p_save -> 'ashCityV150' ->> p_key;
  else
    v := p_save -> 'ashCityV150' -> 'loot' ->> p_key;
  end if;
  if v is null or v !~ '^-?[0-9]+(\.[0-9]+)?$' then return 0; end if;
  return greatest(0, floor(v::numeric))::bigint;
end $$;

create or replace function public.etranom_v203_set_field(p_save jsonb, p_key text, p_val bigint)
returns jsonb language plpgsql immutable as $$
declare s jsonb := coalesce(p_save, '{}'::jsonb);
begin
  if jsonb_typeof(s -> 'ashCityV150') is distinct from 'object' then
    s := jsonb_set(s, '{ashCityV150}', '{}'::jsonb, true);
  end if;
  if p_key in ('coins','skin','pot','ashBond') then
    return jsonb_set(s, array['ashCityV150', p_key], to_jsonb(greatest(0, p_val)), true);
  end if;
  if jsonb_typeof(s -> 'ashCityV150' -> 'loot') is distinct from 'object' then
    s := jsonb_set(s, '{ashCityV150,loot}', '{}'::jsonb, true);
  end if;
  return jsonb_set(s, array['ashCityV150','loot',p_key], to_jsonb(greatest(0, p_val)), true);
end $$;

-- Ash-bond fee ladder: the SELLER's bond decides the market/auction fee.
create or replace function public.etranom_v203_fee(p_bond bigint, p_total bigint)
returns bigint language sql immutable as $$
  select floor(p_total * case
    when p_bond >= 75 then 0.02
    when p_bond >= 30 then 0.03
    when p_bond >= 10 then 0.04
    else 0.05 end)::bigint
$$;

-- Caller-visible state after a transfer, so the client can mirror coins /
-- items / ashBond and the cloud-save revision without overwriting the server.
create or replace function public.etranom_v203_state(p_uid uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.game_saves%rowtype;
begin
  select * into s from public.game_saves where user_id = p_uid;
  if not found then return null; end if;
  return jsonb_build_object(
    'coins',   public.etranom_v203_field(s.save_data, 'coins'),
    'skin',    public.etranom_v203_field(s.save_data, 'skin'),
    'pot',     public.etranom_v203_field(s.save_data, 'pot'),
    'ashBond', public.etranom_v203_field(s.save_data, 'ashBond'),
    'loot',    coalesce(s.save_data -> 'ashCityV150' -> 'loot', '{}'::jsonb),
    'updated_at', s.updated_at);
end $$;

-- One atomic adjustment of one player's save: optional item delta, coin
-- delta and ash-bond delta, under a row lock, with honest Persian errors.
-- Two-party RPCs pre-lock both saves in user_id order before calling this,
-- so concurrent swaps cannot deadlock.
create or replace function public.etranom_v203_adjust(
  p_uid uuid, p_item text, p_item_delta bigint,
  p_coins_delta bigint, p_bond_delta bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.game_saves%rowtype; data jsonb; have bigint;
begin
  select * into s from public.game_saves where user_id = p_uid for update;
  if not found then
    raise exception 'ذخیره بازی پیدا نشد؛ اول قهرمانت را بساز و وارد بازی شو. (game save missing)';
  end if;
  data := s.save_data;
  if p_item is not null and p_item_delta <> 0 then
    if public.etranom_v203_item_name(p_item) is null then
      raise exception 'این کالا در بازار خاکستر معامله نمی‌شود. (item not tradable)';
    end if;
    have := public.etranom_v203_field(data, p_item);
    if have + p_item_delta < 0 then
      raise exception 'از «%» به اندازه کافی نداری. (insufficient item)', public.etranom_v203_item_name(p_item);
    end if;
    data := public.etranom_v203_set_field(data, p_item, have + p_item_delta);
  end if;
  if p_coins_delta <> 0 then
    have := public.etranom_v203_field(data, 'coins');
    if have + p_coins_delta < 0 then
      raise exception 'سکه کافی نداری. (insufficient coins)';
    end if;
    data := public.etranom_v203_set_field(data, 'coins', have + p_coins_delta);
  end if;
  if p_bond_delta <> 0 then
    data := public.etranom_v203_set_field(data, 'ashBond',
      public.etranom_v203_field(data, 'ashBond') + p_bond_delta);
  end if;
  update public.game_saves set save_data = data, updated_at = now()
   where user_id = p_uid;
  return public.etranom_v203_state(p_uid);
end $$;

create or replace function public.etranom_v203_require_uid()
returns uuid language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'برای بازار خاکستر باید وارد حساب بازی شده باشی. (auth required)';
  end if;
  return uid;
end $$;

create or replace function public.etranom_v203_check_amounts(p_qty integer, p_price bigint)
returns void language plpgsql immutable as $$
begin
  if p_qty is null or p_qty < 1 or p_qty > 999 then
    raise exception 'تعداد باید بین ۱ تا ۹۹۹ باشد. (invalid quantity)';
  end if;
  if p_price is null or p_price < 1 or p_price > 10000000 then
    raise exception 'قیمت باید بین ۱ تا ۱۰٬۰۰۰٬۰۰۰ سکه باشد. (invalid price)';
  end if;
end $$;

-- ---------------------------------------------------------------------------
-- بازار خاکستر رن (market): list in escrow, buy, cancel. 7-day listings.
-- ---------------------------------------------------------------------------
create or replace function public.etranom_v203_market_list(
  p_item_key text, p_quantity integer, p_price bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid(); lid uuid; st jsonb;
begin
  if public.etranom_v203_item_name(p_item_key) is null then
    raise exception 'این کالا در بازار خاکستر معامله نمی‌شود؛ تکه روح به روح قهرمان بسته است. (item not tradable)';
  end if;
  perform public.etranom_v203_check_amounts(p_quantity, p_price);
  st := public.etranom_v203_adjust(uid, p_item_key, -p_quantity, 0, 0);
  insert into public.market_listings
    (seller_id, item_key, item_name, quantity, price, status, expires_at)
  values (uid, p_item_key, public.etranom_v203_item_name(p_item_key),
          p_quantity, p_price, 'active', now() + interval '7 days')
  returning id into lid;
  return jsonb_build_object('success', true, 'listing_id', lid, 'state', st);
end $$;

create or replace function public.etranom_v203_market_cancel(p_listing_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        l public.market_listings%rowtype; st jsonb;
begin
  select * into l from public.market_listings where id = p_listing_id for update;
  if not found or l.seller_id <> uid or l.status <> 'active' then
    raise exception 'این آگهی برای پس گرفتن در دسترس نیست. (listing unavailable)';
  end if;
  st := public.etranom_v203_adjust(uid, l.item_key, l.quantity, 0, 0);
  update public.market_listings set status = 'cancelled' where id = l.id;
  return jsonb_build_object('success', true, 'state', st);
end $$;

create or replace function public.etranom_v203_market_buy(p_listing_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        l public.market_listings%rowtype;
        total bigint; fee bigint; seller_net bigint; seller_bond bigint; st jsonb;
begin
  select * into l from public.market_listings where id = p_listing_id for update;
  if not found or l.status <> 'active' or l.expires_at <= now()
     or public.etranom_v203_item_name(l.item_key) is null then
    raise exception 'این آگهی دیگر در دسترس نیست. (listing unavailable)';
  end if;
  if l.seller_id = uid then
    raise exception 'آگهی خودت را نمی‌توانی بخری؛ از «فروش من» پسش بگیر. (own listing)';
  end if;
  total := l.price * l.quantity;
  perform 1 from public.game_saves
   where user_id in (uid, l.seller_id) order by user_id for update;
  select public.etranom_v203_field(save_data, 'ashBond') into seller_bond
    from public.game_saves where user_id = l.seller_id;
  if seller_bond is null then
    raise exception 'ذخیره فروشنده پیدا نشد. (seller save missing)';
  end if;
  fee := public.etranom_v203_fee(seller_bond, total);
  seller_net := total - fee;
  -- Buyer pays and receives; seller receives net. Both gain +1 ash-bond.
  st := public.etranom_v203_adjust(uid, l.item_key, l.quantity, -total, 1);
  perform public.etranom_v203_adjust(l.seller_id, null, 0, seller_net, 1);
  update public.market_listings
     set status = 'sold', buyer_id = uid where id = l.id;
  insert into public.market_transactions
    (listing_id, seller_id, buyer_id, item_key, item_name, quantity,
     unit_price, total_price, seller_net)
  values (l.id, l.seller_id, uid, l.item_key, l.item_name, l.quantity,
          l.price, total, seller_net);
  return jsonb_build_object('success', true, 'total', total, 'fee', fee,
                            'state', st);
end $$;

-- ---------------------------------------------------------------------------
-- حراج شعله (flame auction): escrowed item, escrowed bids, settle after end.
-- A settled flame auction grants +2 ash-bond to seller and winner.
-- ---------------------------------------------------------------------------
create or replace function public.etranom_v203_auction_create(
  p_item_key text, p_quantity integer, p_start_price bigint, p_hours integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid(); aid uuid; st jsonb;
begin
  if public.etranom_v203_item_name(p_item_key) is null then
    raise exception 'این کالا در حراج شعله نمی‌آید؛ تکه روح به روح قهرمان بسته است. (item not tradable)';
  end if;
  perform public.etranom_v203_check_amounts(p_quantity, p_start_price);
  if p_hours is null or p_hours < 1 or p_hours > 72 then
    raise exception 'مدت حراج باید بین ۱ تا ۷۲ ساعت باشد. (invalid duration)';
  end if;
  st := public.etranom_v203_adjust(uid, p_item_key, -p_quantity, 0, 0);
  insert into public.etranom_auction_listings
    (seller_id, item_name, price, fee, sold, item_key, quantity, ends_at)
  values (uid, public.etranom_v203_item_name(p_item_key), p_start_price, 0,
          false, p_item_key, p_quantity, now() + make_interval(hours => p_hours))
  returning id into aid;
  return jsonb_build_object('success', true, 'auction_id', aid, 'state', st);
end $$;

create or replace function public.etranom_v203_auction_bid(
  p_auction_id uuid, p_amount bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        a public.etranom_auction_listings%rowtype; st jsonb;
begin
  select * into a from public.etranom_auction_listings
   where id = p_auction_id for update;
  if not found or a.sold or a.ends_at is null or a.ends_at <= now()
     or public.etranom_v203_item_name(a.item_key) is null then
    raise exception 'این حراج شعله دیگر باز نیست. (auction closed)';
  end if;
  if a.seller_id = uid then
    raise exception 'روی حراج خودت پیشنهاد نمی‌توانی بدهی. (own auction)';
  end if;
  if p_amount is null or p_amount <= coalesce(a.current_bid, a.price)
     or p_amount > 1000000000 then
    raise exception 'پیشنهاد باید از % سکه بیشتر باشد. (bid too low)',
      coalesce(a.current_bid, a.price);
  end if;
  if a.highest_bidder is not null and a.highest_bidder <> uid then
    perform 1 from public.game_saves
     where user_id in (uid, a.highest_bidder) order by user_id for update;
    -- Escrow the new bid first, then refund the previous highest bidder.
    st := public.etranom_v203_adjust(uid, null, 0, -p_amount, 0);
    perform public.etranom_v203_adjust(a.highest_bidder, null, 0, a.current_bid, 0);
  elsif a.highest_bidder = uid then
    -- Raising your own bid: only the difference leaves your purse.
    st := public.etranom_v203_adjust(uid, null, 0, -(p_amount - a.current_bid), 0);
  else
    st := public.etranom_v203_adjust(uid, null, 0, -p_amount, 0);
  end if;
  update public.etranom_auction_listings
     set highest_bidder = uid, current_bid = p_amount where id = a.id;
  insert into public.etranom_auction_bids_v203 (auction_id, bidder_id, amount)
  values (a.id, uid, p_amount);
  return jsonb_build_object('success', true, 'current_bid', p_amount, 'state', st);
end $$;

create or replace function public.etranom_v203_auction_settle(p_auction_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        a public.etranom_auction_listings%rowtype;
        fee bigint := 0; seller_bond bigint;
begin
  select * into a from public.etranom_auction_listings
   where id = p_auction_id for update;
  if not found or a.sold or a.ends_at is null then
    raise exception 'این حراج برای تسویه در دسترس نیست. (auction unavailable)';
  end if;
  if a.ends_at > now() then
    raise exception 'شعله حراج هنوز روشن است؛ بعد از پایانش تسویه کن. (auction still open)';
  end if;
  if a.highest_bidder is not null then
    perform 1 from public.game_saves
     where user_id in (a.seller_id, a.highest_bidder) order by user_id for update;
    select public.etranom_v203_field(save_data, 'ashBond') into seller_bond
      from public.game_saves where user_id = a.seller_id;
    if seller_bond is null then
      raise exception 'ذخیره فروشنده پیدا نشد. (seller save missing)';
    end if;
    fee := public.etranom_v203_fee(seller_bond, a.current_bid);
    perform public.etranom_v203_adjust(a.highest_bidder, a.item_key, a.quantity, 0, 2);
    perform public.etranom_v203_adjust(a.seller_id, null, 0, a.current_bid - fee, 2);
  else
    -- No flame caught: the escrowed item returns to the seller.
    perform public.etranom_v203_adjust(a.seller_id, a.item_key, a.quantity, 0, 0);
  end if;
  update public.etranom_auction_listings set sold = true, fee = fee where id = a.id;
  return jsonb_build_object('success', true, 'fee', fee,
    'winner', a.highest_bidder, 'state', public.etranom_v203_state(uid));
end $$;

-- ---------------------------------------------------------------------------
-- پیمان معامله (trade pact): proposer escrows the item, receiver pays coins.
-- No fee on a pact; both sides gain +1 ash-bond. Pending pacts expire in 24h
-- and the escrowed item returns to the proposer.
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
       set status = 'expired', updated_at = now() where id = o.id;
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
    (proposer_id, receiver_id, proposer_assets, receiver_assets, status, expires_at)
  values (uid, target,
    jsonb_build_object('item_key', p_item_key,
      'item_name', public.etranom_v203_item_name(p_item_key),
      'quantity', p_quantity),
    jsonb_build_object('coins', p_coins),
    'pending', now() + interval '24 hours')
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
       set status = 'expired', updated_at = now() where id = o.id;
    return jsonb_build_object('success', false, 'expired', true,
      'state', public.etranom_v203_state(uid));
  end if;
  if p_accept then
    perform 1 from public.game_saves
     where user_id in (uid, o.proposer_id) order by user_id for update;
    st := public.etranom_v203_adjust(uid, item, qty, -coins, 1);
    perform public.etranom_v203_adjust(o.proposer_id, null, 0, coins, 1);
    update public.player_trade_offers
       set status = 'accepted', updated_at = now() where id = o.id;
  else
    perform public.etranom_v203_adjust(o.proposer_id, item, qty, 0, 0);
    update public.player_trade_offers
       set status = 'declined', updated_at = now() where id = o.id;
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
     set status = 'cancelled', updated_at = now() where id = o.id;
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
-- RLS: reads for signed-in players, writes only through the RPCs above.
-- ---------------------------------------------------------------------------
alter table public.market_listings enable row level security;
alter table public.market_transactions enable row level security;
alter table public.etranom_auction_listings enable row level security;
alter table public.etranom_auction_bids_v203 enable row level security;
alter table public.player_trade_offers enable row level security;

drop policy if exists etranom_v203_market_listings_read on public.market_listings;
create policy etranom_v203_market_listings_read on public.market_listings
  for select to authenticated
  using (status = 'active' or seller_id = auth.uid() or buyer_id = auth.uid());

drop policy if exists etranom_v203_market_tx_read on public.market_transactions;
create policy etranom_v203_market_tx_read on public.market_transactions
  for select to authenticated
  using (seller_id = auth.uid() or buyer_id = auth.uid());

drop policy if exists etranom_v203_auction_read on public.etranom_auction_listings;
create policy etranom_v203_auction_read on public.etranom_auction_listings
  for select to authenticated using (true);

drop policy if exists etranom_v203_bids_read on public.etranom_auction_bids_v203;
create policy etranom_v203_bids_read on public.etranom_auction_bids_v203
  for select to authenticated using (bidder_id = auth.uid());

drop policy if exists etranom_v203_trades_read on public.player_trade_offers;
create policy etranom_v203_trades_read on public.player_trade_offers
  for select to authenticated
  using (proposer_id = auth.uid() or receiver_id = auth.uid());

revoke all on public.market_listings, public.market_transactions,
  public.etranom_auction_listings, public.etranom_auction_bids_v203,
  public.player_trade_offers from anon;
revoke insert, update, delete on public.market_listings,
  public.market_transactions, public.etranom_auction_listings,
  public.etranom_auction_bids_v203, public.player_trade_offers
  from authenticated;
grant select on public.market_listings, public.market_transactions,
  public.etranom_auction_listings, public.etranom_auction_bids_v203,
  public.player_trade_offers to authenticated;

-- Helpers are internal only; player RPCs are authenticated-only.
revoke all on function
  public.etranom_v203_item_name(text),
  public.etranom_v203_field(jsonb, text),
  public.etranom_v203_set_field(jsonb, text, bigint),
  public.etranom_v203_fee(bigint, bigint),
  public.etranom_v203_state(uuid),
  public.etranom_v203_adjust(uuid, text, bigint, bigint, bigint),
  public.etranom_v203_require_uid(),
  public.etranom_v203_check_amounts(integer, bigint),
  public.etranom_v203_expire_trades()
  from public, anon, authenticated;

revoke all on function
  public.etranom_v203_market_list(text, integer, bigint),
  public.etranom_v203_market_cancel(uuid),
  public.etranom_v203_market_buy(uuid),
  public.etranom_v203_auction_create(text, integer, bigint, integer),
  public.etranom_v203_auction_bid(uuid, bigint),
  public.etranom_v203_auction_settle(uuid),
  public.etranom_v203_trade_create(text, text, integer, bigint),
  public.etranom_v203_trade_respond(uuid, boolean),
  public.etranom_v203_trade_cancel(uuid),
  public.etranom_v203_my_trades()
  from public, anon;
grant execute on function
  public.etranom_v203_market_list(text, integer, bigint),
  public.etranom_v203_market_cancel(uuid),
  public.etranom_v203_market_buy(uuid),
  public.etranom_v203_auction_create(text, integer, bigint, integer),
  public.etranom_v203_auction_bid(uuid, bigint),
  public.etranom_v203_auction_settle(uuid),
  public.etranom_v203_trade_create(text, text, integer, bigint),
  public.etranom_v203_trade_respond(uuid, boolean),
  public.etranom_v203_trade_cancel(uuid),
  public.etranom_v203_my_trades()
  to authenticated;

commit;
