-- ETRANOM V4183 RPG world: walk-over chests + zone progress (owner RLS)
create table if not exists public.etranom_rpg_world_progress(
 user_id uuid primary key references auth.users(id) on delete cascade,
 zone_index int not null default 1 check(zone_index between 1 and 6),
 chests_opened jsonb not null default '{}'::jsonb,
 companion_level int not null default 1,
 updated_at timestamptz not null default now());
alter table public.etranom_rpg_world_progress enable row level security;
drop policy if exists etranom_rpg_world_owner on public.etranom_rpg_world_progress;
create policy etranom_rpg_world_owner on public.etranom_rpg_world_progress
 for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
