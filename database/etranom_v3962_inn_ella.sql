create table if not exists public.etranom_v3962_inn_ella_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  inn_tier int not null default 1,
  bard_songs int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_v3962_inn_ella_progress enable row level security;
drop policy if exists "etranom_v3962_inn_ella_progress_own" on public.etranom_v3962_inn_ella_progress;
create policy "etranom_v3962_inn_ella_progress_own" on public.etranom_v3962_inn_ella_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
