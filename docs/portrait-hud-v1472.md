# v1472 item2 portrait phone scale/HUD (412x915)
Item1 v1471 body/label preserved; camera unchanged (z .85 outdoor/.88
indoor, hero 91.8/98.6 CSS px, NPC/buildings same camera, labels 11/13).
Measured CSS cascade faults in v1462 layout: FPS badge top76 overlapped
status (h~87); place pill overlapped top resource circles; potion sat
inside the skill cluster; sky pill anchored under minimap overlapped the
quick column; interact button overlapped skills corner.
Fix (portrait module, final cascade): status top-left 116 wide, FPS below
it top100; resource circles top-centre, place pill top38, online top64,
target top96; minimap 56 top-right, quick 32x32 grid top76, quest 30vw
top154 max-h64, sky pill top226 right column; joystick 72 bottom-left,
skills scale .60 bottom-right, potion left of skills, interact above
skills right. Model rects: zero overlaps, centre free, HUD 17.2% with every conditional pill shown.
Honest: CSS-cascade model + repo test, not live phone proof; parent live
check + Eron phone screenshot owed before item2 tick. No FPS/SQL, Eron
untouched/not signed out. Sky south 00:30 disposable only.
