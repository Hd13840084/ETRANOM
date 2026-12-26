# v1468 item1 hero height default

Live v1467: NPC painted legs/boots fixed. Hero still clearly
shorter than Ren despite H108 interior vs NPC H104.
Root: design1442 defaulted a missing customization height to
option index 0 = کوتاه, hScale .90 clamped to .92, so a hero
without an explicit height choice drew ~8% short; NPC head redraw
also extends above H. Unset height now means متوسط (hScale 1);
an explicit کوتاه choice still works.

No FPS, no SQL, Eron untouched/not signed out. Live + phone owed
before item1 tick.
