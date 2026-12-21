-- ETRANOM V3611 minimap presence (idempotent)
create table if not exists public.etranom_minimap_presence(player_id text primary key,pos_x double precision not null default .5,pos_y double precision not null default .58,area text not null default 'ash_city',updated_at timestamptz not null default now());
alter table public.etranom_minimap_presence enable row level security;
drop policy if exists etranom_minimap_read on public.etranom_minimap_presence;
create policy etranom_minimap_read on public.etranom_minimap_presence for select using(true);
