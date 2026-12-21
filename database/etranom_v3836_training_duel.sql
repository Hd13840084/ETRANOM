-- ETRANOM etranom_player_training sync
create table if not exists public.etranom_player_training (
  user_id uuid primary key references auth.users(id) on delete cascade,
  trainings int not null default 0 check (trainings >= 0),
  duels_won int not null default 0 check (duels_won >= 0),

  updated_at timestamptz not null default now()
);
alter table public.etranom_player_training enable row level security;
drop policy if exists etranom_player_training_own on public.etranom_player_training;
create policy etranom_player_training_own on public.etranom_player_training
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
