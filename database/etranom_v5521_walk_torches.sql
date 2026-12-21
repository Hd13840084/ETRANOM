-- ETRANOM V5521-V5610 walk-only مشعل‌های خاکستر
create table if not exists public.etranom_walk_torches_v5521 (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_torches_v5521 enable row level security;
drop policy if exists "etranom_walk_torches_v5521_own" on public.etranom_walk_torches_v5521;
create policy "etranom_walk_torches_v5521_own" on public.etranom_walk_torches_v5521
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
