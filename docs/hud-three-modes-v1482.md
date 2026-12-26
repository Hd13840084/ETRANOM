# v1482 item2 three exact HUD modes (2026-12-27 Tehran)

Eron 01:20: buttons still not good; exact layouts in 3 modes in order —
1 portrait, 2 landscape non-fullscreen, 3 landscape fullscreen — each
button its own circular sprite in its own exact place, never combined or
one image. Eron 01:22: after this, continue other stages without his
approval until he later approves each individually; Luna must check very
thoroughly all details inside the game for every stage. No tick until
Eron approves item2 himself.

## Implementation
- Final HUD layer `hudFinal1482`, last style in head, first paint
  (v1481 root fix preserved: no late module injection).
- Three distinct variable sets, in his order:
  1. `portrait` — unit clamp(28px,8.2svw,36px), minimap min(74px,20svw)
     circular top-right, quick 2x2 below minimap, badge top-left, orbs
     small top-centre, party/feed/location/online/sky/target ordered left
     column, quest right column below quick, joystick bottom-left,
     interact above joystick, skills bottom-right, toast pill below
     target column.
  2. `landbar` (landscape, browser bars, height <400) — unit
     clamp(24px,7.4svh,30px), minimap top-right, quick 2x2 left of it,
     orbs top-centre, pills/target ordered centre column, party/feed/
     quest left column, joystick/interact bottom-left, skills
     bottom-right, toast bottom-centre pill.
  3. `landfull` (landscape fullscreen or height >=400) — unit
     clamp(28px,min(7.6svh,8.5svw),64px), minimap up to 148px desktop,
     same exact order using full height.
- Real mode detection in an early script right after the canvas (before
  HUD parse): orientation + `document.fullscreenElement` + viewport
  height; sets `body[data-hudmode]`; live switching on resize,
  orientationchange, fullscreenchange, visualViewport resize, no reload.
  Media-query fallbacks carry identical variables.
- Every button separate circular sprite element: quick bag/quests/map/
  menu each own `.qb` with own atlas icon; skills Q/W/E/R each own
  `.rtSkill` with own skill artwork; roll/potion/food/mount/auto/manual
  each own slot; manual attack golden sword, largest, thumb corner;
  joystick circular; orbs circular; minimap circular. No combined
  cluster image (`#quick`/`#rtSkills` background none), no English words.
  Hydrate path fixed: manual button now carries `data-slot="manual"`
  (was `sword`, unpositioned before the danger module rendered).
- Badge ⟳ fix (live v1481: «FPS 17 ~13 ↓7 / 5.3ms • توان 189 • سقف — •
  v1481 ⟳»): served index lagged main, stale `__badgeOlder1203` kept the
  mark beside the equal actual version. `badgeOlder1482(build,want)`:
  mark only when actual BUILD < requested; equal/newer never. Frame
  badge and live-faults writer both recompute from BUILD and always show
  the served build text. Ceiling سقف — in slow browser stays correct.

## Verification (repo + in-game disposable, not phone)
- `tests/hud-three-modes-v1482.test.mjs` PASS: mode detection executed
  (portrait 412x915/360x740, landbar 915x342/844x390, landfull
  915x412 fullscreen + 844x390 fullscreen override + desktop), live
  switching portrait->landbar->landfull without reload, layout rects
  per mode zero overlap/clipping, centre free, HUD <25%, ten separate
  slots pairwise no overlap, manual largest, minimap top-right,
  joystick bottom-left, interact above joystick, separate circular
  sprite assertions, badge mark both cases, strict ceiling dash.
- Older HUD/FPS tests updated and PASS: hud-badge-v1479, hud-exact-v1480,
  hud-responsive-v1473, hud-final-v1481, fps-deep-v1478. Syntax OK.
- In-game disposable harness (jsdom, real Supabase, local repo server,
  empty localStorage, Eron untouched): auth ready portrait badge
  «FPS — • v1482» no mark; direct disposable signup 200 + session,
  reload to creation, races 30 / classes 10, unique hero created,
  entered Ash City lv1 coins100; portrait badge
  «FPS 61 ~59 ↓59 / 2.7ms • توان 368 • سقف 60 • v1482», slots
  Q,W,E,R,roll,potion,food,mount,manual,auto, quick bag,quests,map,menu,
  manual/quick border-radius 50%; movement ArrowDown hero
  (1024,1270)->(1024,1611); resize to 915x342 mode landbar badge exact;
  fullscreen 915x412 mode landfull badge exact; back to portrait;
  reload same hero/lv/coins/scene, badge exact no mark.
- Honest faults/limits: jsdom harness only, not Eron phone; UI signup
  click did not complete inside jsdom (direct API signup + planted
  session used; UI auth path is item3 deep check); one jsdom
  MutationObserver RangeError during creation innerHTML (suspected
  harness-only, browsers queue mutation callbacks as microtasks);
  phone screenshots in all 3 modes still owed for Eron's own approval.
  Item2 NOT ticked.
