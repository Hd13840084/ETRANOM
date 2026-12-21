-- ETRANOM V4531-V4620 walk trails (movement only, no travel buttons)
create table if not exists public.etranom_walk_trails (
  user_id uuid primary key references auth.users(id) on delete cascade,
  trail_step jsonb not null default '{}'::jsonb,
  trail_day jsonb not null default '{}'::jsonb,
  walk_claims jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_trails enable row level security;
drop policy if exists etranom_walk_trails_owner on public.etranom_walk_trails;
create policy etranom_walk_trails_owner on public.etranom_walk_trails
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
