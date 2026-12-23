-- ETRANOM v371: server-authoritative Tehran week for «بیداری خاکستر».
-- Client p_week is display-only: state/strike always use the server's current
-- Tehran week (Thursday 00:00 Asia/Tehran, same week numbering as before);
-- claim also accepts the previous week as a grace window. Arbitrary past or
-- future weeks can no longer be created, killed and claimed endlessly.
-- Strike damage is capped by the hero's server profile level and the top-list
-- name comes from the profile, not from the client. Run once in Supabase
-- Dashboard -> SQL Editor. Idempotent, one transaction.
begin;
create or replace function public.etranom_wb_current_week_v371()
returns bigint language sql stable set search_path = public as $$
  select floor((extract(epoch from now()) + 12600) / 604800)::bigint
$$;
create or replace function public.etranom_wb_ensure_v212(p_week bigint)
returns public.etranom_world_boss_v212 language plpgsql security definer
set search_path = public as $$
declare b public.etranom_world_boss_v212; cur bigint;
begin
  cur := public.etranom_wb_current_week_v371();
  if p_week is null or p_week < cur - 1 or p_week > cur then
    raise exception 'invalid titan week';
  end if;
  insert into public.etranom_world_boss_v212(week) values (p_week)
  on conflict (week) do nothing;
  select * into b from public.etranom_world_boss_v212 where week = p_week;
  return b;
end $$;
create or replace function public.etranom_wb_state_v212(p_week bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b public.etranom_world_boss_v212; me public.etranom_world_boss_hits_v212;
  cur bigint; prev public.etranom_world_boss_v212;
  prev_me public.etranom_world_boss_hits_v212;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  cur := public.etranom_wb_current_week_v371();
  b := public.etranom_wb_ensure_v212(cur);
  select * into me from public.etranom_world_boss_hits_v212
   where week = cur and user_id = auth.uid();
  select * into prev from public.etranom_world_boss_v212 where week = cur - 1;
  select * into prev_me from public.etranom_world_boss_hits_v212
   where week = cur - 1 and user_id = auth.uid();
  return jsonb_build_object('week', cur, 'hp', b.hp, 'max_hp', b.max_hp,
    'dead', b.hp <= 0,
    'phase', case when b.hp > b.max_hp*2/3 then 1
                  when b.hp > b.max_hp/3 then 2 else 3 end,
    'my_damage', coalesce(me.damage,0), 'my_hits', coalesce(me.hits,0),
    'claimed', coalesce(me.claimed,false),
    'prev_claimable', coalesce(prev.hp <= 0 and prev_me.damage > 0
                               and not prev_me.claimed, false),
    'top', coalesce((select jsonb_agg(jsonb_build_object(
        'name', hero_name, 'damage', damage) order by damage desc)
      from (select hero_name, damage from public.etranom_world_boss_hits_v212
             where week = cur order by damage desc limit 5) t), '[]'::jsonb));
end $$;
create or replace function public.etranom_wb_strike_v212(
  p_week bigint, p_damage integer, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b public.etranom_world_boss_v212; me public.etranom_world_boss_hits_v212;
  dmg integer; cur bigint; lvl integer; hero text;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  cur := public.etranom_wb_current_week_v371();
  select coalesce(player_level,1), coalesce(nullif(display_name,''), username, '')
    into lvl, hero
    from public.player_profiles where user_id = auth.uid();
  if lvl is null then raise exception 'hero profile missing'; end if;
  perform public.etranom_wb_ensure_v212(cur);
  select * into b from public.etranom_world_boss_v212
   where week = cur for update;
  if b.hp <= 0 then raise exception 'titan already dead'; end if;
  select * into me from public.etranom_world_boss_hits_v212
   where week = cur and user_id = auth.uid();
  if me.last_hit is not null and me.last_hit > now() - interval '20 seconds' then
    return jsonb_build_object('cooldown', true, 'week', cur);
  end if;
  dmg := least(300 + 25 * least(100, greatest(1, lvl)),
               greatest(1, coalesce(p_damage,1)));
  update public.etranom_world_boss_v212
     set hp = greatest(0, hp - dmg) where week = cur returning * into b;
  insert into public.etranom_world_boss_hits_v212
    (week,user_id,hero_name,damage,hits,last_hit)
  values (cur, auth.uid(), left(coalesce(hero,''),40), dmg, 1, now())
  on conflict (week,user_id) do update set
    damage = public.etranom_world_boss_hits_v212.damage + dmg,
    hits = public.etranom_world_boss_hits_v212.hits + 1,
    hero_name = excluded.hero_name, last_hit = now();
  return jsonb_build_object('week', cur, 'damage', dmg, 'hp', b.hp,
    'phase', case when b.hp > b.max_hp*2/3 then 1
                  when b.hp > b.max_hp/3 then 2 else 3 end,
    'dead', b.hp <= 0);
end $$;
create or replace function public.etranom_wb_claim_v212(p_week bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare b public.etranom_world_boss_v212; me public.etranom_world_boss_hits_v212;
  share numeric; cur bigint; target bigint;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  cur := public.etranom_wb_current_week_v371();
  target := coalesce(p_week, cur);
  if target < cur - 1 or target > cur then
    raise exception 'invalid titan week';
  end if;
  perform public.etranom_wb_ensure_v212(target);
  select * into b from public.etranom_world_boss_v212
   where week = target for update;
  if b.hp > 0 then raise exception 'titan still alive'; end if;
  select * into me from public.etranom_world_boss_hits_v212
   where week = target and user_id = auth.uid() for update;
  if me.user_id is null or me.damage <= 0 then raise exception 'no contribution'; end if;
  if me.claimed then raise exception 'already claimed'; end if;
  share := me.damage::numeric / b.max_hp;
  update public.etranom_world_boss_hits_v212 set claimed = true
   where week = target and user_id = auth.uid();
  return jsonb_build_object('week', target,
    'coins', 200 + round(20000 * share)::integer,
    'xp', 100 + round(5000 * share)::integer,
    'soul', 1 + floor(10 * share)::integer);
end $$;
revoke all on function public.etranom_wb_current_week_v371() from public, anon;
revoke all on function public.etranom_wb_ensure_v212(bigint) from public, anon;
revoke all on function public.etranom_wb_state_v212(bigint) from public, anon;
revoke all on function public.etranom_wb_strike_v212(bigint,integer,text) from public, anon;
revoke all on function public.etranom_wb_claim_v212(bigint) from public, anon;
grant execute on function public.etranom_wb_state_v212(bigint) to authenticated;
grant execute on function public.etranom_wb_strike_v212(bigint,integer,text) to authenticated;
grant execute on function public.etranom_wb_claim_v212(bigint) to authenticated;
commit;
