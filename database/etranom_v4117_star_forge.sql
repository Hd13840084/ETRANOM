-- ETRANOM etranom_v4117_star_forge.sql: owner-only sync table with RLS.
create table if not exists public.etranom_star_forge (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gear_star integer not null default 0 check (gear_star between 0 and 5),
  presence_score integer not null default 0,

  updated_at timestamptz not null default now()
);
alter table public.etranom_star_forge enable row level security;
drop policy if exists "etranom_star_forge_owner_all" on public.etranom_star_forge;
create policy "etranom_star_forge_owner_all" on public.etranom_star_forge
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
