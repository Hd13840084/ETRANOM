# Godot Ash City on main game — v1548 (2026-12-27 Tehran)
Eron confirmed continuing despite security warning; Godot directly on main
version, engine fully connected, login fixed. City keeps original shape,
buildings and layout (masterpiece plate boxes 1388x1361), every building
and thing redesigned as separate Godot entity, darker Eldoria/ETRANOM,
Astria-reference quality/living detail and better.
- Original pieces sliced godot/assets/original/ (11 buildings + fountain +
  ground), placed at exact original boxes, labels, exact collision,
  entrance lane open, contact shadow, y-sort.
- Living: fountain spray, ash, petals, smoke, water sparkle, butterflies,
  birds, lamp glow flicker, pixel detail layer (~1600 entities).
- Connection: supabase_bridge in export, same session/account/save,
  login/signup/hero-create overlay, position save merged via same RPC,
  return button. /godot-city/ split-wasm same-origin on Pages, block
  functions removed, entry pill on main game, build v1548.
- Disposable proof: signup 200, create hero 200, profile same hero,
  save write 200 conflict false, reload pos (260,330) coins 100,
  relogin 200. Eron untouched. MOVE_TEST dist 302/1s. Headless clean.
- No new SQL. No tick. Live exact-link + Eron phone proof owed.
Links: main https://etranom.pages.dev/?v=2026-12-27-etranom-v1548
Godot https://etranom.pages.dev/godot-city/?v=1548
