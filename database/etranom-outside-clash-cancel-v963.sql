-- ETRANOM v963: Clash-inspired outside construction integrity.
-- Server-authoritative cancel (current-stage delivered materials refunded
-- in full to the cloud save, build row deleted, finished house untouched),
-- placement + stage-timer persistence, and a house-state read that returns
-- the CURRENT stage deliveries (stage+1) with place/readyAt.
-- Run ONCE in Supabase SQL editor (project Etranom). Idempotent.
-- Account, hero, coins and unrelated resources are untouched.
-- SQL v959 was already executed; SQL through v784 must not be rerun.
begin;

alter table public.etranom_house_builds_v253
  add column if not exists place integer not null default 0
    check (place between -1 and 1);
alter table public.etranom_house_builds_v253
  add column if not exists ready_at timestamptz;

-- Mirror keeps Clash placement/timer instead of wiping them on every
-- choose/deliver/stage/finish write.
create or replace function public.etranom_house_mirror_save_v253(
  p_district integer, p_plot integer, p_type integer,
  p_stage integer, p_complete boolean, p_delivered jsonb)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare sd jsonb; ts timestamptz; curtype integer; oldb jsonb;
begin
  select save_data into sd from public.game_saves
    where user_id = auth.uid() for update;
  if sd is null then raise exception 'cloud save missing'; end if;
  curtype := case when (sd#>>'{ashCityV150,plot,type}') ~ '^[0-9]+$'
    then (sd#>>'{ashCityV150,plot,type}')::integer else 0 end;
  oldb := coalesce(sd#>'{ashCityV150,houseBuild}', '{}'::jsonb);
  sd := jsonb_set(sd, '{ashCityV150,houseBuild}',
    jsonb_build_object('district',p_district,'plot',p_plot,'type',p_type,
      'stage',p_stage,'delivered',coalesce(p_delivered,'{}'::jsonb),
      'complete',p_complete,
      'place',case when (oldb->>'place') in ('-1','0','1')
        then (oldb->>'place')::integer else 0 end,
      'readyAt',case when p_complete then 0
        when (oldb->>'readyAt') ~ '^[0-9]+$'
        then (oldb->>'readyAt')::bigint else 0 end), true);
  sd := jsonb_set(sd, '{ashCityV150,plot}',
    jsonb_build_object('district',p_district,'plot',p_plot,
      'type',case when p_complete then p_type else curtype end), true);
  update public.game_saves set save_data = sd, updated_at = now()
    where user_id = auth.uid() returning updated_at into ts;
  return ts;
end $$;

-- Placement (west/centre/east) + stage timer sync from the client.
create or replace function public.etranom_house_build_sync_v963(
  p_place integer, p_ready_at_ms bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record; sd jsonb; ts timestamptz;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_place not in (-1,0,1) then raise exception 'bad placement'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null then
    return jsonb_build_object('synced', false);
  end if;
  update public.etranom_house_builds_v253
     set place = p_place,
         ready_at = case when coalesce(p_ready_at_ms,0) > 0
           then to_timestamp(p_ready_at_ms / 1000.0) else null end,
         updated_at = now()
   where user_id = auth.uid();
  select save_data into sd from public.game_saves
    where user_id = auth.uid() for update;
  if sd is not null then
    sd := jsonb_set(sd, '{ashCityV150,houseBuild,place}',
      to_jsonb(p_place), true);
    sd := jsonb_set(sd, '{ashCityV150,houseBuild,readyAt}',
      to_jsonb(greatest(coalesce(p_ready_at_ms,0),0)), true);
    update public.game_saves set save_data = sd, updated_at = now()
      where user_id = auth.uid() returning updated_at into ts;
  end if;
  return jsonb_build_object('synced', true, 'place', p_place,
    'readyAt', greatest(coalesce(p_ready_at_ms,0),0),
    'save_updated_at', ts);
end $$;

-- Clash cancel: refund exactly the current stage's delivered materials,
-- delete the build + its deliveries, keep any finished house on the plot.
create or replace function public.etranom_house_build_cancel_v963()
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record; sd jsonb; ts timestamptz; keep integer;
  refunded jsonb := '{}'::jsonb; total integer := 0;
  d record; path text[]; have bigint;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete then
    return jsonb_build_object('cancelled', false);
  end if;
  select coalesce(house_type,0) into keep
    from public.etranom_outside_plots_v217 where user_id = auth.uid();
  select save_data into sd from public.game_saves
    where user_id = auth.uid() for update;
  if sd is null then raise exception 'cloud save missing'; end if;
  for d in
    select material, amount from public.etranom_house_deliveries_v253
     where user_id = auth.uid() and house_type = b.house_type
       and stage = b.stage + 1 and amount > 0
  loop
    path := case d.material
      when 'skin' then array['ashCityV150','skin']
      when 'shard' then array['ashCityV150','loot','shard']
      else array['ashCityV150','mats',d.material] end;
    have := case when (sd#>>path) ~ '^-?[0-9]+(\.[0-9]+)?$'
      then floor((sd#>>path)::numeric)::bigint else 0 end;
    sd := jsonb_set(sd, path, to_jsonb(have + d.amount), true);
    refunded := jsonb_set(refunded, array[d.material],
      to_jsonb(d.amount), true);
    total := total + d.amount;
  end loop;
  delete from public.etranom_house_deliveries_v253
   where user_id = auth.uid() and house_type = b.house_type;
  delete from public.etranom_house_builds_v253
   where user_id = auth.uid();
  sd := jsonb_set(sd, '{ashCityV150,houseBuild}',
    jsonb_build_object('district',b.district,'plot',b.plot,
      'type',coalesce(keep,0),'stage',5,'delivered','{}'::jsonb,
      'complete',true,'place',coalesce(b.place,0),'readyAt',0,
      'cancelled963',jsonb_build_object('type',b.house_type,
        'stage',b.stage,
        'at',(extract(epoch from now())*1000)::bigint)), true);
  update public.game_saves set save_data = sd, updated_at = now()
    where user_id = auth.uid() returning updated_at into ts;
  return jsonb_build_object('cancelled', true, 'refunded', refunded,
    'refunded_total', total, 'keep_type', coalesce(keep,0),
    'place', coalesce(b.place,0), 'save_updated_at', ts);
end $$;

-- Authoritative state: current-stage deliveries + place + readyAt.
create or replace function public.etranom_house_state_v963()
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
  select district, plot, house_type, stage, complete, place, ready_at
    into b from public.etranom_house_builds_v253 where user_id = uid;
  select coalesce(jsonb_object_agg(material, amount), '{}'::jsonb) into del
    from public.etranom_house_deliveries_v253
   where user_id = uid and b.house_type is not null
     and house_type = b.house_type and stage = b.stage + 1;
  return jsonb_build_object(
    'plot', jsonb_build_object('district', p.district, 'plot', p.plot,
                               'house_type', p.house_type),
    'build', case when b.district is null then null else
      jsonb_build_object('district', b.district, 'plot', b.plot,
        'house_type', b.house_type, 'stage', b.stage,
        'complete', b.complete, 'place', coalesce(b.place,0),
        'readyAt', case when b.ready_at is null then 0
          else (extract(epoch from b.ready_at)*1000)::bigint end) end,
    'delivered', coalesce(del, '{}'::jsonb));
end $$;

revoke all on function public.etranom_house_mirror_save_v253(integer,integer,integer,integer,boolean,jsonb) from public, anon, authenticated;
revoke all on function public.etranom_house_build_sync_v963(integer,bigint) from public, anon;
revoke all on function public.etranom_house_build_cancel_v963() from public, anon;
revoke all on function public.etranom_house_state_v963() from public, anon;
grant execute on function public.etranom_house_build_sync_v963(integer,bigint) to authenticated;
grant execute on function public.etranom_house_build_cancel_v963() to authenticated;
grant execute on function public.etranom_house_state_v963() to authenticated;
commit;
