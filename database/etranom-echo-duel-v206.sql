-- ETRANOM v206: «نبرد پژواک» (echo duel) + «آرنای پژواک» (open arena)
-- Distinct ETRANOM PvP, NOT a copy of any bot-game duel:
--   * Asynchronous echo duel: you fight the ECHO (پژواک) of the rival hero,
--     resolved server-side from both heroes' real class/level/bonuses.
--   * Echo strike (پژواک ضربه): every 3rd round each fighter's strongest
--     hit so far repeats at 50% (75% with the echo stance).
--   * Ash resonance shield (سپر طنین خاکستر): ashBond from the ash market
--     becomes a starting shield, so trade loyalty literally protects you.
--   * Stances: flame (تهاجمی) / stone (سنگی) / echo (پژواکی).
--   * Wager escrow, 5% ash tax burned, echo rating (امتیاز پژواک, Elo-like),
--     flame streak (زنجیره شعله). No death penalty, no XP loss: honor only.
-- Run once in Supabase Dashboard -> SQL Editor AFTER v203+v204 (uses the
-- v203 coin adjust helper). Idempotent, one transaction.

begin;

create table if not exists public.etranom_echo_duels_v206 (
  id uuid primary key default gen_random_uuid(),
  challenger_id uuid not null,
  opponent_id uuid,
  challenger_name text not null,
  opponent_name text,
  wager bigint not null default 0 check (wager >= 0),
  stance_challenger text not null default 'flame',
  stance_opponent text,
  status text not null default 'open'
    check (status in ('open','pending','done','declined','cancelled','expired')),
  winner_id uuid,
  winner_name text,
  rounds integer,
  log jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '48 hours',
  resolved_at timestamptz
);
create index if not exists etranom_echo_duels_v206_status_idx
  on public.etranom_echo_duels_v206 (status, created_at desc);
alter table public.etranom_echo_duels_v206 enable row level security;
revoke all on public.etranom_echo_duels_v206 from anon, authenticated;

-- Generic numeric reader for ashCityV150 fields (lv/atkBonus/echoRating...).
create or replace function public.etranom_v206_num(p_save jsonb, p_key text, p_default bigint)
returns bigint language plpgsql immutable as $$
declare v text := p_save -> 'ashCityV150' ->> p_key;
begin
  if v is null or v !~ '^-?[0-9]+(\.[0-9]+)?$' then return p_default; end if;
  return floor(v::numeric)::bigint;
end $$;

create or replace function public.etranom_v206_set_num(p_uid uuid, p_key text, p_val bigint)
returns void language plpgsql security definer set search_path = public as $$
declare data jsonb;
begin
  select save_data into data from public.game_saves where user_id = p_uid for update;
  if data is null then return; end if;
  if jsonb_typeof(data -> 'ashCityV150') is distinct from 'object' then
    data := jsonb_set(data, '{ashCityV150}', '{}'::jsonb, true);
  end if;
  data := jsonb_set(data, array['ashCityV150', p_key], to_jsonb(p_val), true);
  update public.game_saves set save_data = data, updated_at = now() where user_id = p_uid;
end $$;

