-- ETRANOM V2981-V3070 gems/enchant, mailbox, talents/title sync
create table if not exists public.etranom_player_extras (
  user_id uuid primary key,
  sockets int not null default 0,
  enchant_level int not null default 0,
  talent_power int not null default 0,
  talent_defense int not null default 0,
  talent_hp int not null default 0,
  title_name text not null default 'تازه‌وارد',
  mail_streak int not null default 0,
  friend_points int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.etranom_player_extras enable row level security;
