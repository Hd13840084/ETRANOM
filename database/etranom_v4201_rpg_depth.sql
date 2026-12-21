-- ETRANOM V4201-V4230 RPG depth: walk-over spots + objective progress (owner RLS)
create table if not exists public.etranom_rpg_depth_progress(
 user_id uuid primary key references auth.users(id) on delete cascade,
 walk_spots jsonb not null default '{}'::jsonb,
 doors_entered int not null default 0,
 updated_at timestamptz not null default now());
alter table public.etranom_rpg_depth_progress enable row level security;
drop policy if exists etranom_rpg_depth_owner on public.etranom_rpg_depth_progress;
create policy etranom_rpg_depth_owner on public.etranom_rpg_depth_progress
 for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
