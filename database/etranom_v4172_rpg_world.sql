create table if not exists public.etranom_rpg_world_state(user_id uuid primary key references auth.users(id) on delete cascade, area text not null default 'ash_city', pos_x double precision not null default 0.5, pos_y double precision not null default 0.58, updated_at timestamptz not null default now());
alter table public.etranom_rpg_world_state enable row level security;
drop policy if exists etranom_rpg_world_own on public.etranom_rpg_world_state;
create policy etranom_rpg_world_own on public.etranom_rpg_world_state for all using(auth.uid()=user_id) with check(auth.uid()=user_id);
