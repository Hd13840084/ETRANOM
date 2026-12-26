# v1427 FPS paint pacing + interior plate LRU

Live v1426: FPS ~14 avg, gap 50-114ms, js 1.5-7ms, d10/96k, dom368, cv2, txt1194 (cumulative), gr9, img53 (resource entries).
Scene already ~10 draws / 96k area, so another static-scene cache would not remove the cost: repaint+composite every rAF is the cost.

Fix: when non-JS gap EMA > 40ms, pace canvas paint to 15Hz for 3s. Canvas keeps last frame (static frame cache).
Sim/input/minimap/presence still run every rAF; living NPC/cat/effects animate at paint rate.
Movement, action, entrance, battle, panel, scene/camera/size/modules/near-label change force instant paint.
After 3s, 1s full-rate probe; re-enter pacing only if gap still > 40ms. Healthy FPS never paces.
Diag badge adds pc skipped/painted.

Images audit: region plates LRU cap8 already, settlements 3, outside warm 8 gated.
Interior plates were unbounded: now LRU cap4, current never evicted, dropped reference releases decoded bitmap.
img53 is resource-entry count, not retained decoded count.

Entry, visual, balanced races preserved. No SQL. FPS 60 not live-proven.
