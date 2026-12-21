-- ETRANOM V4891-V4980 walk-only gates tower dock claims (movement only, no buttons)
create table if not exists public.etranom_walk_gates_v4891 (
  user_id uuid not null references auth.users(id) on delete cascade,
  spot_id text not null,
  claimed_on date not null default current_date,
  created_at timestamptz not null default now(),
  primary key (user_id, spot_id, claimed_on)
);
alter table public.etranom_walk_gates_v4891 enable row level security;
drop policy if exists "etranom_walk_gates_v4891_own" on public.etranom_walk_gates_v4891;
create policy "etranom_walk_gates_v4891_own" on public.etranom_walk_gates_v4891
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
