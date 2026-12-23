-- ETRANOM v253/v255/v256: server authority for five-stage house construction.
-- Ownership, level, upgrade order, exact per-stage material requirements,
-- delivery caps and stage completion are enforced server-side. Delivery
-- deducts the material from the cloud save in the same transaction and
-- mirrors houseBuild back into it, so progress survives a new device.
-- v256: choosing a plan also charges the coin upgrade cost server-side:
-- houseCost(type) - houseCost(max(current,1)) (plot claim already paid the
-- type-1 price), deducted from cloud-save coins in the same transaction;
-- re-choosing the same in-progress plan is idempotent and never re-charges.
-- Honest limit: material/coin gains still originate in the client save, so
-- this is delivery/progress/cost integrity, not full anti-cheat on earning.
begin;
create table if not exists public.etranom_house_builds_v253 (
  user_id uuid primary key,
  district integer not null check (district between 1 and 10),
  plot integer not null check (plot between 1 and 100),
  house_type integer not null check (house_type between 1 and 20),
  stage integer not null default 0 check (stage between 0 and 5),
  complete boolean not null default false,
  updated_at timestamptz not null default now()
);
create table if not exists public.etranom_house_deliveries_v253 (
  user_id uuid not null,
  house_type integer not null check (house_type between 1 and 20),
  stage integer not null check (stage between 1 and 5),
  material text not null check (material in ('wood','stone','skin','iron','shard')),
  amount integer not null default 0 check (amount >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, house_type, stage, material)
);
alter table public.etranom_house_builds_v253 enable row level security;
alter table public.etranom_house_deliveries_v253 enable row level security;
drop policy if exists etranom_house_builds_v253_own on public.etranom_house_builds_v253;
create policy etranom_house_builds_v253_own on public.etranom_house_builds_v253
  for select using (user_id = auth.uid());
drop policy if exists etranom_house_deliveries_v253_own on public.etranom_house_deliveries_v253;
create policy etranom_house_deliveries_v253_own on public.etranom_house_deliveries_v253
  for select using (user_id = auth.uid());

create or replace function public.etranom_house_required_v253(
  p_type integer, p_stage integer, p_material text)
returns integer language sql immutable as $$
  select case p_material
    when 'wood' then 6 + p_type * p_stage * 2
    when 'stone' then 4 + p_type * p_stage
    when 'skin' then 1 + (p_type * p_stage) / 3
    when 'iron' then case when p_stage >= 4 then 2 + p_type else 0 end
    when 'shard' then case when p_stage = 5 and p_type >= 15
      then 1 + p_type / 5 else 0 end
    else 0 end
$$;

create or replace function public.etranom_house_cost_v256(p_type integer)
returns bigint language sql immutable as $$
  select round(200 * power(1.55::numeric, greatest(p_type,1) - 1))::bigint
$$;

create or replace function public.etranom_house_stage_complete_v253(
  p_user uuid, p_type integer, p_stage integer)
returns boolean language sql stable security definer set search_path = public as $$
  select not exists (
    select 1 from unnest(array['wood','stone','skin','iron','shard']) as m(material)
    where public.etranom_house_required_v253(p_type,p_stage,m.material) > 0
      and coalesce((select d.amount from public.etranom_house_deliveries_v253 d
        where d.user_id = p_user and d.house_type = p_type
          and d.stage = p_stage and d.material = m.material),0)
        < public.etranom_house_required_v253(p_type,p_stage,m.material))
$$;

create or replace function public.etranom_house_mirror_save_v253(
  p_district integer, p_plot integer, p_type integer,
  p_stage integer, p_complete boolean, p_delivered jsonb)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare sd jsonb; ts timestamptz; curtype integer;