-- Hero snapshot from the real save: class core stats mirror the client
-- CLASS_STATS base/growth and deriveStats formulas; bonuses capped by level
-- so a tampered save cannot buy an echo.
create or replace function public.etranom_v206_hero(p_uid uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  s public.game_saves%rowtype; nm text; cls text; lv bigint;
  base numeric[]; growth numeric[]; st numeric[] := '{}'; i int;
  atk_b bigint; def_b bigint;
begin
  select * into s from public.game_saves where user_id = p_uid;
  if not found then
    raise exception 'ذخیره بازی پیدا نشد؛ اول قهرمانت را بساز. (game save missing)';
  end if;
  select display_name into nm from public.player_profiles where user_id = p_uid;
  cls := coalesce(s.save_data -> 'ashCityV150' ->> 'cls', 'warrior');
  lv := least(100, greatest(1, public.etranom_v206_num(s.save_data, 'lv', 1)));
  select b, g into base, growth from (values
    ('warrior',  array[16,10,8,10,15,13,11,10,11,9],  array[1.7,.8,.5,.7,1.5,1.2,.8,.7,.9,.5]),
    ('wizard',   array[8,10,17,14,10,9,12,10,12,10],  array[.5,.8,1.9,1.3,.9,.7,1,.7,1,.5]),
    ('assassin', array[12,16,9,8,10,10,14,15,8,12],   array[1,1.6,.6,.5,.85,.85,1.25,1.35,.6,.85]),
    ('gunner',   array[11,13,11,8,10,11,16,12,9,11],  array[.9,1.15,.9,.5,.9,.95,1.65,1.05,.7,.8]),
    ('monk',     array[13,14,9,13,12,14,12,13,11,9],  array[1.1,1.15,.6,1.1,1,1.3,1,1.1,.85,.5]),
    ('paladin',  array[14,8,10,14,14,12,10,8,13,9],   array[1.35,.55,.8,1.35,1.35,1.1,.75,.55,1.25,.55]),
    ('priest',   array[8,9,13,16,10,10,10,9,13,10],   array[.55,.65,1.3,1.75,.9,.9,.75,.65,1.3,.65]),
    ('ranger',   array[12,14,9,10,11,12,15,13,10,11], array[1,1.25,.6,.75,.95,1,1.45,1.2,.75,.75]),
    ('shaman',   array[10,10,14,14,11,11,11,10,12,10],array[.8,.8,1.45,1.45,1,1,.8,.7,1.1,.65]),
    ('summoner', array[8,10,15,14,10,9,11,10,11,11],  array[.55,.8,1.65,1.45,.9,.75,.9,.75,1,.8])
  ) as t(k, b, g) where k = cls;
  if base is null then
    cls := 'warrior';
    base := array[16,10,8,10,15,13,11,10,11,9];
    growth := array[1.7,.8,.5,.7,1.5,1.2,.8,.7,.9,.5];
  end if;
  for i in 1..10 loop
    st[i] := greatest(1, round(base[i] + growth[i] * (lv - 1)));
  end loop;
  atk_b := least(lv * 2, greatest(0, public.etranom_v206_num(s.save_data, 'atkBonus', 0)));
  def_b := least(lv * 2, greatest(0, public.etranom_v206_num(s.save_data, 'defBonus', 0)));
  return jsonb_build_object(
    'uid', p_uid, 'name', coalesce(nm, 'قهرمان خاکستر'), 'cls', cls, 'lv', lv,
    'hp', round(40 + st[5]*4 + st[6]*2 + lv*6),
    'physAtk', round(5 + st[1]*.85 + st[7]*.15) + atk_b,
    'magAtk', round(5 + st[3]*.9 + st[4]*.2) + atk_b,
    'physDef', round(st[5]*.35 + st[6]*.25 + st[9]*.15) + def_b,
    'magDef', round(st[4]*.35 + st[9]*.35 + st[3]*.1) + def_b,
    'crit', least(35, greatest(3, 3 + st[2]*.18 + st[7]*.12 + st[10]*.1)),
    'dodge', least(30, greatest(2, 2 + st[2]*.15 + st[8]*.12)),
    'acc', least(97, greatest(80, 80 + st[7]*.5 + st[2]*.2)),
    'spd', st[8],
    'magic', cls in ('wizard','priest','shaman','summoner'),
    'ashBond', greatest(0, public.etranom_v206_num(s.save_data, 'ashBond', 0)),
    'rating', greatest(100, public.etranom_v206_num(s.save_data, 'echoRating', 1000)),
    'streak', greatest(0, public.etranom_v206_num(s.save_data, 'echoStreak', 0)),
    'wins', greatest(0, public.etranom_v206_num(s.save_data, 'echoWins', 0)),
    'losses', greatest(0, public.etranom_v206_num(s.save_data, 'echoLosses', 0)));
end $$;

create or replace function public.etranom_v206_state(p_uid uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare h jsonb := public.etranom_v206_hero(p_uid);
begin
  return jsonb_build_object(
    'coins', public.etranom_v203_field(
      (select save_data from public.game_saves where user_id = p_uid), 'coins'),
    'echoRating', h -> 'rating', 'echoStreak', h -> 'streak',
    'echoWins', h -> 'wins', 'echoLosses', h -> 'losses',
    'updated_at', (select updated_at from public.game_saves where user_id = p_uid));
end $$;

-- Expire stale duels and refund escrowed wagers.
create or replace function public.etranom_v206_expire()
returns integer language plpgsql security definer set search_path = public as $$
declare d record; n int := 0;
begin
  for d in select * from public.etranom_echo_duels_v206
            where status in ('open','pending') and expires_at <= now()
            for update skip locked loop
    update public.etranom_echo_duels_v206
       set status = 'expired', resolved_at = now() where id = d.id;
    if d.wager > 0 then
      perform public.etranom_v203_adjust(d.challenger_id, null, 0, d.wager, 0);
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

create or replace function public.etranom_v206_check_stance(p_stance text)
returns text language plpgsql immutable as $$
begin
  if p_stance is null or p_stance not in ('flame','stone','echo') then
    raise exception 'حالت نبرد را انتخاب کن: شعله، سنگ یا پژواک. (invalid stance)';
  end if;
  return p_stance;
end $$;

-- Create a duel: named hero = pending challenge, empty name = open arena.
create or replace function public.etranom_v206_create(
  p_hero_name text, p_wager bigint, p_stance text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  uid uuid := public.etranom_v203_require_uid();
  me jsonb := public.etranom_v206_hero(uid);
  opp uuid; opp_name text; did uuid; open_n int;
begin
  perform public.etranom_v206_expire();
  perform public.etranom_v206_check_stance(p_stance);
  if p_wager is null or p_wager < 0 or p_wager > 100000 then
    raise exception 'شرط باید بین ۰ تا ۱۰۰٬۰۰۰ سکه باشد. (invalid wager)';
  end if;
  select count(*) into open_n from public.etranom_echo_duels_v206
   where challenger_id = uid and status in ('open','pending');
  if open_n >= 5 then
    raise exception 'همین حالا ۵ چالش باز داری؛ اول تکلیف آن‌ها را روشن کن. (too many open duels)';
  end if;
  if p_hero_name is not null and length(trim(p_hero_name)) >= 2 then
    select user_id, display_name into opp, opp_name
      from public.player_profiles
     where lower(display_name) = lower(trim(p_hero_name)) limit 1;
    if opp is null then
      raise exception 'قهرمانی با این نام پیدا نشد. (hero not found)';
    end if;
    if opp = uid then
      raise exception 'با پژواک خودت نمی‌توانی دوئل کنی. (self duel)';
    end if;
  end if;
  if p_wager > 0 then
    perform public.etranom_v203_adjust(uid, null, 0, -p_wager, 0);
  end if;
  insert into public.etranom_echo_duels_v206
    (challenger_id, opponent_id, challenger_name, opponent_name, wager,
     stance_challenger, status)
  values (uid, opp, me ->> 'name', opp_name, p_wager, p_stance,
          case when opp is null then 'open' else 'pending' end)
  returning id into did;
  return jsonb_build_object('state', public.etranom_v206_state(uid), 'duel_id', did);
end $$;

-- One strike of attacker a on defender d; returns damage dealt.
create or replace function public.etranom_v206_strike(a jsonb, d jsonb, a_stance text, d_stance text)
returns bigint language plpgsql volatile as $$
declare
  hit numeric := least(99, greatest(5, (a ->> 'acc')::numeric - (d ->> 'dodge')::numeric));
  raw numeric; guard numeric; crit boolean;
begin
  if random() * 100 > hit then return 0; end if;
  crit := random() * 100 < (a ->> 'crit')::numeric;
  raw := (case when (a ->> 'magic')::boolean then (a ->> 'magAtk')::numeric
               else (a ->> 'physAtk')::numeric end)
         * (0.9 + random() * 0.2) * (case when crit then 1.6 else 1 end)
         * (case a_stance when 'flame' then 1.15 when 'stone' then 0.9 else 0.95 end);
  guard := (case when (a ->> 'magic')::boolean then (d ->> 'magDef')::numeric
                 else (d ->> 'physDef')::numeric end)
           * (case d_stance when 'stone' then 1.2 when 'flame' then 0.9 else 1 end);
  return greatest(1, round(raw * 100 / (100 + guard * 2.5)))::bigint;
end $$;

-- Accept and resolve: escrow opponent wager, simulate the echo battle,
-- pay the pot minus 5% ash tax, move ratings/streaks/wins/losses.
create or replace function public.etranom_v206_accept(p_duel_id uuid, p_stance text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  uid uuid := public.etranom_v203_require_uid();
  d public.etranom_echo_duels_v206%rowtype;
  a jsonb; b jsonb; hp_a numeric; hp_b numeric; sh_a numeric; sh_b numeric;
  best_a bigint := 0; best_b bigint := 0; dmg bigint; absorbed numeric;
  rnd int := 0; log_lines jsonb := '[]'::jsonb; winner uuid; loser uuid;
  pot bigint; tax bigint; exp_a numeric; delta int; first_a boolean;
begin
  perform public.etranom_v206_check_stance(p_stance);
  select * into d from public.etranom_echo_duels_v206 where id = p_duel_id for update;
  if not found then raise exception 'این چالش پیدا نشد. (duel not found)'; end if;
  if d.status not in ('open','pending') then
    raise exception 'این چالش دیگر باز نیست. (duel closed)';
  end if;
  if d.expires_at <= now() then
    perform public.etranom_v206_expire();
    raise exception 'این چالش منقضی شده و شرط به چالش‌گر برگشت. (duel expired)';
  end if;
  if d.challenger_id = uid then
    raise exception 'چالش خودت را نمی‌توانی بپذیری. (own duel)';
  end if;
  if d.opponent_id is not null and d.opponent_id <> uid then
    raise exception 'این چالش برای قهرمان دیگری است. (not your duel)';
  end if;
  -- Lock both saves in uid order, then escrow the opponent wager.
  perform 1 from public.game_saves
   where user_id in (d.challenger_id, uid) order by user_id for update;
  if d.wager > 0 then
    perform public.etranom_v203_adjust(uid, null, 0, -d.wager, 0);
  end if;
  a := public.etranom_v206_hero(d.challenger_id);
  b := public.etranom_v206_hero(uid);
  hp_a := (a ->> 'hp')::numeric; hp_b := (b ->> 'hp')::numeric;
  sh_a := least(30, (a ->> 'ashBond')::numeric);
  sh_b := least(30, (b ->> 'ashBond')::numeric);
  log_lines := log_lines || to_jsonb('🌀 پژواک ' || (a ->> 'name') || ' (سطح ' ||
    (a ->> 'lv') || ') برابر پژواک ' || (b ->> 'name') || ' (سطح ' || (b ->> 'lv') ||
    ') ایستاد؛ سپر طنین خاکستر: ' || sh_a::int || ' برابر ' || sh_b::int);
  first_a := (a ->> 'spd')::numeric >= (b ->> 'spd')::numeric;
  while hp_a > 0 and hp_b > 0 and rnd < 30 loop
    rnd := rnd + 1;
    for i in 1..2 loop
      exit when hp_a <= 0 or hp_b <= 0;
      if (i = 1) = first_a then
        dmg := public.etranom_v206_strike(a, b, d.stance_challenger, p_stance);
        best_a := greatest(best_a, dmg);
        absorbed := least(sh_b, dmg); sh_b := sh_b - absorbed;
        hp_b := hp_b - (dmg - absorbed);
        log_lines := log_lines || to_jsonb('دور ' || rnd || ': ' || (a ->> 'name') ||
          case when dmg = 0 then ' خطا زد؛ پژواک حریف جاخالی داد.'
               else ' ' || dmg || ' آسیب زد' ||
                    case when absorbed > 0 then ' (سپر طنین ' || absorbed::int || ' را گرفت)' else '' end ||
                    '؛ جان ' || (b ->> 'name') || ' ' || greatest(0, round(hp_b)) end);
      else
        dmg := public.etranom_v206_strike(b, a, p_stance, d.stance_challenger);
        best_b := greatest(best_b, dmg);
        absorbed := least(sh_a, dmg); sh_a := sh_a - absorbed;
        hp_a := hp_a - (dmg - absorbed);
        log_lines := log_lines || to_jsonb('دور ' || rnd || ': ' || (b ->> 'name') ||
          case when dmg = 0 then ' خطا زد؛ پژواک حریف جاخالی داد.'
               else ' ' || dmg || ' آسیب زد' ||
                    case when absorbed > 0 then ' (سپر طنین ' || absorbed::int || ' را گرفت)' else '' end ||
                    '؛ جان ' || (a ->> 'name') || ' ' || greatest(0, round(hp_a)) end);
      end if;
    end loop;
    -- Echo strike: strongest hit so far repeats every 3rd round.
    if rnd % 3 = 0 and hp_a > 0 and hp_b > 0 then
      dmg := round(best_a * case when d.stance_challenger = 'echo' then 0.75 else 0.5 end);
      hp_b := hp_b - dmg;
      log_lines := log_lines || to_jsonb('🔁 پژواک ضربه ' || (a ->> 'name') ||
        ' برگشت: ' || dmg || ' آسیب؛ جان ' || (b ->> 'name') || ' ' || greatest(0, round(hp_b)));
      if hp_b > 0 then
        dmg := round(best_b * case when p_stance = 'echo' then 0.75 else 0.5 end);
        hp_a := hp_a - dmg;
        log_lines := log_lines || to_jsonb('🔁 پژواک ضربه ' || (b ->> 'name') ||
          ' برگشت: ' || dmg || ' آسیب؛ جان ' || (a ->> 'name') || ' ' || greatest(0, round(hp_a)));
      end if;
    end if;
  end loop;
  if hp_a = hp_b then
    winner := case when (a ->> 'rating')::int >= (b ->> 'rating')::int
                   then d.challenger_id else uid end;
  elsif hp_a > hp_b then winner := d.challenger_id;
  else winner := uid; end if;
  loser := case when winner = uid then d.challenger_id else uid end;
  pot := d.wager * 2; tax := floor(pot * 0.05)::bigint;
  if pot - tax > 0 then
    perform public.etranom_v203_adjust(winner, null, 0, pot - tax, 0);
  end if;
  exp_a := 1 / (1 + power(10, ((b ->> 'rating')::numeric - (a ->> 'rating')::numeric) / 400));
  delta := greatest(1, round(24 * (case when winner = d.challenger_id
                                          then 1 - exp_a else exp_a end)))::int;
  perform public.etranom_v206_set_num(winner, 'echoRating',
    greatest(100, (case when winner = uid then (b ->> 'rating')::bigint
                        else (a ->> 'rating')::bigint end) + delta));
  perform public.etranom_v206_set_num(loser, 'echoRating',
    greatest(100, (case when loser = uid then (b ->> 'rating')::bigint
                        else (a ->> 'rating')::bigint end) - delta));
  perform public.etranom_v206_set_num(winner, 'echoStreak',
    (case when winner = uid then (b ->> 'streak')::bigint
          else (a ->> 'streak')::bigint end) + 1);
  perform public.etranom_v206_set_num(loser, 'echoStreak', 0);
  perform public.etranom_v206_set_num(winner, 'echoWins',
    (case when winner = uid then (b ->> 'wins')::bigint
          else (a ->> 'wins')::bigint end) + 1);
  perform public.etranom_v206_set_num(loser, 'echoLosses',
    (case when loser = uid then (b ->> 'losses')::bigint
          else (a ->> 'losses')::bigint end) + 1);
  update public.etranom_echo_duels_v206
     set status = 'done', opponent_id = uid, opponent_name = b ->> 'name',
         stance_opponent = p_stance, winner_id = winner,
         winner_name = case when winner = uid then b ->> 'name' else a ->> 'name' end,
         rounds = rnd, log = log_lines, resolved_at = now()
   where id = d.id;
  return jsonb_build_object('state', public.etranom_v206_state(uid),
    'duel', jsonb_build_object('id', d.id, 'winner_name',
      case when winner = uid then b ->> 'name' else a ->> 'name' end,
      'you_won', winner = uid, 'rounds', rnd, 'wager', d.wager,
      'pot', pot - tax, 'tax', tax, 'rating_delta', delta, 'log', log_lines));
end $$;

create or replace function public.etranom_v206_decline(p_duel_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        d public.etranom_echo_duels_v206%rowtype;
begin
  select * into d from public.etranom_echo_duels_v206 where id = p_duel_id for update;
  if not found or d.status <> 'pending' or d.opponent_id <> uid then
    raise exception 'این چالش برای رد کردن تو نیست. (not your duel)';
  end if;
  update public.etranom_echo_duels_v206
     set status = 'declined', resolved_at = now() where id = d.id;
  if d.wager > 0 then
    perform public.etranom_v203_adjust(d.challenger_id, null, 0, d.wager, 0);
  end if;
  return jsonb_build_object('state', public.etranom_v206_state(uid));
end $$;

create or replace function public.etranom_v206_cancel(p_duel_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
        d public.etranom_echo_duels_v206%rowtype;
begin
  select * into d from public.etranom_echo_duels_v206 where id = p_duel_id for update;
  if not found or d.status not in ('open','pending') or d.challenger_id <> uid then
    raise exception 'این چالش برای پس گرفتن تو نیست. (not your duel)';
  end if;
  update public.etranom_echo_duels_v206
     set status = 'cancelled', resolved_at = now() where id = d.id;
  if d.wager > 0 then
    perform public.etranom_v203_adjust(uid, null, 0, d.wager, 0);
  end if;
  return jsonb_build_object('state', public.etranom_v206_state(uid));
end $$;

-- Panel data: incoming, open arena, my duels/history, echo ladder.
create or replace function public.etranom_v206_list()
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := public.etranom_v203_require_uid();
begin
  perform public.etranom_v206_expire();
  return jsonb_build_object(
    'state', public.etranom_v206_state(uid),
    'incoming', coalesce((select jsonb_agg(row_to_json(x)) from (
      select id, challenger_name, wager, stance_challenger, created_at, expires_at
        from public.etranom_echo_duels_v206
       where opponent_id = uid and status = 'pending'
       order by created_at desc limit 20) x), '[]'::jsonb),
    'arena', coalesce((select jsonb_agg(row_to_json(x)) from (
      select id, challenger_name, wager, stance_challenger, created_at, expires_at
        from public.etranom_echo_duels_v206
       where status = 'open' and challenger_id <> uid
       order by wager desc, created_at desc limit 20) x), '[]'::jsonb),
    'mine', coalesce((select jsonb_agg(row_to_json(x)) from (
      select id, challenger_id, opponent_id, challenger_name, opponent_name,
             wager, stance_challenger, stance_opponent, status, winner_name,
             rounds, log, created_at, expires_at, resolved_at
        from public.etranom_echo_duels_v206
       where challenger_id = uid or opponent_id = uid
       order by created_at desc limit 20) x), '[]'::jsonb),
    'ladder', coalesce((select jsonb_agg(row_to_json(x)) from (
      select p.display_name as name,
             greatest(100, public.etranom_v206_num(g.save_data, 'echoRating', 1000)) as rating,
             greatest(0, public.etranom_v206_num(g.save_data, 'echoStreak', 0)) as streak,
             greatest(0, public.etranom_v206_num(g.save_data, 'echoWins', 0)) as wins
        from public.game_saves g
        join public.player_profiles p on p.user_id = g.user_id
       where public.etranom_v206_num(g.save_data, 'echoWins', 0)
           + public.etranom_v206_num(g.save_data, 'echoLosses', 0) > 0
       order by rating desc limit 20) x), '[]'::jsonb));
end $$;

revoke all on function public.etranom_v206_create(text, bigint, text) from anon;
revoke all on function public.etranom_v206_accept(uuid, text) from anon;
revoke all on function public.etranom_v206_decline(uuid) from anon;
revoke all on function public.etranom_v206_cancel(uuid) from anon;
revoke all on function public.etranom_v206_list() from anon;
grant execute on function public.etranom_v206_create(text, bigint, text) to authenticated;
grant execute on function public.etranom_v206_accept(uuid, text) to authenticated;
grant execute on function public.etranom_v206_decline(uuid) to authenticated;
grant execute on function public.etranom_v206_cancel(uuid) to authenticated;
grant execute on function public.etranom_v206_list() to authenticated;

commit;
