-- ETRANOM V2360: player current area (ashcity / region1) for presence + travel
alter table if exists public.etranom_presence add column if not exists area text not null default 'ashcity';
create index if not exists etranom_presence_area_idx on public.etranom_presence(area);
