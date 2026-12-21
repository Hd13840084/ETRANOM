-- ETRANOM advanced battle sync
create table if not exists public.etranom_player_battle (
  user_id uuid primary key references auth.users(id) on delete cascade,
  combo int not null default 0, crit_level int not null default 0, guards int not null default 0, flees int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_battle enable row level security;
drop policy if exists etranom_player_battle_own on public.etranom_player_battle;
create policy etranom_player_battle_own on public.etranom_player_battle
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
