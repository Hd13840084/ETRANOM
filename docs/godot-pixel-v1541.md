# Godot Ash City pixel detail — v1541 (2026-12-27 Tehran)

Eron: environment first, hero/NPC left for now; more detail, more pixel,
add pixels to everything until it is the best; then decided the Godot
redesign stays separate from the main game for now, old game untouched
and not deleted until redesign is complete, connected and approved.

- Pixel detail layer in `godot/scripts/ash_city.gd`: ~1,600 separate
  small pixel entities (pebbles, grass blades, dry leaves, cracks, moss,
  ash piles, flowers, stone chips, planks) with sharp nearest-neighbour
  pixels and multi-layer shading; pixel-textured ground tiles (plaza
  cobble, road, grass/dirt); fountain ripples, stream sparkle, flame
  tongues, chimney smoke, falling leaves, drifting ash, birds, lamp glow.
- Nearest texture filter project-wide: no blur, no stretch.
- Settlements + interiors design sheet prepared for Eron approval
  (not applied): workspace/your_files/etranom-designs/godot-settlements-v1/
- Separate from main game: Godot entry pill removed from index.html;
  sample lives at its own link for Eron to inspect. Account/save bridge
  stays test-only; Eron hero untouched. Old game not deleted.
- Godot headless clean; scene screenshot inspected. Software-render
  screenshot FPS is not phone proof; phone FPS/load proof owed.
- No new SQL. No tick.
