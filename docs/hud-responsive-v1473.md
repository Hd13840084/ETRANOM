# v1473 item2 responsive HUD (Eron phone screenshot)

Root: v1472 fixed portrait only. Landscape phone (~915x342 CSS after
Chrome bars) kept fixed desktop px: 112px minimap, 188x236 skill
cluster, 50px resource orbs, 84px joystick, 17px labels — overlapping
right buttons and covering the world.

Fix: one viewport unit `--hudU:clamp(23px,min(7.4dvh,8.5dvw),36px)`
scales orbs, minimap (top-right, <=68px), 2x2 quick grid beside it,
3x3 nested skill cluster (potion/Q/W, food/E/R, roll/manual/auto),
joystick, interact, potion, quest/party/feed left stack and
place/online/target/sky centre stack in both orientations, with
`100dvh` + safe-area insets. Portrait gets its own non-overlapping
columns. Labels scale with viewport height (11px short landscape,
12px portrait); interior NPC plate height 1.9->1.5 font units.
First pointer/key interaction requests fullscreen (navigationUI
hide, no extra button); denial is caught and the dvh HUD still fits.

Measured model (all conditional elements shown at once):
915x342 unit25.3 mini56 skills86 hud20.1%; 844x390 20.8%;
740x360 24.4%; 915x412 18.9%; 412x915 19.3%; 360x740 24.3%;
1920x1080 3.9%. Zero overlaps, centre free at every size.
Test tests/hud-responsive-v1473.test.mjs PASS.
Item1 body preserved. No FPS/SQL, Eron untouched/not signed out.
Live + Eron phone screenshot still owed before item2 tick.
