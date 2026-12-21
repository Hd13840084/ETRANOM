-- ETRANOM V4441-V4470 elite hunt wins (wandering elite per region, card battle)
create table if not exists public.etranom_elite_hunt_wins (
  user_id uuid not null references auth.users(id) on delete cascade,
  region int not null check (region between 1 and 10),
  elite_name text not null,
  reward_xp int not null default 0,
  reward_gold int not null default 0,
  reward_materials int not null default 0,
  won_at timestamptz not null default now()
);
create index if not exists etranom_elite_hunt_wins_user_idx
  on public.etranom_elite_hunt_wins (user_id, won_at desc);
alter table public.etranom_elite_hunt_wins enable row level security;
drop policy if exists "own elite hunt wins" on public.etranom_elite_hunt_wins;
create policy "own elite hunt wins" on public.etranom_elite_hunt_wins
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
