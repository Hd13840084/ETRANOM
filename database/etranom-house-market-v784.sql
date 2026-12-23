-- ETRANOM v784: cautious type-1 empty-plot migration, house server-state
-- read, market listing expiry sweep, adjust caps.
-- Run ONCE in Supabase SQL editor (project Etranom). Idempotent.
-- Does NOT delete heroes/plots/listings. SQL through v374, v744 and v776
-- are separate; do not rerun those.
begin;

-- 1) Cautious migration: only plots PROVEN empty become type 0.
--    Proof = save mirror houseBuild.type = 0 (written by v776 claim) and
--    no house-build row. A real finished type-1 cabin is never touched.
update public.etranom_outside_plots_v217 p
   set house_type = 0, updated_at = now()
 where p.house_type = 1
   and not exists (select 1 from public.etranom_house_builds_v253 b
                    where b.user_id = p.user_id)
   and exists (select 1 from public.game_saves s
                where s.user_id = p.user_id
                  and (s.save_data#>>'{ashCityV150,houseBuild,type}') = '0');

-- 2) Authoritative house state for the caller.
create or replace function public.etranom_house_state_v784()
returns jsonb language plpgsql stable security definer
set search_path = public as $$
declare uid uuid := auth.uid(); p record; b record; del jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  select district, plot, house_type into p
    from public.etranom_outside_plots_v217 where user_id = uid;
  if p.district is null then
    return jsonb_build_object('plot', null, 'build', null);
  end if;
  select district, plot, house_type, stage, complete into b
    from public.etranom_house_builds_v253 where user_id = uid;
  select coalesce(jsonb_object_agg(material, amount), '{}'::jsonb) into del
    from public.etranom_house_deliveries_v253
   where user_id = uid and b.house_type is not null
     and house_type = b.house_type and stage = b.stage;
  return jsonb_build_object(
    'plot', jsonb_build_object('district', p.district, 'plot', p.plot,
                               'house_type', p.house_type),
    'build', case when b.district is null then null else
      jsonb_build_object('district', b.district, 'plot', b.plot,
        'house_type', b.house_type, 'stage', b.stage,
        'complete', b.complete) end,
    'delivered', coalesce(del, '{}'::jsonb));
end $$;
revoke execute on function public.etranom_house_state_v784()
  from public, anon;
grant execute on function public.etranom_house_state_v784()
  to authenticated;

-- 3) Market expiry sweep: expired active listings return escrow to the
--    seller, one poisoned row never blocks the rest, bounded batch.
create or replace function public.etranom_market_expire_v784()
returns integer language plpgsql security definer
set search_path = public as $$
declare l record; n integer := 0; v_item text;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  for l in select * from public.market_listings
            where status = 'active' and expires_at <= now()
            order by expires_at limit 50 for update loop
    begin
      v_item := coalesce(l.item_key, l.item_id);
      if public.etranom_v203_item_name(v_item) is not null
         and coalesce(l.quantity, 0) between 1 and 999 then
        perform public.etranom_v203_adjust(l.seller_id, v_item,
          l.quantity, 0, 0);
      end if;
      update public.market_listings set status = 'expired'
       where id = l.id;
      n := n + 1;
    exception when others then
      -- leave the row active for a later sweep; never block others
      null;
    end;
  end loop;
  return n;
end $$;
revoke execute on function public.etranom_market_expire_v784()
  from public, anon;
grant execute on function public.etranom_market_expire_v784()
  to authenticated;

-- 4) Adjust caps: one call can never move absurd amounts, and balances
--    stay inside the client's honest caps. Body otherwise = v203.
create or replace function public.etranom_v203_adjust(
  p_uid uuid, p_item text, p_item_delta bigint,
  p_coins_delta bigint, p_bond_delta bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare s public.game_saves%rowtype; data jsonb; have bigint;
begin
  if coalesce(abs(p_item_delta), 0) > 999
     or coalesce(abs(p_coins_delta), 0) > 10000000
     or coalesce(abs(p_bond_delta), 0) > 5 then
    raise exception 'مبلغ معامله از سقف مجاز بیشتر است. (adjust cap)';
  end if;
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
    if have + p_item_delta > 999999 then
      raise exception 'جای این کالا در کیفت پر است. (item cap)';
    end if;
    data := public.etranom_v203_set_field(data, p_item, have + p_item_delta);
  end if;
  if p_coins_delta <> 0 then
    have := public.etranom_v203_field(data, 'coins');
    if have + p_coins_delta < 0 then
      raise exception 'سکه کافی نداری. (insufficient coins)';
    end if;
    if have + p_coins_delta > 999999999 then
      raise exception 'سکه‌هایت به سقف رسیده است. (coin cap)';
    end if;
    data := public.etranom_v203_set_field(data, 'coins', have + p_coins_delta);
  end if;
  if p_bond_delta <> 0 then
    have := public.etranom_v203_field(data, 'ashBond');
    if have + p_bond_delta < 0 or have + p_bond_delta > 999999 then
      raise exception 'پیوند خاکستر از سقف مجاز بیرون است. (bond cap)';
    end if;
    data := public.etranom_v203_set_field(data, 'ashBond',
      have + p_bond_delta);
  end if;
  update public.game_saves set save_data = data, updated_at = now()
   where user_id = p_uid;
  return public.etranom_v203_state(p_uid);
end $$;
revoke all on function public.etranom_v203_adjust(uuid, text, bigint, bigint, bigint)
  from public, anon, authenticated;

commit;