begin
  select save_data into sd from public.game_saves
    where user_id = auth.uid() for update;
  if sd is null then raise exception 'cloud save missing'; end if;
  curtype := case when (sd#>>'{ashCityV150,plot,type}') ~ '^[0-9]+$'
    then (sd#>>'{ashCityV150,plot,type}')::integer else 0 end;
  sd := jsonb_set(sd, '{ashCityV150,houseBuild}',
    jsonb_build_object('district',p_district,'plot',p_plot,'type',p_type,
      'stage',p_stage,'delivered',coalesce(p_delivered,'{}'::jsonb),
      'complete',p_complete), true);
  sd := jsonb_set(sd, '{ashCityV150,plot}',
    jsonb_build_object('district',p_district,'plot',p_plot,
      'type',case when p_complete then p_type else curtype end), true);
  update public.game_saves set save_data = sd, updated_at = now()
    where user_id = auth.uid() returning updated_at into ts;
  return ts;
end $$;

create or replace function public.etranom_house_build_choose_v253(p_type integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d integer; p integer; cur integer; b record; lv integer; ts timestamptz;
  coin_cost bigint; sd jsonb; have_coins bigint;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_type < 1 or p_type > 20 then raise exception 'bad house type'; end if;
  select district, plot, house_type into d, p, cur
    from public.etranom_outside_plots_v217 where user_id = auth.uid() for update;
  if d is null then raise exception 'no plot'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is not null and not b.complete and b.house_type = p_type then
    return jsonb_build_object('district',d,'plot',p,'house_type',p_type,
      'stage',b.stage,'already_chosen',true);
  end if;
  if b.user_id is not null and not b.complete and b.house_type <> p_type then
    raise exception 'finish current build first'; end if;
  if coalesce(cur,0) > 0 and p_type <= cur then
    raise exception 'house already built or higher'; end if;
  select case when (save_data#>>'{ashCityV150,lv}') ~ '^[0-9]+$'
      then (save_data#>>'{ashCityV150,lv}')::integer else 0 end
    into lv from public.game_saves where user_id = auth.uid();
  if coalesce(lv,0) < 1 + (p_type - 1) * 5 then
    raise exception 'level too low'; end if;
  coin_cost := public.etranom_house_cost_v256(p_type)
    - public.etranom_house_cost_v256(greatest(coalesce(cur,0),1));
  if coin_cost > 0 then
    select save_data into sd from public.game_saves
      where user_id = auth.uid() for update;
    if sd is null then raise exception 'cloud save missing'; end if;
    have_coins := case when (sd#>>'{ashCityV150,coins}') ~ '^-?[0-9]+(\.[0-9]+)?$'
      then floor((sd#>>'{ashCityV150,coins}')::numeric)::bigint else 0 end;
    if have_coins < coin_cost then
      raise exception 'insufficient coins in cloud save'; end if;
    sd := jsonb_set(sd, '{ashCityV150,coins}',
      to_jsonb(have_coins - coin_cost), true);
    update public.game_saves set save_data = sd, updated_at = now()
      where user_id = auth.uid();
  else
    select case when (save_data#>>'{ashCityV150,coins}') ~ '^-?[0-9]+(\.[0-9]+)?$'
        then floor((save_data#>>'{ashCityV150,coins}')::numeric)::bigint else 0 end
      into have_coins from public.game_saves where user_id = auth.uid();
  end if;
  insert into public.etranom_house_builds_v253(user_id,district,plot,house_type,stage,complete)
  values (auth.uid(),d,p,p_type,0,false)
  on conflict (user_id) do update set district=excluded.district, plot=excluded.plot,
    house_type=excluded.house_type, stage=0, complete=false, updated_at=now();
  delete from public.etranom_house_deliveries_v253
    where user_id = auth.uid() and house_type = p_type;
  ts := public.etranom_house_mirror_save_v253(d,p,p_type,0,false,'{}'::jsonb);
  return jsonb_build_object('district',d,'plot',p,'house_type',p_type,
    'stage',0,'coin_cost',coin_cost,
    'coins',coalesce(have_coins,0) - coin_cost,'save_updated_at',ts);
end $$;

create or replace function public.etranom_house_build_deliver_v253(
  p_stage integer, p_material text, p_amount integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record; req integer; already integer; sd jsonb; have bigint;
  path text[]; delivered jsonb; ts timestamptz;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_amount <= 0 or p_amount > 10000 then raise exception 'bad amount'; end if;
  if p_material not in ('wood','stone','skin','iron','shard') then
    raise exception 'bad material'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete then raise exception 'no active build'; end if;
  if p_stage <> b.stage + 1 then raise exception 'wrong stage'; end if;
  req := public.etranom_house_required_v253(b.house_type,p_stage,p_material);
  if req <= 0 then raise exception 'material not needed this stage'; end if;
  select coalesce(amount,0) into already
    from public.etranom_house_deliveries_v253
    where user_id = auth.uid() and house_type = b.house_type
      and stage = p_stage and material = p_material for update;
  already := coalesce(already,0);
  if already + p_amount > req then
    raise exception 'delivery exceeds stage requirement'; end if;
  select save_data into sd from public.game_saves
    where user_id = auth.uid() for update;
  if sd is null then raise exception 'cloud save missing'; end if;
  path := case p_material
    when 'skin' then array['ashCityV150','skin']
    when 'shard' then array['ashCityV150','loot','shard']
    else array['ashCityV150','mats',p_material] end;
  have := case when (sd#>>path) ~ '^-?[0-9]+(\.[0-9]+)?$'
    then floor((sd#>>path)::numeric)::bigint else 0 end;
  if have < p_amount then
    raise exception 'insufficient material in cloud save'; end if;
  sd := jsonb_set(sd, path, to_jsonb(have - p_amount), true);
  update public.game_saves set save_data = sd, updated_at = now()
    where user_id = auth.uid();
  insert into public.etranom_house_deliveries_v253(user_id,house_type,stage,material,amount)
  values (auth.uid(),b.house_type,p_stage,p_material,p_amount)
  on conflict (user_id,house_type,stage,material)
  do update set amount = public.etranom_house_deliveries_v253.amount + excluded.amount,
    updated_at = now();
  select coalesce(jsonb_object_agg(material,amount),'{}'::jsonb) into delivered
    from public.etranom_house_deliveries_v253
    where user_id = auth.uid() and house_type = b.house_type and stage = p_stage;
  ts := public.etranom_house_mirror_save_v253(
    b.district,b.plot,b.house_type,b.stage,false,delivered);
  return jsonb_build_object('stage',p_stage,'material',p_material,
    'amount',p_amount,'delivered_total',already + p_amount,
    'required',req,'remaining_in_bag',have - p_amount,'save_updated_at',ts);
end $$;

create or replace function public.etranom_house_build_stage_v253(p_stage integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record; ts timestamptz;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete then raise exception 'no active build'; end if;
  if p_stage <> b.stage + 1 or p_stage > 4 then raise exception 'wrong stage'; end if;
  if not public.etranom_house_stage_complete_v253(auth.uid(),b.house_type,p_stage) then
    raise exception 'stage materials incomplete'; end if;
  update public.etranom_house_builds_v253
     set stage = p_stage, updated_at = now() where user_id = auth.uid();
  ts := public.etranom_house_mirror_save_v253(
    b.district,b.plot,b.house_type,p_stage,false,'{}'::jsonb);
  return jsonb_build_object('stage',p_stage,'save_updated_at',ts);
end $$;

create or replace function public.etranom_house_build_finish_v253(p_type integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record; ts timestamptz;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete or b.house_type <> p_type or b.stage <> 4 then
    raise exception 'build is not at final stage'; end if;
  if not public.etranom_house_stage_complete_v253(auth.uid(),b.house_type,5) then
    raise exception 'stage materials incomplete'; end if;
  update public.etranom_house_builds_v253
     set stage = 5, complete = true, updated_at = now() where user_id = auth.uid();
  update public.etranom_outside_plots_v217
     set house_type = p_type, updated_at = now() where user_id = auth.uid();
  ts := public.etranom_house_mirror_save_v253(
    b.district,b.plot,b.house_type,5,true,'{}'::jsonb);
  return jsonb_build_object('house_type',p_type,'stage',5,
    'complete',true,'save_updated_at',ts);
end $$;

revoke all on function public.etranom_house_required_v253(integer,integer,text) from public, anon, authenticated;
revoke all on function public.etranom_house_cost_v256(integer) from public, anon, authenticated;
revoke all on function public.etranom_house_stage_complete_v253(uuid,integer,integer) from public, anon, authenticated;
revoke all on function public.etranom_house_mirror_save_v253(integer,integer,integer,integer,boolean,jsonb) from public, anon, authenticated;
revoke all on function public.etranom_house_build_choose_v253(integer) from public, anon;
revoke all on function public.etranom_house_build_deliver_v253(integer,text,integer) from public, anon;
revoke all on function public.etranom_house_build_stage_v253(integer) from public, anon;
revoke all on function public.etranom_house_build_finish_v253(integer) from public, anon;
grant execute on function public.etranom_house_build_choose_v253(integer) to authenticated;
grant execute on function public.etranom_house_build_deliver_v253(integer,text,integer) to authenticated;
grant execute on function public.etranom_house_build_stage_v253(integer) to authenticated;
grant execute on function public.etranom_house_build_finish_v253(integer) to authenticated;
commit;
