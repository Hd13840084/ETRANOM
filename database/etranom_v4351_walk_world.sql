-- ETRANOM V4351-V4440 walk-only world life claims (settlements, region shrines, city lanterns)
create table if not exists public.etranom_walk_world_claims (
  user_id uuid not null references auth.users(id) on delete cascade,
  area text not null,
  spot_id text not null,
  claimed_on date not null default current_date,
  created_at timestamptz not null default now(),
  primary key (user_id, area, spot_id, claimed_on)
);
alter table public.etranom_walk_world_claims enable row level security;
drop policy if exists "own walk world claims" on public.etranom_walk_world_claims;
create policy "own walk world claims" on public.etranom_walk_world_claims
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
