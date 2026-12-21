create table if not exists public.etranom_v3998_enchanter_amon_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  enchanter_tier int not null default 1,
  runes int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_v3998_enchanter_amon_progress enable row level security;
drop policy if exists "etranom_v3998_enchanter_amon_progress_own" on public.etranom_v3998_enchanter_amon_progress;
create policy "etranom_v3998_enchanter_amon_progress_own" on public.etranom_v3998_enchanter_amon_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
