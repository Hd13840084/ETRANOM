-- ETRANOM v210: «خانه خاکستر» ash hearth home + soul storage.
-- Distinct from a generic house/palace: the hearth is fed with ash skin to
-- keep its ember alive; rooms grow around the ember (hearth rest, soul
-- storage, ash garden). Storage moves real items server-side between the
-- hero save and the home vault; soul shards stay soul-bound, never stored.
-- Reuses v203 save adjust/state helpers. Idempotent, one transaction.
begin;

create table if not exists public.etranom_ash_homes_v210 (
  user_id uuid primary key,
  home_lv integer not null default 1 check (home_lv between 1 and 10),
  ember integer not null default 20 check (ember >= 0),
  storage jsonb not null default '{}'::jsonb,
  garden_day date,
  rest_day date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.etranom_ash_homes_v210 enable row level security;
drop policy if exists etranom_ash_homes_v210_own on public.etranom_ash_homes_v210;
create policy etranom_ash_homes_v210_own on public.etranom_ash_homes_v210
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.etranom_v210_home_json(h public.etranom_ash_homes_v210)
returns jsonb language sql immutable as $$
  select jsonb_build_object(
    'lv', h.home_lv, 'ember', h.ember, 'storage', h.storage,
    'capacity', 20 + h.home_lv * 20,
    'used', coalesce((select sum(value::bigint) from jsonb_each_text(h.storage)),0),
    'gardenDay', h.garden_day, 'restDay', h.rest_day)
$$;

-- Buy the ash hearth (500 coins) or read it. Returns null home if not owned.
create or replace function public.etranom_ash_home_get_v210(p_buy boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  select * into h from public.etranom_ash_homes_v210 where user_id = auth.uid();
  if not found then
    if not coalesce(p_buy,false) then
      return jsonb_build_object('home', null);
    end if;
    perform public.etranom_v203_adjust(auth.uid(), null, 0, -500, 0);
    insert into public.etranom_ash_homes_v210(user_id) values (auth.uid())
    returning * into h;
    return jsonb_build_object('home', public.etranom_v210_home_json(h),
                              'state', public.etranom_v203_state(auth.uid()));
  end if;
  return jsonb_build_object('home', public.etranom_v210_home_json(h));
end $$;

-- Upgrade home: coins 300*lv^2 + ember 10*lv. Capacity and garden grow.
create or replace function public.etranom_ash_home_upgrade_v210()
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  if h.home_lv >= 10 then raise exception 'خانه خاکستر به بالاترین سطح رسیده است.'; end if;
  if h.ember < 10*h.home_lv then
    raise exception 'اخگر آتشدان کم است؛ با خوراندن پوست خاکستر اخگر را زنده کن.';
  end if;
  perform public.etranom_v203_adjust(auth.uid(), null, 0, -300*h.home_lv*h.home_lv, 0);
  update public.etranom_ash_homes_v210 set
    home_lv = home_lv + 1, ember = ember - 10*h.home_lv, updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

-- Feed the ember with ash skin: each skin = +4 ember.
create or replace function public.etranom_ash_home_feed_v210(p_skin integer)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  if coalesce(p_skin,0) < 1 or p_skin > 100 then raise exception 'مقدار درست نیست.'; end if;
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  perform public.etranom_v203_adjust(auth.uid(), 'skin', -p_skin, 0, 0);
  update public.etranom_ash_homes_v210 set
    ember = ember + p_skin*4, updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

-- Deposit/withdraw real items between hero save and soul storage.
create or replace function public.etranom_ash_home_move_v210(
  p_item text, p_qty integer, p_deposit boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype; have bigint; used bigint;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  if public.etranom_v203_item_name(p_item) is null then
    raise exception 'این کالا در انبار روح خانه نمی‌نشیند؛ تکه روح به روحت بسته است.';
  end if;
  if coalesce(p_qty,0) < 1 or p_qty > 999 then raise exception 'مقدار درست نیست.'; end if;
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  have := coalesce((h.storage ->> p_item)::bigint, 0);
  if p_deposit then
    used := coalesce((select sum(value::bigint) from jsonb_each_text(h.storage)),0);
    if used + p_qty > 20 + h.home_lv*20 then
      raise exception 'انبار روح پر است؛ خانه را ارتقا بده.';
    end if;
    perform public.etranom_v203_adjust(auth.uid(), p_item, -p_qty, 0, 0);
    h.storage := jsonb_set(h.storage, array[p_item], to_jsonb(have + p_qty), true);
  else
    if have < p_qty then raise exception 'در انبار روح این‌قدر نداری.'; end if;
    perform public.etranom_v203_adjust(auth.uid(), p_item, p_qty, 0, 0);
    h.storage := jsonb_set(h.storage, array[p_item], to_jsonb(have - p_qty), true);
  end if;
  update public.etranom_ash_homes_v210 set storage = h.storage, updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

-- Ash garden: once a day, harvest skin + potions scaled by home level.
create or replace function public.etranom_ash_home_garden_v210()
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype; skin_n integer; pot_n integer;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  if h.garden_day = current_date then
    raise exception 'باغ خاکستر امروز برداشت شده؛ فردا دوباره می‌روید.';
  end if;
  skin_n := 2 + h.home_lv; pot_n := 1 + h.home_lv/3;
  perform public.etranom_v203_adjust(auth.uid(), 'skin', skin_n, 0, 0);
  perform public.etranom_v203_adjust(auth.uid(), 'pot', pot_n, 0, 0);
  update public.etranom_ash_homes_v210 set garden_day = current_date,
    ember = greatest(0, ember - 2), updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
    'state', public.etranom_v203_state(auth.uid()), 'skin', skin_n, 'pot', pot_n);
end $$;

-- Hearth rest: once a day, ember warms the hero (client heals + xp buff).
create or replace function public.etranom_ash_home_rest_v210()
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  if h.rest_day = current_date then
    raise exception 'امروز کنار آتشدان استراحت کرده‌ای.';
  end if;
  if h.ember < 5 then
    raise exception 'اخگر آتشدان خاموش است؛ پوست خاکستر به آن بخوران.';
  end if;
  update public.etranom_ash_homes_v210 set rest_day = current_date,
    ember = ember - 5, updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
                            'xp', 20 + h.home_lv*10);
end $$;

revoke all on function public.etranom_ash_home_get_v210(boolean) from public, anon;
revoke all on function public.etranom_ash_home_upgrade_v210() from public, anon;
revoke all on function public.etranom_ash_home_feed_v210(integer) from public, anon;
revoke all on function public.etranom_ash_home_move_v210(text,integer,boolean) from public, anon;
revoke all on function public.etranom_ash_home_garden_v210() from public, anon;
revoke all on function public.etranom_ash_home_rest_v210() from public, anon;
grant execute on function public.etranom_ash_home_get_v210(boolean) to authenticated;
grant execute on function public.etranom_ash_home_upgrade_v210() to authenticated;
grant execute on function public.etranom_ash_home_feed_v210(integer) to authenticated;
grant execute on function public.etranom_ash_home_move_v210(text,integer,boolean) to authenticated;
grant execute on function public.etranom_ash_home_garden_v210() to authenticated;
grant execute on function public.etranom_ash_home_rest_v210() to authenticated;
commit;
