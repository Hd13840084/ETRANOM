create table if not exists public.etranom_world_travel_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  current_place text, travels int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_world_travel_progress enable row level security;
drop policy if exists "etranom_world_travel_progress_own" on public.etranom_world_travel_progress;
create policy "etranom_world_travel_progress_own" on public.etranom_world_travel_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
