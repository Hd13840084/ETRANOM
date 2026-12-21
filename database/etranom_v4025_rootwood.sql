create table if not exists public.etranom_v4025_rootwood_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  saw_tier int not null default 1,

  updated_at timestamptz not null default now()
);
alter table public.etranom_v4025_rootwood_progress enable row level security;
drop policy if exists "etranom_v4025_rootwood_progress_own" on public.etranom_v4025_rootwood_progress;
create policy "etranom_v4025_rootwood_progress_own" on public.etranom_v4025_rootwood_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
