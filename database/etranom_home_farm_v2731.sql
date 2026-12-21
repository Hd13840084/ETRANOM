-- ETRANOM V2731 home/farm/mount/gem/upgrade (run in Supabase project Etranom)
create table if not exists public.etranom_home_farm(user_id uuid primary key, house_level int not null default 0, crops int not null default 0, mount_level int not null default 0, gems int not null default 0, gear_level int not null default 0, updated_at timestamptz not null default now());
alter table public.etranom_home_farm enable row level security;
drop policy if exists etranom_home_farm_own on public.etranom_home_farm;
create policy etranom_home_farm_own on public.etranom_home_farm for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
