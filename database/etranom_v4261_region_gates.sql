-- ETRANOM V4261-V4290 walk-through region gates + campfire (owner RLS)
create table if not exists public.etranom_region_gates_progress(
 user_id uuid primary key references auth.users(id) on delete cascade,
 region_num int not null default 1 check(region_num between 1 and 10),
 region_seen jsonb not null default '{}'::jsonb,
 walk_claims jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now());
alter table public.etranom_region_gates_progress enable row level security;
drop policy if exists etranom_region_gates_owner on public.etranom_region_gates_progress;
create policy etranom_region_gates_owner on public.etranom_region_gates_progress
 for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
