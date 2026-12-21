-- ETRANOM etranom_player_economy_mail sync
create table if not exists public.etranom_player_economy_mail (
  user_id uuid primary key references auth.users(id) on delete cascade,
  bank_balance int not null default 0, auctions int not null default 0, mail_streak int not null default 0, durability int not null default 100,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_economy_mail enable row level security;
drop policy if exists etranom_player_economy_mail_own on public.etranom_player_economy_mail;
create policy etranom_player_economy_mail_own on public.etranom_player_economy_mail
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
