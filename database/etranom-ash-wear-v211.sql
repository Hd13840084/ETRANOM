-- ETRANOM v211: «فرسودگی خاکستر» gear durability mirror.
-- Client save is play source; this mirrors weapon/armor durability and
-- ash-temper rounds server-side for leaderboards/admin/audit.
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent, one transaction.
begin;
create table if not exists public.etranom_gear_wear_v211 (
  user_id uuid primary key,
  weapon integer not null default 100 check (weapon between 0 and 100),
  armor integer not null default 100 check (armor between 0 and 100),
  temper integer not null default 0 check (temper >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_gear_wear_v211 enable row level security;
drop policy if exists etranom_gear_wear_v211_own on public.etranom_gear_wear_v211;
create policy etranom_gear_wear_v211_own on public.etranom_gear_wear_v211
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create or replace function public.etranom_wear_sync_v211(
  p_weapon integer, p_armor integer, p_temper integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.etranom_gear_wear_v211(user_id,weapon,armor,temper,updated_at)
  values (auth.uid(), least(100,greatest(0,p_weapon)),
          least(100,greatest(0,p_armor)), greatest(0,p_temper), now())
  on conflict (user_id) do update set weapon=excluded.weapon,
    armor=excluded.armor, temper=excluded.temper, updated_at=now();
end $$;
revoke all on function public.etranom_wear_sync_v211(integer,integer,integer) from public, anon;
grant execute on function public.etranom_wear_sync_v211(integer,integer,integer) to authenticated;
commit;
