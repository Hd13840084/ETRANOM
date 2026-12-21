-- ETRANOM V5071-V5160 walk-only patrol claims (movement only, no buttons)
create table if not exists public.etranom_walk_patrol_v5071 (
  user_id uuid not null references auth.users(id) on delete cascade,
  spot_id text not null,
  claimed_on date not null default current_date,
  created_at timestamptz not null default now(),
  primary key (user_id, spot_id, claimed_on)
);
alter table public.etranom_walk_patrol_v5071 enable row level security;
drop policy if exists "etranom_walk_patrol_v5071_own" on public.etranom_walk_patrol_v5071;
create policy "etranom_walk_patrol_v5071_own" on public.etranom_walk_patrol_v5071
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
