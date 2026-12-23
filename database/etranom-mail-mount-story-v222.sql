-- ETRANOM v222: ash courier mailbox (mounts/story live in cloud save)
-- Coins are escrowed from the sender at send time and paid once at claim.
begin;
create table if not exists public.etranom_mail_v222 (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null,
  receiver_id uuid not null,
  body text not null check (char_length(body) between 1 and 240),
  coins bigint not null default 0 check (coins >= 0),
  claimed boolean not null default false,
  created_at timestamptz not null default now(),
  claimed_at timestamptz
);
alter table public.etranom_mail_v222 enable row level security;
drop policy if exists etranom_mail_v222_own on public.etranom_mail_v222;
create policy etranom_mail_v222_own on public.etranom_mail_v222
  for select to authenticated
  using (sender_id = auth.uid() or receiver_id = auth.uid());

create or replace function public.etranom_v222_mail_send(
  p_hero_name text, p_body text, p_coins bigint)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); rid uuid; st jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if p_coins < 0 or p_coins > 1000000 then raise exception 'bad coins'; end if;
  if char_length(coalesce(p_body,'')) < 1 or char_length(p_body) > 240 then
    raise exception 'bad body'; end if;
  select user_id into rid from public.player_profiles
   where lower(display_name) = lower(trim(p_hero_name)) limit 1;
  if rid is null then raise exception 'hero not found'; end if;
  if rid = uid then raise exception 'cannot mail yourself'; end if;
  if p_coins > 0 then
    st := public.etranom_v203_adjust(uid, null, 0, -p_coins, 0);
  else
    st := public.etranom_v203_state(uid);
  end if;
  insert into public.etranom_mail_v222(sender_id, receiver_id, body, coins)
  values (uid, rid, p_body, p_coins);
  return jsonb_build_object('coins', (st->>'coins')::bigint);
end $$;

create or replace function public.etranom_v222_mail_list()
returns table(id uuid, sender_name text, body text, coins bigint,
              claimed boolean, created_at timestamptz)
language sql security definer set search_path = public as $$
  select m.id, coalesce(p.display_name,'قهرمان خاکستر'), m.body, m.coins,
         m.claimed, m.created_at
    from public.etranom_mail_v222 m
    left join public.player_profiles p on p.user_id = m.sender_id
   where m.receiver_id = auth.uid()
   order by m.created_at desc limit 50
$$;

create or replace function public.etranom_v222_mail_claim(p_mail_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); m public.etranom_mail_v222%rowtype; st jsonb;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  select * into m from public.etranom_mail_v222
   where id = p_mail_id and receiver_id = uid for update;
  if not found then raise exception 'mail not found'; end if;
  if m.claimed then raise exception 'already claimed'; end if;
  update public.etranom_mail_v222
     set claimed = true, claimed_at = now() where id = m.id;
  if m.coins > 0 then
    st := public.etranom_v203_adjust(uid, null, 0, m.coins, 0);
  else
    st := public.etranom_v203_state(uid);
  end if;
  return jsonb_build_object('coins', (st->>'coins')::bigint);
end $$;
revoke all on function public.etranom_v222_mail_send(text,text,bigint) from public;
revoke all on function public.etranom_v222_mail_list() from public;
revoke all on function public.etranom_v222_mail_claim(uuid) from public;
grant execute on function public.etranom_v222_mail_send(text,text,bigint) to authenticated;
grant execute on function public.etranom_v222_mail_list() to authenticated;
grant execute on function public.etranom_v222_mail_claim(uuid) to authenticated;
commit;
