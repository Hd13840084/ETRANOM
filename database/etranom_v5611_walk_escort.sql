-- ETRANOM V5611-V5700 walk-only اسکورت کاروان خاکستر
create table if not exists public.etranom_walk_escort_v5611 (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_escort_v5611 enable row level security;
drop policy if exists "etranom_walk_escort_v5611_own" on public.etranom_walk_escort_v5611;
create policy "etranom_walk_escort_v5611_own" on public.etranom_walk_escort_v5611
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
