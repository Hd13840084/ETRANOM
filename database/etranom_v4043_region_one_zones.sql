create table if not exists public.etranom_region_one_zone_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_zone text, zone_hunts int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_region_one_zone_progress enable row level security;
drop policy if exists "etranom_region_one_zone_progress_own" on public.etranom_region_one_zone_progress;
create policy "etranom_region_one_zone_progress_own" on public.etranom_region_one_zone_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
