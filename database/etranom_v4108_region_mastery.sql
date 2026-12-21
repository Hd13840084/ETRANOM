-- ETRANOM etranom_v4108_region_mastery.sql: owner-only sync table with RLS.
create table if not exists public.etranom_region_mastery (
  user_id uuid primary key references auth.users(id) on delete cascade,
  region_wins jsonb not null default '{}'::jsonb,
  mastery_claimed jsonb not null default '{}'::jsonb,

  updated_at timestamptz not null default now()
);
alter table public.etranom_region_mastery enable row level security;
drop policy if exists "etranom_region_mastery_owner_all" on public.etranom_region_mastery;
create policy "etranom_region_mastery_owner_all" on public.etranom_region_mastery
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
