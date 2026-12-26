# v1413 FPS loader-fast

Live v1412 cold+reload auto-entry OK, body/HUD complete, FPS 7-16 avg13-15 worst9-12 (worse than v1410 15-21). Root: v1411/v1412 throttled 249-module loader to 1.2ms + two painted frames + 50ms low-FPS pause and delayed it 2.5s, stretching module execution across the whole measurement window. Main alone had reached FPS67 in v1408. Fix: entry gate unchanged; loader starts immediately after entry, fetch pool 12, 8ms slices yielding a macrotask, warming delayed 15s. Balanced races unchanged. Live proof owed exact v1413 FPS after loader done + reload.
