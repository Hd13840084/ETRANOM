create table if not exists public.etranom_watchtower_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tower_level int not null default 1,
  scouts int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_watchtower_progress enable row level security;
drop policy if exists "etranom_watchtower_progress_own" on public.etranom_watchtower_progress;
create policy "etranom_watchtower_progress_own" on public.etranom_watchtower_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
