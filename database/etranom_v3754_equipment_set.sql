-- ETRANOM equipment set sync
create table if not exists public.etranom_player_equipment (
  user_id uuid primary key references auth.users(id) on delete cascade,
  gear_levels jsonb not null default '[0,0,0,0,0,0,0,0,0,0,0,0,0]'::jsonb,
  set_bonus int not null default 0 check (set_bonus >= 0),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_equipment enable row level security;
drop policy if exists etranom_player_equipment_own on public.etranom_player_equipment;
create policy etranom_player_equipment_own on public.etranom_player_equipment
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
