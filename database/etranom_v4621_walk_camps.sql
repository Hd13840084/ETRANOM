-- ETRANOM V4621-V4710 walk camps & lanterns (movement only, no travel buttons)
create table if not exists public.etranom_walk_camps (
  user_id uuid primary key references auth.users(id) on delete cascade,
  walk_claims jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_walk_camps enable row level security;
drop policy if exists etranom_walk_camps_owner on public.etranom_walk_camps;
create policy etranom_walk_camps_owner on public.etranom_walk_camps
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
