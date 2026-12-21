create table if not exists public.etranom_tournament_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tournaments int not null default 0,
  champion_wins int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_tournament_progress enable row level security;
drop policy if exists "etranom_tournament_progress_own" on public.etranom_tournament_progress;
create policy "etranom_tournament_progress_own" on public.etranom_tournament_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
