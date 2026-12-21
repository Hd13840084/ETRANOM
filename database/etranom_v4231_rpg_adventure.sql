-- ETRANOM V4231-V4260 movement adventure: walk-in dungeon/tower/ruins + walk-over city/settlement work (owner RLS)
create table if not exists public.etranom_rpg_adventure_progress(
 user_id uuid primary key references auth.users(id) on delete cascade,
 dungeon_wave int not null default 0,
 tower_floor int not null default 0,
 ruins_stage int not null default 0,
 walk_claims jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now());
alter table public.etranom_rpg_adventure_progress enable row level security;
drop policy if exists etranom_rpg_adventure_owner on public.etranom_rpg_adventure_progress;
create policy etranom_rpg_adventure_owner on public.etranom_rpg_adventure_progress
 for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
