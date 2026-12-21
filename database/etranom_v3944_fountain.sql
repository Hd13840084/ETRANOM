create table if not exists public.etranom_fountain_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  fountain_tier int not null default 1,
  bottles int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_fountain_progress enable row level security;
drop policy if exists "etranom_fountain_progress_own" on public.etranom_fountain_progress;
create policy "etranom_fountain_progress_own" on public.etranom_fountain_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
