# v1418 FPS loader root
Live v1417: cold+reload auto-entry restored, FPS avg6-13 worst5-8 over 45s interior.
Served profile: index no-store, main-v1417 application/javascript immutable, sw.js max-age=0. 249 modules, 4,564,533 bytes; largest danger 1,150,385 + outside 666,367. Node parse all modules 161ms (fast CPU; cloud browser slower).
Root: loader slices were 4ms separated by a painted frame (rAF). At FPS6-13 that is only ~4ms loader CPU per 80-160ms frame, stretching module execution across the whole measurement window and delaying final-draw/world/races layers; every measured frame competed with loader. Warm neighbour decode also started 15s after entry regardless of FPS/modules.
Fix: macrotask yield, 16ms slices while FPS<20 (8ms otherwise) so loader finishes in seconds and browser still paints between macrotasks; warm gated on FPS>=40 or modules done; NPC resample quality follows FPS like hero/plate; __frameCost1418 adds backBuilds/plateBuilds/loaderDone beside canvas/dpr/scene/sim/loader.
Entry/races untouched. No SQL. Eron/checker untouched, no sign-out.
Live owed exact v1418 cold+reload auto-entry, FPS sustained after loader done, __frameCost1418 loaderExecuted/doneMs/backBuilds.
