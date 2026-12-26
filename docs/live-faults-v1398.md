# v1398 — live v1397 faults + approved settlements section

Live v1397 proved: W/arrows move, ring attached, interior props
visible, Ren/Darya complete after 10–15 s. Faults: FPS instant 15–19
avg ~21 worst 11 reload 8–19; first frame Ren/Darya absent/dark
cropped shape; reload labels+shadows only, bodies absent ~10 s; black
cage/strands/specks moving east; brown bottom strip; ground clicks no
displacement; collision failed (hero on planter/gate pillar/arch/
sack/crate/counter/wall).

## Roots fixed in actual live paths
- NPC atomicity: base `drawFrame` painted contact shadow before the
  sheet-ready check and city-interior labels painted unconditionally.
  No body = no shadow, no label (keeper/guest body flags).
- Duplicate downloads: danger module fetched ash/settlements/sky NPC
  sheets at `?v=1379` while index used `?v=1378` (duplicate
  1.2–1.7 MB each); interior atlas duplicated world-ash atlas.
  URLs unified, one download each.
- Reload: 244 versioned modules + multi-MB sheets refetched every
  reload. Cache-first service worker for versioned asset URLs only
  (changed files bust by query); loader fetch pool 12→4 so images/
  auth are not starved; execution slices 8→4 ms; max slice profile
  in `__loader1393`.
- Black cage/strands: three horizontally offset torso bands in walk
  frames opened dark seams — upper body is one piece now; NPC cell
  alpha threshold 24→48 breaks faint strand bridges.
- Brown bottom strip: flat `#2a1c12` fill below the room — mirrored
  floor strip instead.
- Ground click: click path never healed stale panel/auth gates
  (keyboard did), frame drain erased the target; target now
  footprint-free; 18 px dead zone → 6 px.
- Collision: footprint probes ±18/±8 narrower than feet+ring →
  ±26/±12 + corners; depenetration centre-only → footprint; v1393
  shallowing step tunneled into props when open ground lay beyond —
  deleted; slide endpoint-only → midpoint checked; wedge teleport to
  city fountain deleted; guest collision 84 → body+feet 46.

## Approved settlements/houses section
Grainfield/Rootwood/Ironhollow keep separate alpha building/gate/
centre pieces; 8 separate living props each from the approved
building-kit atlas (lanterns with live glow, crates, barrel, planter,
bench, sign, fence), depth-sorted with buildings/hero/NPCs, contact
shadow, exact ellipse collision. Player houses keep approved new
20 types × 5 stages atlas. Honest scope: plates/buildings preserved,
not repainted from design sheet.

Repo test `tests/v1398-live-faults.test.mjs` passed. No SQL.
Eron/checker untouched, disposable tests only. Live proof owed:
sustained FPS, first-frame/reload bodies, click displacement,
collision stops, settlements props. Region 1 next.
