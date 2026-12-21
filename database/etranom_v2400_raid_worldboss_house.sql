-- ETRANOM V2400 raid / world boss / housing sync (Supabase, RLS)
create table if not exists public.etranom_raid_results (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete cascade,
  raid_wins int not null default 0,
  world_boss_damage bigint not null default 0,
  house_level int not null default 0 check (house_level between 0 and 5),
  updated_at timestamptz not null default now()
);
alter table public.etranom_raid_results enable row level security;
drop policy if exists etranom_raid_own on public.etranom_raid_results;
create policy etranom_raid_own on public.etranom_raid_results
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
