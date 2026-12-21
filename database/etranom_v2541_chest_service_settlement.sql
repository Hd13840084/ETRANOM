-- ETRANOM V2541-V2570: region chest, building services, settlement visits
create table if not exists public.etranom_world_actions (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  action text not null check (action in ('chest_region1','repair','rest','potion','visit_grainfield','visit_rootwood','visit_ironhollow')),
  gold_delta integer not null default 0,
  xp_delta integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.etranom_world_actions enable row level security;
drop policy if exists etranom_world_actions_own on public.etranom_world_actions;
create policy etranom_world_actions_own on public.etranom_world_actions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create unique index if not exists etranom_chest_region1_once
  on public.etranom_world_actions (user_id) where action = 'chest_region1';
