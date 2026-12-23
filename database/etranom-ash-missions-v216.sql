-- ETRANOM v216: «دفتر خاکستر» varied missions mirror (day/streak/done).
begin;
create table if not exists public.etranom_missions_v216 (
  user_id uuid primary key, day bigint not null default 0,
  streak integer not null default 0, done integer not null default 0,
  updated_at timestamptz not null default now());
alter table public.etranom_missions_v216 enable row level security;
drop policy if exists etranom_missions_v216_own on public.etranom_missions_v216;
create policy etranom_missions_v216_own on public.etranom_missions_v216
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create or replace function public.etranom_missions_sync_v216(
  p_day bigint, p_streak integer, p_done integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into public.etranom_missions_v216(user_id,day,streak,done,updated_at)
  values (auth.uid(),p_day,greatest(0,p_streak),greatest(0,p_done),now())
  on conflict (user_id) do update set day=excluded.day,
    streak=excluded.streak, done=excluded.done, updated_at=now();
end $$;
revoke all on function public.etranom_missions_sync_v216(bigint,integer,integer) from public, anon;
grant execute on function public.etranom_missions_sync_v216(bigint,integer,integer) to authenticated;
commit;
