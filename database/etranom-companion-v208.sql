-- ETRANOM v208: «هم‌روح خاکستر» ash soulmate companion.
-- Soul-bound companion state mirrored server-side; client save remains source for play.
-- Run once in Supabase Dashboard -> SQL Editor. Idempotent, one transaction.
begin;
create table if not exists public.etranom_companions (
  user_id uuid primary key,
  kind text not null check (kind in ('ember','owl','wisp')),
  bond integer not null default 0 check (bond >= 0),
  lv integer not null default 1 check (lv >= 1),
  xp integer not null default 0 check (xp >= 0),
  name text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.etranom_companions enable row level security;
drop policy if exists etranom_companions_own on public.etranom_companions;
create policy etranom_companions_own on public.etranom_companions
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create or replace function public.etranom_companion_sync_v208(
  p_kind text, p_bond integer, p_lv integer, p_xp integer, p_name text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_kind not in ('ember','owl','wisp') then raise exception 'bad companion kind'; end if;
  insert into public.etranom_companions(user_id,kind,bond,lv,xp,name,updated_at)
  values (auth.uid(),p_kind,greatest(0,p_bond),greatest(1,p_lv),greatest(0,p_xp),left(coalesce(p_name,''),20),now())
  on conflict (user_id) do update set kind=excluded.kind,bond=excluded.bond,
    lv=excluded.lv,xp=excluded.xp,name=excluded.name,updated_at=now();
end $$;
revoke all on function public.etranom_companion_sync_v208(text,integer,integer,integer,text) from public, anon;
grant execute on function public.etranom_companion_sync_v208(text,integer,integer,integer,text) to authenticated;
commit;
