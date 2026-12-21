-- ETRANOM etranom_player_story sync
create table if not exists public.etranom_player_story (
  user_id uuid primary key references auth.users(id) on delete cascade,
  story_chapter int not null default 0, secret_stage int not null default 0, hidden_power text,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_story enable row level security;
drop policy if exists etranom_player_story_own on public.etranom_player_story;
create policy etranom_player_story_own on public.etranom_player_story
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
