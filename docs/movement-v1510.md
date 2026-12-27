# v1510 — market interior furniture collision + click target-in-solid

Live v1509 faults (2026-12-27 11:05–11:40 Tehran, exact link, Eron's
hero only walked): click-to-move north inside the market wedged beside
crates/flowerpot west of the fruit stall and further clicks did not
move (joystick freed it); the hero walked onto and stood on the fruit
stall, blue canopy, meat counter, crates and flowerpot.

## Root causes (disposable harness proof, fresh accounts)

1. Interior movement collision (portrait-body-hud-v1440) returned
   `false` for city interiors without ever consulting the measured
   GEO11 furniture/prop solids (`solid862` in city-interiors-v848) —
   the same bug class as the v1502 settlement props. Only the generic
   counter ellipse and keeper/guest r34 bodies were solid, and the
   ellipse sealed both market aisles.
2. The old market solids were 5 coarse rects with a .055 (77px)
   margin; with the footprint probes (±24/±12) they sealed the room
   band-to-band, so they could never be movement collision as-is.
   The market crates/barrel props at (430/978,1510) sat in both aisle
   mouths, and the bottom bands (`py>1408, px<430|x>978`) plus arch
   pillars at exit±82 sealed the aisle mouths / east floor.
3. Click target resolution was centre-only: a click beside a
   stall/prop edge kept a footprint-solid target, and a deep click
   inside a stall (search r≤360, first angle) returned the hero's own
   spot (= no movement) or a far-side sealed pocket edge.
4. A* grid cells were centre-only, so low-clearance waypoints sat
   18px from a stall — inside the footprint — and click-walk wedged
   on the corner. An intermediate fix (clearance clamped to
   min 24+step = 40px from every solid cell centre) sealed the market
   landing pocket (57px flowerpot/Darya gap, Ren ring): A* was null
   to everywhere and click-north cleared in 2s. Grid cells are now
   footprint-free centres and clearance is only extra margin beyond
   the footprint.
5. Click routing did not see the swept-movement building body
   (`cityBody993`, outside-reset-clash-v959): A* routed through the
   guard body west strip (solidAt entrance corridor said free, sweep
   said solid) and click-to-market wedged at (1124,1544) for 30s.
   The A* grid key also ignored which interior scene `in` was, so
   guard/temple clicks routed on the cached market grid; and the
   bag-detail interior-entry poll erased a fresh click made within
   its 600ms window after entering.

## Fix

- v1440 city-interior branch consults `solidFurn` (furniture/props/
  bands only; keeper/guest stay the drawn r34 bodies); the generic
  counter ellipse is settlements-only now.
- Market stalls re-measured from the plate (13 rects: NW blue, W
  fruit, NE green, bakery+crates, yellow, scales table, meat, teal,
  centre fruit, SE blue, gate flowerpots/crates); furniture margin
  is a front lip only (`v<r[3]+.006`), footprint probes keep feet+
  ring off the furniture. Clinic/ench/temple/guard rects nudged so
  their aisles stay footprint-wide. Market props moved onto the
  drawn bottom crate stacks (352/1056,1548); bottom bands narrowed
  (`py>1490, px<400|x>1010`), arch pillars at the drawn columns
  (exit±120), exit lane width matched to the v1440 corridor.
- `freeTarget552`: a footprint-free point is the destination itself;
  a click inside/near a solid resolves to the nearest footprint-free
  edge on the hero side (r 16→760, hero-distance sorted), verified
  A*-reachable so a sealed pocket edge is skipped. Clicks carry a
  timestamp so the interior-entry poll cannot erase a fresh click.
- A*: footprint-free grid cells (centre + ±24/±12 probes + city
  building body), clearance = extra margin beyond the footprint,
  grid/path keys per interior, goal/start free-cell search widened
  (r<44), final leg only to a footprint-free target, and a
  time-gated fail-clear for a genuinely unreachable target instead
  of sampled-routing into a stall forever.
- `window.__cityBody993` exported; `__solidFoot1396` centre includes
  it (entrance notch preserved), so footprint, depenetration, slide,
  LOS and grid all share the swept-movement body truth.
- Version v1509→v1510 (BUILD, meta, cache-busts incl.
  city-interiors-v848, portrait-body-hud-v1440,
  outside-reset-clash-v959, telegram link, bumped tests), regression
  test `tests/movement-v1510.test.mjs`. No new SQL, no extra button.

## Disposable proof (fresh accounts, Eron untouched)

Badge v1510, no ⟳. Market probes: fruit stall, SE blue canopy, meat
counter, crates, barrel, scales table, teal/green/yellow stalls all
`solid+foot=true`; landing, west aisle (410,1250), east aisle
(940,1250), north carpet free. Joystick north into the fruit stall
stops at y1448 (dist112, never on it); west/east from landing
dist180/173; west into crates stops dist36 at x524; west aisle north
dist424, east aisle north dist1138; Ren/Darya bodies block
(dist26/60). Clicks: onto fruit stall and into blue canopy resolve
to the east edge and arrive 4s; click north carpet arrives 10s
(727,424); west aisle 5s, east aisle 6s, beside-crates north 9s,
back to exit 11s. Joystick south walks out to Ash City, joystick
north from the steps walks back in. Clinic centre table solid,
click north 9s; guard centre table solid, click north 9s; temple
click north 7s. City click routes from spawn: north gate 8s, south
4s, market front 4s, guild 7s, temple 5s, stable 5s (before the
city-body fix, market wedged 30s at the guard body). City path
timing jsdom: first grid+path 136ms, 10 cached paths 7ms. One
jsdom `Maximum call stack size exceeded` harness noise in some runs,
none in the final verify run.

Tests: movement-v1510 + 30-test bumped regression set PASS
(movement v1508/v1509, hud badge/3-modes/exact/responsive,
deploy-heal, auth, world/sky/monsters/online/items/anim/races/hang).
`fps-deep-v1478` FAIL pre-existing (stale danger ?v=1478 assertion,
verified identical on clean HEAD d1cc1afb).

Honest states: repo pushed + remote HEAD verified; Supabase no new
SQL; live deployment NOT verified by builder (parent browser check
owed); Eron phone proof owed; NOT ticked (item 1 ticked only,
items 2–12 unticked).
