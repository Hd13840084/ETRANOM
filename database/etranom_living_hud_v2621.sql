-- ETRANOM V2621 living HUD sync
create table if not exists public.etranom_player_progress(user_id uuid primary key, level int default 1, xp int default 0, gold int default 0, wins int default 0, updated_at timestamptz default now());
alter table public.etranom_player_progress enable row level security;
