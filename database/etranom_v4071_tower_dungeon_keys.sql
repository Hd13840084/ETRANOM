create table if not exists public.etranom_tower_dungeon_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  tower_keys int not null default 0, tower_floor int not null default 0, dungeon_waves jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.etranom_tower_dungeon_progress enable row level security;
drop policy if exists "etranom_tower_dungeon_progress_own" on public.etranom_tower_dungeon_progress;
create policy "etranom_tower_dungeon_progress_own" on public.etranom_tower_dungeon_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
