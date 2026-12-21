-- ETRANOM V3341-V3430 arena / world boss / guild war
create table if not exists public.etranom_arena_ratings(
  user_id uuid primary key, rating int not null default 0, wins int not null default 0, losses int not null default 0,
  updated_at timestamptz not null default now());
create table if not exists public.etranom_world_boss_hits(
  id uuid primary key default gen_random_uuid(), user_id uuid, damage int not null check(damage>0),
  created_at timestamptz not null default now());
create table if not exists public.etranom_guild_wars(
  id uuid primary key default gen_random_uuid(), guild_id uuid, score int not null default 0,
  created_at timestamptz not null default now());
alter table public.etranom_arena_ratings enable row level security;
alter table public.etranom_world_boss_hits enable row level security;
alter table public.etranom_guild_wars enable row level security;
