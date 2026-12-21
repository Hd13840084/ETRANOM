-- ETRANOM V2470 mail, gifts, leaderboard (run in Supabase project Etranom)
create table if not exists public.etranom_mail (id bigint generated always as identity primary key, user_id uuid, subject text, body text, gold int default 0, claimed boolean default false, created_at timestamptz default now());
create table if not exists public.etranom_gifts (id bigint generated always as identity primary key, from_user uuid, to_user uuid, item text, created_at timestamptz default now());
create table if not exists public.etranom_leaderboard (user_id uuid primary key, score int default 0, wins int default 0, updated_at timestamptz default now());
alter table public.etranom_mail enable row level security;
alter table public.etranom_gifts enable row level security;
alter table public.etranom_leaderboard enable row level security;
