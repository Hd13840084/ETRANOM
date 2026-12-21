create table if not exists public.etranom_expeditions_v4144 (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_expeditions_v4144 enable row level security;
drop policy if exists "etranom_expeditions_v4144_own" on public.etranom_expeditions_v4144;
create policy "etranom_expeditions_v4144_own" on public.etranom_expeditions_v4144
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
