-- ETRANOM V2591 building services log (Ash City)
create table if not exists public.etranom_building_services (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  building text not null check (building in ('smith','inn','alchemy','guild','clinic','enchanter','shrine','stable','guard','market','pvp')),
  gold_delta int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.etranom_building_services enable row level security;
drop policy if exists etranom_building_services_own on public.etranom_building_services;
create policy etranom_building_services_own on public.etranom_building_services
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
