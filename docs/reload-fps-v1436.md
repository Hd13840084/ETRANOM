# v1436 auto cb reload root + FPS pace
Live v1435: entry/body/HUD healthy, sky pill «جزیرهٔ غرب • ۴ دقیقه»
visible indoors, but ~20s in the page cb-reloaded mid-play and
FPS avg18 worst7. Root: older served build entered fine, then
live-faults-v318 stale-badge check saw deployed>=want, busy()
only waited for auth/panel/battle/movement, so idle entered hero
got location.replace(cb) ~20s in. Fix: busy() includes
window.__entered1272 — once entered never reload mid-play,
update lands on next manual reload; module query bumped
?v=1436 so immutable cache cannot keep the old check.
FPS: v1435 pace 80ms/12.5Hz under FPS20 dragged avg26->18;
cap is now 50ms/20Hz (<35:40ms, else 33ms), input/sim every
rAF, movement/action force paint. Sky pill place() ran
getBoundingClientRect+cssText every 1s tick (layout/style
thrash); now only on minute/resize change.
Test tests/reload-fps-v1436.test.mjs executes busy() both
states and pill module (rectCalls=1 over repeated ticks) PASS;
old v1265 item test is version-pinned and fails on BUILD/meta only as expected. Combat/sky/auth/entry preserved
(v1435 disposable combat proof stands, no combat code changed).
No SQL, Eron/checker untouched, never signed out. Telegram
v1436, bot not live. FPS60/phone/live owed.
