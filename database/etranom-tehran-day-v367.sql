-- v367: daily server gates reset at Tehran midnight (Asia/Tehran),
-- matching the client ledger/training/hidden-ruin/guild-raid rotations.
-- current_date follows the function timezone setting.
alter function public.etranom_ash_home_garden_v210()
  set timezone = 'Asia/Tehran';
alter function public.etranom_ash_home_rest_v210()
  set timezone = 'Asia/Tehran';
alter function public.etranom_guild_hall_defense_v209(uuid)
  set timezone = 'Asia/Tehran';
