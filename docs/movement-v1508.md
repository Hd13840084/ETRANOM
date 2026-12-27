# v1508 movement / stuck-spawn fault-hunt (2026-12-27 Tehran)

Trigger: live v1507 parent browser check — hero beside the market gate
did not move with the virtual joystick in two checks, while the same
method moved on v1506 and the v1507 diff was version/test/doc only.

## Root causes found (disposable proof, local repo)

1. Whole-plate-piece building bodies sealed Ash City streets. The
   building piece boxes include street margins, so whole-box solid
   (map-root buildingSolid + the __physicalTable847 body the v993
   sweep/teleport reads) made open streets "inside a building":
   click-walk wedged forever at the clinic east edge (840,1142) and
   guard north edge (1100,1532), and north Ash City was unreachable
   on foot by click (sampled tangent routing oscillated south of the
   fountain, 20s, dist 701).
2. 68px footprint probes (v1471) plus expanded prop ellipses
   (+16/+12), an oversized fountain basin ellipse (166x116) and 34px
   NPC bodies double-counted the hero body and sealed plaza ring
   streets beside the benches.
3. Click routing had no real pathfinding; freeTarget552 retargeted
   free street points beside a building to another building's
   entrance (guild/pvp fronts -> inn/ench).
4. Cardinal click-move into a round prop/building edge wedged: the
   free axis had ~no input, so no slide ever fired (pvp route north
   of alch, 1173,906).

## Fix

- Building solid and physical-table body shrunk to the building
  inside the plate piece (10% sides, top 22%), entrance corridor
  unchanged; fountain basin to the visible water rim (150x92 at
  y1000); NPC body 34->22; prop collision exact visible ellipse;
  footprint probes 68px->48px (feet/ring width).
- freeTarget552: a free point is the destination itself.
- Grid A* click routing (window.__path1508) over the same collision,
  clearance fallbacks 30/22/14/0, LOS smoothing against the footprint,
  dense waypoints, progress-watchdog repath at a different clearance,
  final-edge arrival beside NPC/stall bodies. One cached chamfer
  distance grid per scene/step (8s TTL) serves every clearance;
  binary-heap open list. Outside/bossroom keep sampled routing.
- Tangential slide when a click-move axis is blocked (joystick pure
  cardinal still stops at the edge, v1039); rotated step out of
  concave corners; old v900 sidestep no longer replaces an A*-routed
  target mid-route.

## Disposable proof (fresh accounts, Eron untouched)

- Click routes from spawn 8/8 arrived: north gate 8s, guild front 6s,
  market front 8s, temple front 6s, stable front 5s, south gate 3s,
  smith click (retargeted front) 4s, pvp front 9s. Before the fix
  the same harness was 4/8 with 18s wedges.
- Joystick from spawn moved in all 8 directions (dist 116-565 in
  1.6s, centre never solid); market-entrance spot moved E/W/N/S
  (dist 146-415).
- Collision still blocks: clinic body not entered (stopped east of
  it, insideBody false), NPC body not entered, fountain basin centre
  never solid. Guild entrance interact entered the interior and exit
  returned to the city; settlement (grainfield) click route arrived.
- Path timing (jsdom): first distance-grid build + path 70ms,
  cached clearances 2-4ms, 10 cached paths 69ms total. Before: each
  clearance rebuilt a 5-probe grid, 130-220ms per repath.

No new SQL (movement only), no extra button. Regression test
tests/movement-v1508.test.mjs. Live deployment and Eron phone proof
still owed; nothing ticked (item 1 ticked, 2-12 unticked).
