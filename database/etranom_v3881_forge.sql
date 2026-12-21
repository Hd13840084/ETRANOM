create table if not exists public.etranom_forge_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  refine_level int not null default 0,
  sharpens int not null default 0,
  polishes int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_forge_progress enable row level security;
drop policy if exists "etranom_forge_progress_own" on public.etranom_forge_progress;
create policy "etranom_forge_progress_own" on public.etranom_forge_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
