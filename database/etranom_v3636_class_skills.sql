-- ETRANOM V3636 class/spec/skills/talents sync
create table if not exists public.etranom_player_class (
  user_id uuid primary key references auth.users(id) on delete cascade,
  spec_id text, class_name text, skills_learned int not null default 0,
  talents_spent int not null default 0, updated_at timestamptz not null default now()
);
alter table public.etranom_player_class enable row level security;
drop policy if exists etranom_player_class_own on public.etranom_player_class;
create policy etranom_player_class_own on public.etranom_player_class
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
