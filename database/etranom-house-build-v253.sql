-- ETRANOM v253: server mirror for five-stage house construction.
-- Ownership and stage order are enforced server-side. Material amounts are
-- recorded per player/plot/type/stage/material; bag inventory itself still
-- lives in the cloud save, so this is progress integrity, not full anti-cheat.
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

create or replace function public.etranom_house_build_choose_v253(p_type integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare d integer; p integer; cur integer; b record;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_type < 1 or p_type > 20 then raise exception 'bad house type'; end if;
  select district, plot, house_type into d, p, cur
    from public.etranom_outside_plots_v217 where user_id = auth.uid() for update;
  if d is null then raise exception 'no plot'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is not null and not b.complete and b.house_type <> p_type then
    raise exception 'finish current build first'; end if;
  insert into public.etranom_house_builds_v253(user_id,district,plot,house_type,stage,complete)
  values (auth.uid(),d,p,p_type,0,false)
  on conflict (user_id) do update set district=excluded.district, plot=excluded.plot,
    house_type=excluded.house_type, stage=0, complete=false, updated_at=now();
  delete from public.etranom_house_deliveries_v253
    where user_id = auth.uid() and house_type = p_type;
  return jsonb_build_object('district',d,'plot',p,'house_type',p_type,'stage',0);
end $$;

create or replace function public.etranom_house_build_deliver_v253(
  p_stage integer, p_material text, p_amount integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_amount <= 0 or p_amount > 10000 then raise exception 'bad amount'; end if;
  if p_material not in ('wood','stone','skin','iron','shard') then
    raise exception 'bad material'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete then raise exception 'no active build'; end if;
  if p_stage <> b.stage + 1 then raise exception 'wrong stage'; end if;
  insert into public.etranom_house_deliveries_v253(user_id,house_type,stage,material,amount)
  values (auth.uid(),b.house_type,p_stage,p_material,p_amount)
  on conflict (user_id,house_type,stage,material)
  do update set amount = public.etranom_house_deliveries_v253.amount + excluded.amount,
    updated_at = now();
  return jsonb_build_object('stage',p_stage,'material',p_material,'amount',p_amount);
end $$;

create or replace function public.etranom_house_build_stage_v253(p_stage integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete then raise exception 'no active build'; end if;
  if p_stage <> b.stage + 1 or p_stage > 4 then raise exception 'wrong stage'; end if;
  update public.etranom_house_builds_v253
     set stage = p_stage, updated_at = now() where user_id = auth.uid();
  return jsonb_build_object('stage',p_stage);
end $$;

create or replace function public.etranom_house_build_finish_v253(p_type integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b record;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  select * into b from public.etranom_house_builds_v253
    where user_id = auth.uid() for update;
  if b.user_id is null or b.complete or b.house_type <> p_type or b.stage <> 4 then
    raise exception 'build is not at final stage'; end if;
  update public.etranom_house_builds_v253
     set stage = 5, complete = true, updated_at = now() where user_id = auth.uid();
  update public.etranom_outside_plots_v217
     set house_type = p_type, updated_at = now() where user_id = auth.uid();
  return jsonb_build_object('house_type',p_type,'stage',5,'complete',true);
end $$;

revoke all on function public.etranom_house_build_choose_v253(integer) from public, anon;
revoke all on function public.etranom_house_build_deliver_v253(integer,text,integer) from public, anon;
revoke all on function public.etranom_house_build_stage_v253(integer) from public, anon;
revoke all on function public.etranom_house_build_finish_v253(integer) from public, anon;
grant execute on function public.etranom_house_build_choose_v253(integer) to authenticated;
grant execute on function public.etranom_house_build_deliver_v253(integer,text,integer) to authenticated;
grant execute on function public.etranom_house_build_stage_v253(integer) to authenticated;
grant execute on function public.etranom_house_build_finish_v253(integer) to authenticated;
commit;
