-- ETRANOM NPC friendship sync
create table if not exists public.etranom_npc_friendship (
  user_id uuid not null references auth.users(id) on delete cascade,
  npc_name text not null,
  friendship int not null default 0 check (friendship >= 0),
  last_talk_day text,
  updated_at timestamptz not null default now(),
  primary key (user_id, npc_name)
);
alter table public.etranom_npc_friendship enable row level security;
drop policy if exists etranom_npc_friendship_own on public.etranom_npc_friendship;
create policy etranom_npc_friendship_own on public.etranom_npc_friendship
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
