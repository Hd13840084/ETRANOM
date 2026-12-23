-- ETRANOM v359: ash-home trophy hall for named monster loot.
-- Mounting one distinct named drop consumes exactly one from cloud save,
-- duplicates are rejected, and each distinct trophy adds +2 soul-storage
-- capacity. Includes v352 whitelist helpers. Soul shard stays bound.
-- Run once in Supabase SQL Editor. Idempotent.
begin;

create or replace function public.etranom_v203_item_name(p_item text)
returns text language sql immutable as $$
  select case
    when p_item = 'skin' then 'پوست خاکستر'
    when p_item = 'pot'  then 'معجون جان'
    when p_item = 'r1'   then 'زغال روح'
    when p_item = 'r2'   then 'نی پژواک'
    when p_item = 'r3'   then 'آهن سرد'
    when p_item = 'r4'   then 'صدف طوفان نمک'
    when p_item = 'r5'   then 'خرده‌شیشه آینه'
    when p_item = 'r6'   then 'هاگ نورانی'
    when p_item = 'r7'   then 'چرخ‌دنده ساعت'
    when p_item = 'r8'   then 'سنگ گدازه'
    when p_item = 'r9'   then 'بلور یخ ابدی'
    when p_item = 'r10'  then 'خاکستر ستاره'
    when p_item like 'named:%'
         and length(substr(p_item, 7)) between 1 and 60
         and substr(p_item, 7) !~ '[[:cntrl:]<>"'']'
      then substr(p_item, 7)
    else null end
$$;

create or replace function public.etranom_v203_field(p_save jsonb, p_key text)
returns bigint language plpgsql immutable as $$
declare v text;
begin
  if p_key in ('coins','skin','pot','ashBond') then
    v := p_save -> 'ashCityV150' ->> p_key;
  elsif p_key like 'named:%' then
    v := p_save -> 'ashCityV150' -> 'loot' -> 'named' ->> substr(p_key, 7);
  else
    v := p_save -> 'ashCityV150' -> 'loot' ->> p_key;
  end if;
  if v is null or v !~ '^-?[0-9]+(\.[0-9]+)?$' then return 0; end if;
  return greatest(0, floor(v::numeric))::bigint;
end $$;

create or replace function public.etranom_v203_set_field(p_save jsonb, p_key text, p_val bigint)
returns jsonb language plpgsql immutable as $$
declare s jsonb := coalesce(p_save, '{}'::jsonb);
begin
  if jsonb_typeof(s -> 'ashCityV150') is distinct from 'object' then
    s := jsonb_set(s, '{ashCityV150}', '{}'::jsonb, true);
  end if;
  if p_key in ('coins','skin','pot','ashBond') then
    return jsonb_set(s, array['ashCityV150', p_key], to_jsonb(greatest(0, p_val)), true);
  end if;
  if jsonb_typeof(s -> 'ashCityV150' -> 'loot') is distinct from 'object' then
    s := jsonb_set(s, '{ashCityV150,loot}', '{}'::jsonb, true);
  end if;
  if p_key like 'named:%' then
    if jsonb_typeof(s -> 'ashCityV150' -> 'loot' -> 'named') is distinct from 'object' then
      s := jsonb_set(s, '{ashCityV150,loot,named}', '{}'::jsonb, true);
    end if;
    return jsonb_set(s, array['ashCityV150','loot','named',substr(p_key, 7)],
                     to_jsonb(greatest(0, p_val)), true);
  end if;
  return jsonb_set(s, array['ashCityV150','loot',p_key], to_jsonb(greatest(0, p_val)), true);
end $$;



alter table public.etranom_ash_homes_v210
  add column if not exists trophies jsonb not null default '{}'::jsonb;

create or replace function public.etranom_v210_home_json(h public.etranom_ash_homes_v210)
returns jsonb language sql immutable as $$
  select jsonb_build_object(
    'lv', h.home_lv, 'ember', h.ember, 'storage', h.storage,
    'trophies', coalesce(h.trophies, '{}'::jsonb),
    'capacity', 20 + h.home_lv * 20
      + 2 * (select count(*) from jsonb_object_keys(coalesce(h.trophies,'{}'::jsonb))),
    'used', coalesce((select sum(value::bigint) from jsonb_each_text(h.storage)),0),
    'gardenDay', h.garden_day, 'restDay', h.rest_day)
$$;

-- Storage deposit must honor trophy capacity too.
create or replace function public.etranom_ash_home_move_v210(
  p_item text, p_qty integer, p_deposit boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype; have bigint; used bigint; cap bigint;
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
    cap := 20 + h.home_lv*20
      + 2 * (select count(*) from jsonb_object_keys(coalesce(h.trophies,'{}'::jsonb)));
    if used + p_qty > cap then
      raise exception 'انبار روح پر است؛ خانه را ارتقا بده یا غنیمت تازه در تالار نصب کن.';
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

create or replace function public.etranom_ash_home_trophy_v359(p_item text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype; drop_name text;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  if p_item is null or p_item not like 'named:%'
     or public.etranom_v203_item_name(p_item) is null then
    raise exception 'در تالار غنیمت فقط غنیمت نام‌دار هیولا نصب می‌شود.';
  end if;
  drop_name := substr(p_item, 7);
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  if coalesce(h.trophies, '{}'::jsonb) ? drop_name then
    raise exception 'این غنیمت قبلاً در تالار نصب شده است.';
  end if;
  perform public.etranom_v203_adjust(auth.uid(), p_item, -1, 0, 0);
  update public.etranom_ash_homes_v210 set
    trophies = jsonb_set(coalesce(trophies,'{}'::jsonb),
                         array[drop_name], to_jsonb(now()), true),
    updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

revoke all on function public.etranom_ash_home_move_v210(text,integer,boolean) from public, anon;
revoke all on function public.etranom_ash_home_trophy_v359(text) from public, anon;
grant execute on function public.etranom_ash_home_move_v210(text,integer,boolean) to authenticated;
grant execute on function public.etranom_ash_home_trophy_v359(text) to authenticated;
commit;
