-- ETRANOM v358: named monster loot can ride the ash courier mail.
-- Sender chooses one named drop and quantity; server escrows it from the
-- sender cloud save in the same transaction as coin escrow, receiver
-- claims it once into loot.named. Includes v352 whitelist helpers.
-- Soul shard stays soul-bound and can never be mailed.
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


alter table public.etranom_mail_v222
  add column if not exists item_key text,
  add column if not exists item_qty integer not null default 0;

create or replace function public.etranom_mail_send_v358(
  p_hero_name text, p_body text, p_coins bigint,
  p_item text default null, p_qty integer default 0)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); rid uuid;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if p_coins < 0 or p_coins > 1000000 then raise exception 'bad coins'; end if;
  if char_length(coalesce(p_body,'')) < 1 or char_length(p_body) > 240 then
    raise exception 'bad body'; end if;
  if p_item is not null then
    if p_item not like 'named:%'
       or public.etranom_v203_item_name(p_item) is null then
      raise exception 'با نامه فقط غنیمت نام‌دار هیولا می‌رود؛ تکه روح به روحت بسته است.';
    end if;
    if coalesce(p_qty,0) < 1 or p_qty > 99 then
      raise exception 'تعداد غنیمت نام‌دار درست نیست.';
    end if;
  elsif coalesce(p_qty,0) <> 0 then
    raise exception 'تعداد غنیمت نام‌دار درست نیست.';
  end if;
  select user_id into rid from public.player_profiles
   where lower(display_name) = lower(trim(p_hero_name)) limit 1;
  if rid is null then raise exception 'hero not found'; end if;
  if rid = uid then raise exception 'cannot mail yourself'; end if;
  if p_coins > 0 then
    perform public.etranom_v203_adjust(uid, null, 0, -p_coins, 0);
  end if;
  if p_item is not null then
    perform public.etranom_v203_adjust(uid, p_item, -p_qty, 0, 0);
  end if;
  insert into public.etranom_mail_v222
    (sender_id, receiver_id, body, coins, item_key, item_qty)
  values (uid, rid, p_body, p_coins, p_item, coalesce(p_qty,0));
  return jsonb_build_object(
    'coins', (public.etranom_v203_state(uid)->>'coins')::bigint,
    'state', public.etranom_v203_state(uid),
    'item_key', p_item, 'item_qty', coalesce(p_qty,0));
end $$;

drop function if exists public.etranom_v222_mail_list();
create function public.etranom_v222_mail_list()
returns table(id uuid, sender_name text, body text, coins bigint,
              claimed boolean, created_at timestamptz,
              item_key text, item_qty integer)
language sql security definer set search_path = public as $$
  select m.id, coalesce(p.display_name,'قهرمان خاکستر'), m.body, m.coins,
         m.claimed, m.created_at, m.item_key, m.item_qty
    from public.etranom_mail_v222 m
    left join public.player_profiles p on p.user_id = m.sender_id
   where m.receiver_id = auth.uid()
   order by m.created_at desc limit 50
$$;

create or replace function public.etranom_mail_claim_v358(p_mail_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); m public.etranom_mail_v222%rowtype;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  select * into m from public.etranom_mail_v222
   where id = p_mail_id and receiver_id = uid for update;
  if not found then raise exception 'mail not found'; end if;
  if m.claimed then raise exception 'already claimed'; end if;
  update public.etranom_mail_v222
     set claimed = true, claimed_at = now() where id = m.id;
  if m.coins > 0 then
    perform public.etranom_v203_adjust(uid, null, 0, m.coins, 0);
  end if;
  if m.item_key is not null and m.item_qty > 0 then
    perform public.etranom_v203_adjust(uid, m.item_key, m.item_qty, 0, 0);
  end if;
  return jsonb_build_object(
    'coins', (public.etranom_v203_state(uid)->>'coins')::bigint,
    'state', public.etranom_v203_state(uid),
    'item_key', m.item_key, 'item_qty', m.item_qty);
end $$;

revoke all on function public.etranom_mail_send_v358(text,text,bigint,text,integer) from public, anon;
revoke all on function public.etranom_v222_mail_list() from public, anon;
revoke all on function public.etranom_mail_claim_v358(uuid) from public, anon;
grant execute on function public.etranom_mail_send_v358(text,text,bigint,text,integer) to authenticated;
grant execute on function public.etranom_v222_mail_list() to authenticated;
grant execute on function public.etranom_mail_claim_v358(uuid) to authenticated;
commit;
