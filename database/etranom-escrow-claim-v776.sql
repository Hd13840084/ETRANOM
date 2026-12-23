-- ETRANOM v776: fresh-start escrow safety + server-paid plot claim.
-- Run ONCE in Supabase SQL editor (project Etranom). Idempotent.
-- Does NOT delete heroes/plots. SQL through v374 and v744 already executed;
-- this file only adds/replaces the functions below.
begin;

-- 1) Plot claim pays on the server, atomically, idempotent on retry.
create or replace function public.etranom_outside_claim_v217(
  p_district integer, p_plot integer, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare sd jsonb; have_coins bigint; cost bigint; ts timestamptz;
        mine record;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_district is null or p_plot is null
     or p_district < 1 or p_district > 10 or p_plot < 1 or p_plot > 100 then
    raise exception 'bad plot'; end if;
  select district, plot, house_type into mine
    from public.etranom_outside_plots_v217
   where user_id = auth.uid() for update;
  if mine.district is not null then
    if mine.district = p_district and mine.plot = p_plot then
      select case when (save_data#>>'{ashCityV150,coins}') ~ '^-?[0-9]+(\.[0-9]+)?$'
          then floor((save_data#>>'{ashCityV150,coins}')::numeric)::bigint
          else 0 end
        into have_coins from public.game_saves where user_id = auth.uid();
      return jsonb_build_object('district',p_district,'plot',p_plot,
        'house_type',coalesce(mine.house_type,0),'already_owned',true,
        'coin_cost',0,'coins',coalesce(have_coins,0));
    end if;
    raise exception 'plot taken or you already own a plot';
  end if;
  cost := public.etranom_house_cost_v256(1);
  select save_data into sd from public.game_saves
   where user_id = auth.uid() for update;
  if sd is null then raise exception 'cloud save missing'; end if;
  have_coins := case when (sd#>>'{ashCityV150,coins}') ~ '^-?[0-9]+(\.[0-9]+)?$'
    then floor((sd#>>'{ashCityV150,coins}')::numeric)::bigint else 0 end;
  if have_coins < cost then
    raise exception 'insufficient coins in cloud save'; end if;
  insert into public.etranom_outside_plots_v217(district,plot,user_id,hero_name,house_type)
  values (p_district,p_plot,auth.uid(),left(coalesce(p_name,''),40),0);
  sd := jsonb_set(sd, '{ashCityV150,coins}', to_jsonb(have_coins - cost), true);
  sd := jsonb_set(sd, '{ashCityV150,plot}',
    jsonb_build_object('district',p_district,'plot',p_plot,'type',0), true);
  sd := jsonb_set(sd, '{ashCityV150,houseBuild}',
    jsonb_build_object('district',p_district,'plot',p_plot,'type',0,
      'stage',5,'delivered','{}'::jsonb,'complete',true), true);
  update public.game_saves set save_data = sd, updated_at = now()
   where user_id = auth.uid() returning updated_at into ts;
  return jsonb_build_object('district',p_district,'plot',p_plot,
    'house_type',0,'coin_cost',cost,'coins',have_coins - cost,
    'save_updated_at',ts);
exception when unique_violation then
  raise exception 'plot taken or you already own a plot';
end $$;

-- 2) Fresh start that first returns other players' escrow.
--    Receiver-side pending pacts: item returns to proposer, pact cancelled.
--    Own unsold auctions with a highest bidder: bid refunded first.
--    Being highest bidder on someone else's live auction blocks fresh start
--    (previous bid was already refunded; settlement needs this save).
create or replace function public.etranom_fresh_start_v776()
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); o record; a record; result jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if exists (select 1 from public.etranom_auction_listings
              where highest_bidder = uid and sold = false
                and seller_id <> uid) then
    raise exception 'اول حراجی را که بالاترین پیشنهادش مال توست تسویه کن؛ بعد شروع تازه. (highest bidder on live auction)';
  end if;
  for o in select * from public.player_trade_offers
            where receiver_id = uid and status = 'pending' for update loop
    if public.etranom_v203_item_name(o.proposer_assets ->> 'item_key') is not null
       and coalesce((o.proposer_assets ->> 'quantity')::bigint, 0) between 1 and 999 then
      perform public.etranom_v203_adjust(o.proposer_id,
        o.proposer_assets ->> 'item_key',
        (o.proposer_assets ->> 'quantity')::bigint, 0, 0);
    end if;
    update public.player_trade_offers
       set status = 'cancelled', responded_at = now(), updated_at = now()
     where id = o.id;
  end loop;
  for a in select * from public.etranom_auction_listings
            where seller_id = uid and sold = false
              and highest_bidder is not null
              and coalesce(current_bid,0) > 0 for update loop
    perform public.etranom_v203_adjust(a.highest_bidder, null, 0,
      a.current_bid, 0);
    update public.etranom_auction_listings
       set highest_bidder = null, current_bid = null where id = a.id;
  end loop;
  result := public.etranom_fresh_start_v178();
  return coalesce(result,'{}'::jsonb)
    || jsonb_build_object('escrow_returned', true);
end $$;
revoke execute on function public.etranom_fresh_start_v776()
  from public, anon;
grant execute on function public.etranom_fresh_start_v776()
  to authenticated;

-- 3) Expire-trades isolation: one poisoned row never blocks everyone,
--    and only rows touching the caller are swept.
create or replace function public.etranom_v203_expire_trades()
returns integer language plpgsql security definer set search_path = public as $$
declare o public.player_trade_offers%rowtype; n integer := 0;
        uid uuid := auth.uid();
begin
  for o in select * from public.player_trade_offers
            where status = 'pending' and expires_at <= now()
              and (uid is null or proposer_id = uid or receiver_id = uid)
            for update loop
    begin
      if public.etranom_v203_item_name(o.proposer_assets ->> 'item_key') is not null
         and coalesce((o.proposer_assets ->> 'quantity')::bigint, 0)
             between 1 and 999 then
        perform public.etranom_v203_adjust(o.proposer_id,
          o.proposer_assets ->> 'item_key',
          (o.proposer_assets ->> 'quantity')::bigint, 0, 0);
      end if;
      update public.player_trade_offers
         set status = 'expired', responded_at = now(), updated_at = now()
       where id = o.id;
      n := n + 1;
    exception when others then
      continue;
    end;
  end loop;
  return n;
end $$;

commit;
