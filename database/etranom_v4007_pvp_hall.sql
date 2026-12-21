create table if not exists public.etranom_v4007_pvp_hall_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  arena_tier int not null default 1,
  pvp_rating int not null default 1000,
  updated_at timestamptz not null default now()
);
alter table public.etranom_v4007_pvp_hall_progress enable row level security;
drop policy if exists "etranom_v4007_pvp_hall_progress_own" on public.etranom_v4007_pvp_hall_progress;
create policy "etranom_v4007_pvp_hall_progress_own" on public.etranom_v4007_pvp_hall_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
