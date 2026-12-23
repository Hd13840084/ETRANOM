-- v326 region loot identity: server item names follow approved region names.
-- Keys r1..r10 and prices are unchanged, so existing saves/listings stay valid.
begin;

create or replace function public.etranom_v203_item_name(p_item text)
returns text language sql immutable as $$
  select case p_item
    when 'skin' then 'پوست خاکستر'
    when 'pot'  then 'معجون جان'
    when 'r1'   then 'زغال روح'
    when 'r2'   then 'نی پژواک'
    when 'r3'   then 'آهن سرد'
    when 'r4'   then 'صدف طوفان نمک'
    when 'r5'   then 'خرده‌شیشه آینه'
    when 'r6'   then 'هاگ نورانی'
    when 'r7'   then 'چرخ‌دنده ساعت'
    when 'r8'   then 'سنگ گدازه'
    when 'r9'   then 'بلور یخ ابدی'
    when 'r10'  then 'خاکستر ستاره'
    else null end
$$;

-- Refresh display names on existing market/auction rows where the key is known.
update public.market_listings
set item_name = public.etranom_v203_item_name(coalesce(item_key, item_id))
where public.etranom_v203_item_name(coalesce(item_key, item_id)) is not null;

update public.etranom_auction_listings
set item_name = public.etranom_v203_item_name(item_key)
where public.etranom_v203_item_name(item_key) is not null;

commit;
