-- ETRANOM V2373-V2378 player systems sync (forge, craft, mission, mount, house, market)
create table if not exists public.etranom_player_systems (
  user_id uuid primary key,
  weapon_level int not null default 0,
  attack_bonus int not null default 0,
  herbs int not null default 0,
  mount text,
  house text,
  mission_day date,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_systems enable row level security;
