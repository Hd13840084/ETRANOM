-- ETRANOM v357: named monster loot offering.
-- Guild ash halls: cheapest named loot (client-chosen) becomes soul-link +15.
-- Ash home: cheapest named loot feeds hearth ember +30.
-- Server validates the named item really exists in the caller's cloud save
-- and consumes exactly one via etranom_v203_adjust. Includes the v352
-- named-loot whitelist helpers so execution order vs v352 does not matter;
-- v352 still refreshes existing listing display names. Soul shard stays
-- soul-bound and is never an offering. Run once in Supabase SQL Editor.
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

create or replace function public.etranom_guild_hall_named_v357(p_leader uuid, p_item text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_guild_halls_v209%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  if p_item is null or p_item not like 'named:%'
     or public.etranom_v203_item_name(p_item) is null then
    raise exception 'پیشکش تالارها فقط غنیمت نام‌دار هیولاست.';
  end if;
  select * into h from public.etranom_guild_halls_v209
    where leader_id = p_leader for update;
  if not found then raise exception 'تالارهای خاکستر این انجمن ساخته نشده است.'; end if;
  perform public.etranom_v203_adjust(auth.uid(), p_item, -1, 0, 0);
  update public.etranom_guild_halls_v209 set
    soul_link = soul_link + 15, updated_at = now()
  where leader_id = p_leader returning * into h;
  return jsonb_build_object('hall', public.etranom_v209_hall_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

create or replace function public.etranom_ash_home_named_v357(p_item text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare h public.etranom_ash_homes_v210%rowtype;
begin
  if auth.uid() is null then raise exception 'وارد حساب نشده‌ای.'; end if;
  if p_item is null or p_item not like 'named:%'
     or public.etranom_v203_item_name(p_item) is null then
    raise exception 'اخگر آتشدان فقط غنیمت نام‌دار هیولا می‌خورد.';
  end if;
  select * into h from public.etranom_ash_homes_v210
    where user_id = auth.uid() for update;
  if not found then raise exception 'خانه خاکستر نداری.'; end if;
  perform public.etranom_v203_adjust(auth.uid(), p_item, -1, 0, 0);
  update public.etranom_ash_homes_v210 set
    ember = ember + 30, updated_at = now()
  where user_id = auth.uid() returning * into h;
  return jsonb_build_object('home', public.etranom_v210_home_json(h),
                            'state', public.etranom_v203_state(auth.uid()));
end $$;

revoke all on function public.etranom_guild_hall_named_v357(uuid,text) from public, anon;
revoke all on function public.etranom_ash_home_named_v357(text) from public, anon;
grant execute on function public.etranom_guild_hall_named_v357(uuid,text) to authenticated;
grant execute on function public.etranom_ash_home_named_v357(text) to authenticated;
commit;
