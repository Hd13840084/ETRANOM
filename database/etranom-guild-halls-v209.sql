-- ETRANOM v209: «تالارهای خاکستر انجمن» guild ash halls + echo soldiers.
-- Distinct from generic guild buildings: halls grow by members' soul-link
-- (پیوند روحی) contributions of coins + ash skin; soldiers are echo
-- constructs (سرباز پژواکی) trained from member echoes, not hired troops;
-- a daily ash-raid defense (دفاع خاکستر) is resolved server-side from
-- hall levels + echo soldiers and pays the treasury.
-- Guild identity = leader_id (client guild roster is realtime; hall state
-- is server-side). Reuses v203 save adjust/state helpers (already executed).
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent, one transaction.
begin;

create table if not exists public.etranom_guild_halls_v209 (
  leader_id uuid primary key,
  guild_name text not null default 'انجمن',
  treasury_coins bigint not null default 0 check (treasury_coins >= 0),
  treasury_skin bigint not null default 0 check (treasury_skin >= 0),
  soul_link bigint not null default 0 check (soul_link >= 0),
  flame_lv integer not null default 0 check (flame_lv between 0 and 10),
  stone_lv integer not null default 0 check (stone_lv between 0 and 10),
  echo_lv integer not null default 0 check (echo_lv between 0 and 10),
  soul_lv integer not null default 0 check (soul_lv between 0 and 10),
  echo_soldiers integer not null default 0 check (echo_soldiers >= 0),
  defense_day date,
  defense_wins integer not null default 0,
  defense_losses integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.etranom_guild_halls_v209 enable row level security;
drop policy if exists etranom_guild_halls_v209_read on public.etranom_guild_halls_v209;
create policy etranom_guild_halls_v209_read on public.etranom_guild_halls_v209
  for select using (auth.uid() is not null);

create or replace function public.etranom_v209_hall_json(h public.etranom_guild_halls_v209)
returns jsonb language sql immutable as $$
  select jsonb_build_object(
    'leaderId', h.leader_id, 'name', h.guild_name,
    'treasuryCoins', h.treasury_coins, 'treasurySkin', h.treasury_skin,
    'soulLink', h.soul_link,
    'flame', h.flame_lv, 'stone', h.stone_lv, 'echo', h.echo_lv, 'soul', h.soul_lv,
    'soldiers', h.echo_soldiers,
    'defenseDay', h.defense_day, 'defenseWins', h.defense_wins,
    'defenseLosses', h.defense_losses,
    'power', h.flame_lv*12 + h.stone_lv*12 + h.echo_lv*10 + h.soul_lv*10
             + h.echo_soldiers*6 + least(h.soul_link,200))
$$;

-- Get or found the hall. Only the guild leader founds it; any authenticated
-- member who knows the leader id can read/contribute (roster is client-side).
create or replace function public.etranom_guild_hall_get_v209(p_leader uuid, p_name text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_guild_halls_v209%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  select * into h from public.etranom_guild_halls_v209 where leader_id = p_leader;
  if not found then
    if auth.uid() <> p_leader then
      raise exception 'تالارهای خاکستر هنوز ساخته نشده؛ رهبر انجمن باید آن را بنیان بگذارد.';
    end if;
    insert into public.etranom_guild_halls_v209(leader_id, guild_name)
    values (p_leader, left(coalesce(nullif(trim(p_name),''),'انجمن'),24))
    returning * into h;
  end if;
  return public.etranom_v209_hall_json(h);
end $$;

-- Contribute coins and/or ash skin from own save into the treasury.
-- Each contribution grows soul-link: 1 per 10 coins, 2 per skin.
create or replace function public.etranom_guild_hall_contribute_v209(
  p_leader uuid, p_coins bigint, p_skin bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_guild_halls_v209%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  if coalesce(p_coins,0) < 0 or coalesce(p_skin,0) < 0
     or (coalesce(p_coins,0) = 0 and coalesce(p_skin,0) = 0) then
    raise exception 'مقدار مشارکت درست نیست.';
  end if;
  select * into h from public.etranom_guild_halls_v209
    where leader_id = p_leader for update;
  if not found then raise exception 'تالارهای خاکستر این انجمن ساخته نشده است.'; end if;
  perform public.etranom_v203_adjust(auth.uid(), 'skin', -coalesce(p_skin,0),
                                     -coalesce(p_coins,0), 0);
  update public.etranom_guild_halls_v209 set
    treasury_coins = treasury_coins + coalesce(p_coins,0),
    treasury_skin  = treasury_skin + coalesce(p_skin,0),
    soul_link = soul_link + coalesce(p_coins,0)/10 + coalesce(p_skin,0)*2,
    updated_at = now()
  where leader_id = p_leader returning * into h;
  return jsonb_build_object('hall', public.etranom_v209_hall_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

-- Upgrade one hall from treasury. Cost: coins 150*(lv+1)^2, skin 3*(lv+1).
-- Leader only.
create or replace function public.etranom_guild_hall_upgrade_v209(
  p_leader uuid, p_hall text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_guild_halls_v209%rowtype; lv integer;
  cost_coins bigint; cost_skin bigint;
begin
  if auth.uid() is null or auth.uid() <> p_leader then
    raise exception 'فقط رهبر انجمن تالار را ارتقا می‌دهد.';
  end if;
  if p_hall not in ('flame','stone','echo','soul') then
    raise exception 'تالار ناشناخته است.';
  end if;
  select * into h from public.etranom_guild_halls_v209
    where leader_id = p_leader for update;
  if not found then raise exception 'تالارهای خاکستر ساخته نشده است.'; end if;
  lv := case p_hall when 'flame' then h.flame_lv when 'stone' then h.stone_lv
                    when 'echo' then h.echo_lv else h.soul_lv end;
  if lv >= 10 then raise exception 'این تالار به بالاترین سطح رسیده است.'; end if;
  cost_coins := 150 * (lv+1) * (lv+1);
  cost_skin  := 3 * (lv+1);
  if h.treasury_coins < cost_coins or h.treasury_skin < cost_skin then
    raise exception 'خزانه کافی نیست؛ ارتقا 🪙 % و پوست خاکستر % می‌خواهد.', cost_coins, cost_skin;
  end if;
  update public.etranom_guild_halls_v209 set
    treasury_coins = treasury_coins - cost_coins,
    treasury_skin  = treasury_skin - cost_skin,
    flame_lv = flame_lv + (p_hall='flame')::integer,
    stone_lv = stone_lv + (p_hall='stone')::integer,
    echo_lv  = echo_lv  + (p_hall='echo')::integer,
    soul_lv  = soul_lv  + (p_hall='soul')::integer,
    updated_at = now()
  where leader_id = p_leader returning * into h;
  return jsonb_build_object('hall', public.etranom_v209_hall_json(h));
end $$;

-- Train echo soldiers from treasury: 40 coins + 1 skin each.
-- Cap = 5 + echo_lv*5 (echo hall houses more echoes). Leader only.
create or replace function public.etranom_guild_hall_train_v209(
  p_leader uuid, p_count integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_guild_halls_v209%rowtype; cap integer;
begin
  if auth.uid() is null or auth.uid() <> p_leader then
    raise exception 'فقط رهبر انجمن سرباز پژواکی می‌سازد.';
  end if;
  if coalesce(p_count,0) < 1 or p_count > 50 then
    raise exception 'تعداد سرباز درست نیست.';
  end if;
  select * into h from public.etranom_guild_halls_v209
    where leader_id = p_leader for update;
  if not found then raise exception 'تالارهای خاکستر ساخته نشده است.'; end if;
  cap := 5 + h.echo_lv * 5;
  if h.echo_soldiers + p_count > cap then
    raise exception 'تالار پژواک جا ندارد؛ ظرفیت % سرباز است. اول تالار پژواک را ارتقا بده.', cap;
  end if;
  if h.treasury_coins < 40*p_count or h.treasury_skin < p_count then
    raise exception 'خزانه کافی نیست؛ هر سرباز پژواکی 🪙 ۴۰ و ۱ پوست خاکستر می‌خواهد.';
  end if;
  update public.etranom_guild_halls_v209 set
    treasury_coins = treasury_coins - 40*p_count,
    treasury_skin  = treasury_skin - p_count,
    echo_soldiers  = echo_soldiers + p_count,
    updated_at = now()
  where leader_id = p_leader returning * into h;
  return jsonb_build_object('hall', public.etranom_v209_hall_json(h));
end $$;

-- Daily ash-raid defense: raid power grows with hall power; win pays
-- treasury coins + soul-link, loss costs a few echo soldiers.
create or replace function public.etranom_guild_hall_defense_v209(p_leader uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_guild_halls_v209%rowtype;
  power bigint; raid bigint; won boolean; reward bigint; lost integer;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  select * into h from public.etranom_guild_halls_v209
    where leader_id = p_leader for update;
  if not found then raise exception 'تالارهای خاکستر ساخته نشده است.'; end if;
  if h.defense_day = current_date then
    raise exception 'دفاع خاکستر امروز انجام شده؛ فردا موج تازه‌ای می‌آید.';
  end if;
  power := h.flame_lv*12 + h.stone_lv*12 + h.echo_lv*10 + h.soul_lv*10
           + h.echo_soldiers*6 + least(h.soul_link,200);
  raid := 30 + power/2 + floor(random()*60)::bigint;
  won := power + floor(random()*40)::bigint >= raid;
  reward := case when won then 100 + power else 0 end;
  lost := case when won then 0 else least(h.echo_soldiers, 1 + floor(random()*3)::integer) end;
  update public.etranom_guild_halls_v209 set
    defense_day = current_date,
    defense_wins = defense_wins + won::integer,
    defense_losses = defense_losses + (not won)::integer,
    treasury_coins = treasury_coins + reward,
    soul_link = soul_link + case when won then 5 else 1 end,
    echo_soldiers = echo_soldiers - lost,
    updated_at = now()
  where leader_id = p_leader returning * into h;
  return jsonb_build_object('hall', public.etranom_v209_hall_json(h),
    'won', won, 'power', power, 'raid', raid, 'reward', reward, 'lost', lost);
end $$;

revoke all on function public.etranom_guild_hall_get_v209(uuid,text) from public, anon;
revoke all on function public.etranom_guild_hall_contribute_v209(uuid,bigint,bigint) from public, anon;
revoke all on function public.etranom_guild_hall_upgrade_v209(uuid,text) from public, anon;
revoke all on function public.etranom_guild_hall_train_v209(uuid,integer) from public, anon;
revoke all on function public.etranom_guild_hall_defense_v209(uuid) from public, anon;
grant execute on function public.etranom_guild_hall_get_v209(uuid,text) to authenticated;
grant execute on function public.etranom_guild_hall_contribute_v209(uuid,bigint,bigint) to authenticated;
grant execute on function public.etranom_guild_hall_upgrade_v209(uuid,text) to authenticated;
grant execute on function public.etranom_guild_hall_train_v209(uuid,integer) to authenticated;
grant execute on function public.etranom_guild_hall_defense_v209(uuid) to authenticated;
commit;
