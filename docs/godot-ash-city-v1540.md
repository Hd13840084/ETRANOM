# Godot Ash City connected — v1540 (2026-12-27 Tehran)

Eron approved the Godot Ash City design and ordered: connect Godot to the
game now, Ash City first, exact and fully detailed, professional quality,
no backdrop plate pictures.

## What was built
- Designed sprite pieces cut into 41 separate transparent entities
  (`godot/assets/sprites/`): 11 buildings (smith, inn, alchemy, guild,
  clinic, enchanter tower, fire temple, guardhouse, market, arena,
  stable), 11 NPCs, hero gunner, fountain, tree, lamp, crate, barrel,
  stall, brazier, bench, sign, grass, pebbles, cobblestone patch, bush,
  flowers, fence, city gate, cart, bridge. Sheets in `godot/assets/`,
  cutter `godot/tools/cut_sheets.py` (magenta key + despill + alpha erode).
- Scene `godot/scripts/ash_city.gd`: tile ground with plaza rings, roads,
  runes, worn cobblestone patches; every building its own entity with
  contact shadow, Persian label, exact body collision and open entrance
  lane, y-sort depth (hero walks behind buildings); fountain with animated
  water spray; 52 props + 110 detail pieces (grass/pebbles/bush/flowers),
  north gate + fences, carts, bridge over stream; drifting ash particles,
  circling birds, flickering lamp glow; hero + 11 NPCs full-body designed
  sprites with walk/idle/patrol animation and compact Persian labels;
  smooth camera; joystick bottom-left, attack largest + skill arc + small
  outer arc bottom-right, orbs top-left with real hero values, minimap
  top-right, place pill + return button top-centre, centre free; HUD
  layout recomputed per portrait / landscape / landscape-fullscreen.
- Connection (`godot/scripts/supabase_bridge.gd`): same account and save.
  Same-origin session reuse (`sb-<ref>-auth-token`), refresh when expired,
  login/signup/hero-create overlay in Godot, hero load from
  `player_profiles` + `game_saves`, position written back through the same
  `etranom_save_game_state_v1643` RPC merged over the loaded save (coins,
  items, quests never erased), conflict adopts server revision and
  retries once. Return button saves then goes back to the main game.
- Entry from the main game: «🏰 شهر خاکستر Godot» pill in `index.html`
  linking `/godot-city/?v=1540`; main build bumped v1539 -> v1540.
- Hosting solved: engine wasm (38 MB) split into 4 parts <12 MiB with a
  fetch shim reassembling it in the browser (`godot/tools/pack_web.py`),
  so it opens same-origin on Cloudflare Pages and shares the session.
  Parts hash verified identical to the exported wasm.

## Disposable proof (Eron untouched)
- Signup 200 with token; `etranom_create_hero_v176` 200; first save
  conflicted because create already wrote the save row (bridge fixed to
  load revision first + conflict retry); profile read back same hero
  level 1 gunner; save with revision success; reload same hero, coins
  100, Godot position (260, 330) persisted.
- Godot 4.5.1 headless run clean; rendered screenshots inspected
  (landscape): buildings/NPC/hero full-body, labels readable, buttons
  separate, centre free. Faults found and fixed from screenshots: hero
  hidden behind arena (spawn moved), magenta fringe (alpha erode),
  oversized HUD, emoji tofu (icon font + Persian small labels), plain
  ground (cobble/detail/life added), Ren behind stall (prop exclusion).

## Honest remaining
- Live exact-link browser check + Eron phone proof (three modes) owed;
  parent agent runs the live check. Ground tiles are still simpler than
  the approved design's painted cobblestone; walk cycle is whole-body
  motion on the designed sprite, not separately painted frames.
- No new SQL. No tick (only item 1 ticked by Eron).
- Links: main https://etranom.pages.dev/?v=2026-12-27-etranom-v1540 ·
  Godot city https://etranom.pages.dev/godot-city/?v=1540
