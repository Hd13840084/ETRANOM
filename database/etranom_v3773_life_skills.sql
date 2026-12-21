-- ETRANOM life skills sync
create table if not exists public.etranom_player_life_skills (
  user_id uuid primary key references auth.users(id) on delete cascade,
  life_levels int[] not null default '{0,0,0}',
  tool_level int not null default 0 check (tool_level between 0 and 5),
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_life_skills enable row level security;
drop policy if exists etranom_player_life_skills_own on public.etranom_player_life_skills;
create policy etranom_player_life_skills_own on public.etranom_player_life_skills
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
