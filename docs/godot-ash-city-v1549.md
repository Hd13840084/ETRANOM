# Godot Ash City depth/overlap fix — v1549 (2026-12-27 Tehran)
Eron: sprites overlap while moving, buildings look broken.
Root: building/fountain sprite offset used box height instead of texture
height, so every piece sat shifted over the plate building (double,
misaligned). Fixed offset to texture height: pieces align exactly on
their original boxes, one clean building.
- Y-sort by feet/base for hero/buildings/fountain; hero behind a
  building is covered by it, in front he covers its base (shots stand/
  behind/front inspected).
- Pixel detail never placed on a building body/roof (world rect check),
  ground layer z-90; living particles lowered to thin atmosphere layers,
  water sparkle behind entities.
- Labels above buildings. No purple fringe, no patchwork ground
  (inpaint attempt rejected by screenshot, reverted).
- Headless clean. No new SQL, no tick. Live + phone proof owed.
Link https://etranom.pages.dev/godot-city/?v=1549
