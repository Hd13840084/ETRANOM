-- ETRANOM etranom_v4172_city_reputation.sql: owner-only sync table with RLS.
create table if not exists public.etranom_city_reputation (
  user_id uuid primary key references auth.users(id) on delete cascade,
  city_rep integer not null default 0 check (city_rep >= 0),
  city_errands jsonb not null default '{}'::jsonb,
  city_rep_claimed jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_city_reputation enable row level security;
drop policy if exists "etranom_city_reputation_owner_all" on public.etranom_city_reputation;
create policy "etranom_city_reputation_owner_all" on public.etranom_city_reputation
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
