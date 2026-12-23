-- ETRANOM v212: «بیداری خاکستر» shared world-boss titan.
-- Weekly titan, shared server HP, contribution-share rewards.
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent, one transaction.
begin;
create table if not exists public.etranom_world_boss_v212 (
  week bigint primary key,
  max_hp bigint not null default 500000,
  hp bigint not null default 500000,
  created_at timestamptz not null default now()
);
create table if not exists public.etranom_world_boss_hits_v212 (
  week bigint not null,
  user_id uuid not null,
  hero_name text not null default '',
  damage bigint not null default 0,
  hits integer not null default 0,
  claimed boolean not null default false,
  last_hit timestamptz,
  primary key (week, user_id)
);
alter table public.etranom_world_boss_v212 enable row level security;
alter table public.etranom_world_boss_hits_v212 enable row level security;
drop policy if exists etranom_wb_v212_read on public.etranom_world_boss_v212;
create policy etranom_wb_v212_read on public.etranom_world_boss_v212
  for select using (true);
drop policy if exists etranom_wb_hits_v212_own on public.etranom_world_boss_hits_v212;
create policy etranom_wb_hits_v212_own on public.etranom_world_boss_hits_v212
  for select using (user_id = auth.uid());
create or replace function public.etranom_wb_ensure_v212(p_week bigint)
returns public.etranom_world_boss_v212 language plpgsql security definer
set search_path = public as $$
declare b public.etranom_world_boss_v212;
begin
  insert into public.etranom_world_boss_v212(week) values (p_week)
  on conflict (week) do nothing;
  select * into b from public.etranom_world_boss_v212 where week = p_week;
  return b;
end $$;
create or replace function public.etranom_wb_state_v212(p_week bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b public.etranom_world_boss_v212; me public.etranom_world_boss_hits_v212;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  b := public.etranom_wb_ensure_v212(p_week);
  select * into me from public.etranom_world_boss_hits_v212
   where week = p_week and user_id = auth.uid();
  return jsonb_build_object('hp', b.hp, 'max_hp', b.max_hp,
    'dead', b.hp <= 0,
    'phase', case when b.hp > b.max_hp*2/3 then 1
                  when b.hp > b.max_hp/3 then 2 else 3 end,
    'my_damage', coalesce(me.damage,0), 'my_hits', coalesce(me.hits,0),
    'claimed', coalesce(me.claimed,false),
    'top', coalesce((select jsonb_agg(jsonb_build_object(
        'name', hero_name, 'damage', damage) order by damage desc)
      from (select hero_name, damage from public.etranom_world_boss_hits_v212
             where week = p_week order by damage desc limit 5) t), '[]'::jsonb));
end $$;
create or replace function public.etranom_wb_strike_v212(
  p_week bigint, p_damage integer, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b public.etranom_world_boss_v212; me public.etranom_world_boss_hits_v212;
  dmg integer;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  b := public.etranom_wb_ensure_v212(p_week);
  if b.hp <= 0 then raise exception 'titan already dead'; end if;
  select * into me from public.etranom_world_boss_hits_v212
   where week = p_week and user_id = auth.uid();
  if me.last_hit is not null and me.last_hit > now() - interval '20 seconds' then
    return jsonb_build_object('cooldown', true);
  end if;
  dmg := least(5000, greatest(1, p_damage));
  update public.etranom_world_boss_v212
     set hp = greatest(0, hp - dmg) where week = p_week returning * into b;
  insert into public.etranom_world_boss_hits_v212
    (week,user_id,hero_name,damage,hits,last_hit)
  values (p_week, auth.uid(), left(coalesce(p_name,''),40), dmg, 1, now())
  on conflict (week,user_id) do update set
    damage = public.etranom_world_boss_hits_v212.damage + dmg,
    hits = public.etranom_world_boss_hits_v212.hits + 1,
    hero_name = excluded.hero_name, last_hit = now();
  return jsonb_build_object('damage', dmg, 'hp', b.hp,
    'phase', case when b.hp > b.max_hp*2/3 then 1
                  when b.hp > b.max_hp/3 then 2 else 3 end,
    'dead', b.hp <= 0);
end $$;
create or replace function public.etranom_wb_claim_v212(p_week bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b public.etranom_world_boss_v212; me public.etranom_world_boss_hits_v212;
  share numeric;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  b := public.etranom_wb_ensure_v212(p_week);
  if b.hp > 0 then raise exception 'titan still alive'; end if;
  select * into me from public.etranom_world_boss_hits_v212
   where week = p_week and user_id = auth.uid() for update;
  if me.user_id is null or me.damage <= 0 then raise exception 'no contribution'; end if;
  if me.claimed then raise exception 'already claimed'; end if;
  share := me.damage::numeric / b.max_hp;
  update public.etranom_world_boss_hits_v212 set claimed = true
   where week = p_week and user_id = auth.uid();
  return jsonb_build_object(
    'coins', 200 + round(20000 * share)::integer,
    'xp', 100 + round(5000 * share)::integer,
    'soul', 1 + floor(10 * share)::integer);
end $$;
revoke all on function public.etranom_wb_state_v212(bigint) from public, anon;
revoke all on function public.etranom_wb_strike_v212(bigint,integer,text) from public, anon;
revoke all on function public.etranom_wb_claim_v212(bigint) from public, anon;
grant execute on function public.etranom_wb_state_v212(bigint) to authenticated;
grant execute on function public.etranom_wb_strike_v212(bigint,integer,text) to authenticated;
grant execute on function public.etranom_wb_claim_v212(bigint) to authenticated;
commit;
