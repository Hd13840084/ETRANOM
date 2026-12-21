-- ETRANOM V2651 workshop economy sync (RLS, owner-only)
create table if not exists public.etranom_workshop_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  ore int not null default 0 check (ore>=0), herb int not null default 0 check (herb>=0),
  wood int not null default 0 check (wood>=0), power int not null default 0 check (power>=0),
  expeditions int not null default 0, guild_renown int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_workshop_state enable row level security;
drop policy if exists etranom_workshop_owner on public.etranom_workshop_state;
create policy etranom_workshop_owner on public.etranom_workshop_state
  for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
