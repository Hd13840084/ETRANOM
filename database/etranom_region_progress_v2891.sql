-- ETRANOM V2891-V2920 region travel progress (run in Supabase project Etranom)
create table if not exists public.etranom_region_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_region int not null default 1 check (current_region between 1 and 10),
  current_zone int not null default 1 check (current_zone between 1 and 6),
  boss_kills int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_region_progress enable row level security;
drop policy if exists "own region progress" on public.etranom_region_progress;
create policy "own region progress" on public.etranom_region_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
