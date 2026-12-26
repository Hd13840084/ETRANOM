# v1496 item7 place pill (2026-12-27 Tehran)
Fault in-game: place pill stale «بیرون شهر منطقه خانه ۱» in settlements/zones/sky. Roots: outside sync no scene guard + cached key; scene paths skipping travelTo never re-hud.
Fix: outside sync guard+key reset; frame scene watcher re-hud on any scene change.
Disposable traversal city/outside/3 settlements/z1_1/z1_5/z2_1/z5_3/z10_5/sky: movement all, place labels exact each scene, badge v1496 FPS61-62. Collision/visual phone proof owed, NOT ticked.
