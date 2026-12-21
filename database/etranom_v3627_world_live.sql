-- ETRANOM V3627-V3635 world tables (run in Supabase SQL editor)
create table if not exists public.etranom_world_boss_hits(
 id uuid primary key default gen_random_uuid(), user_id uuid not null,
 region int not null check(region between 1 and 10), damage int not null default 0,
 created_at timestamptz not null default now());
create table if not exists public.etranom_achievements(
 user_id uuid not null, achievement_id text not null,
 unlocked_at timestamptz not null default now(), primary key(user_id,achievement_id));
create table if not exists public.etranom_region_progress(
 user_id uuid primary key, region int not null default 1,
 updated_at timestamptz not null default now());
alter table public.etranom_world_boss_hits enable row level security;
alter table public.etranom_achievements enable row level security;
alter table public.etranom_region_progress enable row level security;
