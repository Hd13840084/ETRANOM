-- ETRANOM V4291-V4320 walk-to-counter interior services (owner RLS)
create table if not exists public.etranom_interior_counter_progress(
 user_id uuid primary key references auth.users(id) on delete cascade,
 counter_claims jsonb not null default '{}'::jsonb,
 power int not null default 0,
 updated_at timestamptz not null default now());
alter table public.etranom_interior_counter_progress enable row level security;
drop policy if exists etranom_interior_counter_owner on public.etranom_interior_counter_progress;
create policy etranom_interior_counter_owner on public.etranom_interior_counter_progress
 for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
