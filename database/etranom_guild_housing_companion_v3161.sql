-- ETRANOM V3161-V3250 guild buildings / housing / companion / mount
create table if not exists public.etranom_guild_buildings(
  id uuid primary key default gen_random_uuid(),
  guild_id uuid, building text not null, level int not null default 0 check(level>=0 and level<=10),
  updated_at timestamptz not null default now());
create table if not exists public.etranom_player_housing(
  user_id uuid primary key, furniture int not null default 0 check(furniture>=0 and furniture<=10),
  comfort int not null default 0, updated_at timestamptz not null default now());
create table if not exists public.etranom_companions(
  id uuid primary key default gen_random_uuid(), user_id uuid, name text not null,
  level int not null default 1, training int not null default 0, mount_level int not null default 0,
  updated_at timestamptz not null default now());
alter table public.etranom_guild_buildings enable row level security;
alter table public.etranom_player_housing enable row level security;
alter table public.etranom_companions enable row level security;
