# v1466 item1 NPC painted legs/boots + hero NPC-equal height

Live v1465 (exact link, saved login, Ash City market, 1920x959):
hero/NPC unified, no fragmentation while moving, labels readable.
Remaining faults: Ren/Darya shins were flat navy rectangles and boots
huge black paddle ellipses, stuck-on style unlike their detailed
painted upper bodies; hero read shorter than the NPCs.

Pixel inspection of the approved NPC sheet (npc-ash-v1370, Ren cell 8,
Darya cell 4): the painted cells already carry styled legs and boots.
The faults were synthetic layers on top of them:
- v1456 V-carve from 56% height + below-76% navy darkening
  (rgb x .38/.42/.52) turning robe/boots into flat navy columns;
- v1461 navy leg strokes (#1b2942, width W*.145);
- v1458 boot ellipses rx W*.24 (diameter .48W = 41 world px per boot
  for Ren at H96, ~60 CSS px landscape) with light sole arcs.

Fix: all three removed. NPC = one unified painted cell (head redraw
kept, it read well live), painted legs/boots untouched, nothing
stuck on, nothing to fragment while moving.

Hero height: 96 -> 100 outdoor / 104 interior on every path (anim
late, main early + emergency, danger gunner bypass), NPC-equal;
label offsets unchanged and still clear the crown.

No FPS work, no SQL, Eron untouched/not signed out.
Honest: repo test + pixel inspection only; live + Eron phone owed
before item1 tick.
