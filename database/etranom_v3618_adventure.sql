-- ETRANOM V3618-V3626 adventure tables (run in Supabase SQL editor)
create table if not exists public.etranom_dungeon_runs(
 id uuid primary key default gen_random_uuid(), user_id uuid not null,
 region int not null check(region between 1 and 10), wave int not null check(wave between 1 and 6),
 won boolean not null default false, created_at timestamptz not null default now());
create table if not exists public.etranom_tower_progress(
 user_id uuid primary key, region int not null default 1, floor int not null default 0,
 keys int not null default 0, updated_at timestamptz not null default now());
create table if not exists public.etranom_chest_opens(
 id uuid primary key default gen_random_uuid(), user_id uuid not null,
 tier text not null, gold int not null default 0, created_at timestamptz not null default now());
create table if not exists public.etranom_pvp_ratings(
 user_id uuid primary key, rating int not null default 1000,
 wins int not null default 0, losses int not null default 0, updated_at timestamptz not null default now());
alter table public.etranom_dungeon_runs enable row level security;
alter table public.etranom_tower_progress enable row level security;
alter table public.etranom_chest_opens enable row level security;
alter table public.etranom_pvp_ratings enable row level security;
