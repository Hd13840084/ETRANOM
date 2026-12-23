-- ETRANOM v352: named monster loot becomes tradable in ash market,
-- flame auction and trade pact (and soul storage, which shares the same
-- item whitelist). Item key form: 'named:<drop name>' stored under
-- ashCityV150.loot.named.<drop name>. Region material names keep the
-- v326 identity names, so this file also supersedes v326 display names.
-- Soul shard stays soul-bound and untradable. Run once in Supabase
-- Dashboard -> SQL Editor. Idempotent, one transaction.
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

-- Refresh display names on existing rows (v326 identity + named loot).
update public.market_listings
set item_name = public.etranom_v203_item_name(coalesce(item_key, item_id))
where public.etranom_v203_item_name(coalesce(item_key, item_id)) is not null;

update public.etranom_auction_listings
set item_name = public.etranom_v203_item_name(item_key)
where public.etranom_v203_item_name(item_key) is not null;

commit;
