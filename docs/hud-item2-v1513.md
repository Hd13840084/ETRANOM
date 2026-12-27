# v1513 item2 buttons redo — Albion thumb arc (2026-12-27 Tehran)

Eron 14:35: «از ۲ شروع کن هنوز یه سری مشکلات داره دکمه هاش اصلا دقیق
نیستن در هر یک حالت برو بازی های دیگه رو ببین و دکمه هارو دقیق بچین».
No tick; item1 only ticked. Phone screenshots in all three modes owed.

## Research used (principles only, no assets/code copied)
- Albion Online mobile (official Queen Patch 11 notes + mobile guides):
  virtual joystick left thumb, ability cluster right thumb, top-right
  minimap with zone label, portrait/HP+energy top-left, compact party/
  quest left side, chat bottom-centre, context interact, ~7-button hotbar.
- RuneScape Mobile UI case study / OSRS Mobile TLI rework: one ability
  bar only, rarely-used interfaces into sub-menus, minimap top-right
  toggle, responsive edge anchoring, no touch target under 44pt.
- TibiaME / Tibia mobile clients: joystick left, spell orbs + action
  buttons right under thumb, round minimap top, HP/mana bars top,
  hotbar along bottom, centre game view.
- Mobile HUD ergonomics: bottom thumb zones for primary controls, top
  strip read-only status, centre kept free, safe-area insets, >=8px gaps.

## Root faults in v1482 layout
- Skill buttons were a square 3x3 grid, not a thumb arc; sizes from a
  24-36px unit gave 25-35px skills / 23-31px quick buttons on phones —
  far under thumb size. Mount stuck out left of the cluster.
- Minimap 74px portrait / ~73px landscape-with-bars (tiny, half-clipped
  live), orbs top-centre colliding with badge/pills, joystick 58-78px.

## Fix (final HUD layer in head, first paint; three modes in Eron order)
1. Portrait: unit clamp(42px,11.7svw,50px). Attack golden sword 65px at
   412x915 bottom-right corner; Q/W/E/R 47px arc around it; potion/food/
   mount/roll/auto 42px outer arc; joystick 107px bottom-left; interact
   pill above joystick; minimap 95px top-right; quick 2x2 (45px) under
   minimap; quest under quick; FPS badge top-left; HP/energy/stamina
   orbs 40px top-left under badge; place/online/sky/target/party/feed
   ordered left column; toast below feed. Centre free.
2. Landscape with browser bars: unit clamp(42px,13.5svh,50px) from real
   height; attack 62-67px, skills 45-49px arc, small 41-44px; minimap
   82-92px top-right, quick left of it; quest/target/sky top-centre
   column; badge/orbs/place/online/party/feed left column; joystick
   96-104px, interact above it; toast bottom-centre narrow. No button
   under browser bars (viewport units + safe-area).
3. Landscape fullscreen: unit clamp(44px,min(14svh,7.5svw),56px);
   attack 73-75px, skills 54-55px, minimap 94-99px (128 desktop),
   same exact places using full height.
- Every button separate circular sprite element, own picture, own fixed
  place; no combined image, no sticker, no English word. Mode detection
  orientation + fullscreen + viewport, live switching, no reload.
- hudModel mirror in portrait-body-hud-v1440.js carries identical slot
  coordinates; test parses slot positions from the real stylesheet.

## Verification (repo + disposable, not phone, not live browser)
- tests/hud-item2-v1513.test.mjs PASS: rects from real CSS constants at
  412x915, 360x740, 915x342, 844x390 (bars), 915x412, 844x390
  (fullscreen), 1920x1080 — zero overlap, zero clipping, centre free,
  attack largest in right-thumb corner, joystick bottom-left, minimap
  top-right >=78px, orbs top-left, interact above joystick.
  Sizes: portrait attack65/skill47/small42, small phone 56/41/37,
  landbar 62/45/41 and 67/49/44, landfull 75/55/49 and 73/54/48.
- Disposable jsdom harness (fresh account, Eron untouched): signup,
  30 races/10 classes, gunner hero entered Ash City, badge v1513 no
  mark FPS60-61, slots Q,W,E,R,roll,potion,food,mount,manual,auto +
  quick bag,quests,map,menu present, movement keys moved hero
  (1024,1270)->(1228,1557), manual/Q/interact clicks no hang, mode
  switch portrait->landbar(915x342)->landfull(915x412 fs)->landfull
  (844x390 fs)->portrait in one session, badge exact throughout.
  One jsdom MutationObserver RangeError harness noise. jsdom has no
  layout engine, so pixel rects are proven from stylesheet constants +
  mirror model, not getBoundingClientRect; live-browser and Eron phone
  screenshots in all three modes still owed. Item2 NOT ticked.
