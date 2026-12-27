# ETRANOM — Godot redesign

Eron's order (2026-12-27): redesign the whole game in Godot, piece by piece,
in the same shape and identity. The current web game stays live until each
Godot part is proven; nothing here replaces it before Eron approves the
design of that part.

## Rules
- Same world: Ash City (11 buildings), 3 settlements, 10 danger regions x 5
  areas, sky archipelago, 30 races, 10 classes, customization, items,
  skills, 460 monsters, market, guild, online save (Supabase).
- Every visible thing is a separate entity: tile ground, buildings with
  roof/body/entrance/front-back layers, trees, props, hero, NPCs, monsters.
  No backdrop plate image, no stuck-on picture.
- Characters full-body, natural proportions, animated limbs, feet on ground,
  compact labels. Buttons separate circular sprites, attack largest at the
  right thumb, skills in an arc, joystick bottom-left, minimap top-right,
  orbs top-left, centre free — portrait / landscape / landscape fullscreen.
- New visual design is shown to Eron first and applied only after approval.
- Disposable accounts only for tests; Eron's hero is never touched.

## Status
- Godot 4.5.1 stable (editor verified headless, scene runs clean).
- `scenes/ash_city.tscn` + `scripts/ash_city.gd`: Ash City skeleton — tile
  ground, fountain, 11 buildings with exact collision and open entrance
  lane, props, 11 NPCs with idle life, hero with walk animation, camera,
  joystick + HUD arc.
- `scripts/supabase_bridge.gd`: Auth + save RPC bridge (same account/save).
- Design image for approval: `workspace/your_files/etranom-designs/godot-ash-city-v1/`
  (outside repo). Not applied until Eron approves.
