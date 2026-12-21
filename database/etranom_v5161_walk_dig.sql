-- ETRANOM V5161-V5250 walk-only dig claims (movement only, no buttons)
create table if not exists public.etranom_walk_dig_v5161 (
  user_id uuid not null references auth.users(id) on delete cascade,
  spot_id text not null,
  claimed_on date not null default current_date,
  created_at timestamptz not null default now(),
  primary key (user_id, spot_id, claimed_on)
);
alter table public.etranom_walk_dig_v5161 enable row level security;
drop policy if exists "etranom_walk_dig_v5161_own" on public.etranom_walk_dig_v5161;
create policy "etranom_walk_dig_v5161_own" on public.etranom_walk_dig_v5161
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
