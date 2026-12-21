-- ETRANOM V5701-V5790 walk-only نذر زیارتگاه‌ها
create table if not exists public.etranom_walk_offerings_v5701 (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_offerings_v5701 enable row level security;
drop policy if exists "etranom_walk_offerings_v5701_own" on public.etranom_walk_offerings_v5701;
create policy "etranom_walk_offerings_v5701_own" on public.etranom_walk_offerings_v5701
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
