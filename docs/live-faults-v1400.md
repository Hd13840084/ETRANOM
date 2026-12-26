# v1400 live v1399 faults root fixes + Region 1 areas 2-5

Live v1399 (2026-12-26 16:19-16:22 Tehran, saved login, observation
+ short walk only): ground click moved east and stopped west of
planter/pillar, planter beside, gate pass, crate beside first.
Faults: FPS 13-16 avg 21-22 worst 11, reload 10->13 avg 21; first
frame Ren label + detached shadow no body, Darya giant cropped
pixel body + shadow; reload labels + shadows, bodies absent; black
cage around weapon/counter, strands, specks moving east; brown
strip 55-60px every frame; hero stood on crate before counter and
wall/crate junction; ring overlapped door edge.

## Roots found in actual paths

- NPC first frame/reload: redesigned sheets are 4x3 cells
  (1792x1344). Old fallback `drawFrame` assumed deleted 19x160
  layout: market keeper idx 190 -> source y 1600 beyond sheet
  height 1344, canvas drew nothing but shadow + label painted.
  Guest idx 76 cropped an arbitrary giant piece. Sister-sheet
  substitution could draw wrong bodies. Danger module (140/246)
  with the correct mature path arrives late.
- Brown strip: interior camera pad 36 overscroll below the 1760
  room; at zoom 1.45 that is ~52 screen px of flat fill.
- Collision: depenetration searched only radius 128; expanded
  solids + footprint pocket nearest free point can be farther, so
  hero stayed on crate/wall. Idle hero never depenetrated (guest
  can walk into footprint). Exit corridor 72 wide let ring overlap
  door edge; gate pillars had no solid.
- FPS/reload: loader pool 4 = 62 fetch rounds for 246 modules;
  service worker registered only on window load, first-visit
  fetches uncontrolled, reload refetched everything.
- Black cage: rotated leg halves opened a V gap showing counter
  verticals through the body.

## v1400 fixes (repo)

- `drawFrame`: sister substitution deleted; source-rect bounds
  guard returns false before shadow/label.
- Early correct interior NPC in index: approved 4x3 mapping
  (market=8 Ren, guest=4 Darya), largest alpha component cleanup,
  sole measured, shadow only with real body, false while decoding.
  Used by base drawInterior and city-interiors fallback. NPC sheet
  preload fetchpriority high.
- Interior camera pad 0: clamps exactly inside room.
- Depenetration coarse-to-fine to radius 256; idle depen; exit
  corridor 46; gate pillar solids, centre lane open.
- Loader pool 8, 6ms slices; SW registers immediately and
  precaches versioned modules on install in batches; cache-first
  versioned assets only, no auth/API caching.
- Centre coat strip behind leg halves (hero walk, NPC walk, early
  NPC); leg rotation softened. 120 walk phases unchanged.
- Region 1 areas 2-5 (Thorn Grove, Ash Hills, Vardash River,
  Rootbound Ruins): 15 separate kit sprite props each beside
  camp/ruins/shrine/gate/banks, depth-sorted, contact shadow,
  lantern glow, exact ellipse collision. Landmarks/ground
  preserved, not repainted; live proof owed.

## States

- Repo: v1400 (this commit). Supabase: no SQL executed.
- Live: not yet proven. Strict exact-link check owed: first frame
  and reload Ren/Darya complete bodies, no detached shadow/giant
  crop, no brown strip, stop beside crate/counter/wall/planter/
  pillar, ring inside door opening, no cage/strands/specks moving
  east, sustained FPS after warmup and reload FPS.
- Item/skill rules preserved: full item-character design and exact
  per-skill animation unchanged. Eron hero/checker untouched;
  disposable account only for state-changing tests.
- Sky east window 17:00-17:15 Tehran: disposable account with
  scroll only, never sign Eron out.
