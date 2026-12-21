-- V4163 movement-first: current zone reached by walking (no travel buttons)
create table if not exists public.etranom_walk_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  area text not null default 'ash_city',
  region_zone int not null default 1 check (region_zone between 1 and 6),
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_progress enable row level security;
drop policy if exists "own walk progress" on public.etranom_walk_progress;
create policy "own walk progress" on public.etranom_walk_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
