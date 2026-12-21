-- ETRANOM V4321-V4350 Ash City walk-over life spots (owner RLS)
create table if not exists public.etranom_city_walk_life_progress(
 user_id uuid primary key references auth.users(id) on delete cascade,
 spot_claims jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now());
alter table public.etranom_city_walk_life_progress enable row level security;
drop policy if exists etranom_city_walk_life_owner on public.etranom_city_walk_life_progress;
create policy etranom_city_walk_life_owner on public.etranom_city_walk_life_progress
 for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
