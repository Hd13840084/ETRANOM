create table if not exists public.etranom_gate_defense_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  guard_level int not null default 1,
  defenses int not null default 0,
  repairs int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_gate_defense_progress enable row level security;
drop policy if exists "etranom_gate_defense_progress_own" on public.etranom_gate_defense_progress;
create policy "etranom_gate_defense_progress_own" on public.etranom_gate_defense_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
