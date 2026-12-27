# v1507 item10 sky full traversal proof (2026-12-27 Tehran)
No code fault found this stage: the v1505 combat-scene fix already holds
for the whole archipelago. Stage = full disposable traversal proof +
durable regression test (tests/sky-item10-v1507.test.mjs) + version bump.
Disposable (fresh account, lv100 gunner set in harness, heal per area,
kill finished at foe hp=1 — traversal/gating/persistence proof, not a
balance claim): Sky City r1a1 safe (interact -> 0 foes). Then in order
r1a2..r6a4 (23 danger areas): skyGo gate enforced (next region only
after previous boss), one real mob kill per area, area-4 boss kill each
region (نگهبان سپیدهٔ ابدی lv74, اژدهای طوفان کهن lv80, ملکهٔ بلور پنهان
lv86, ققنوس خاکستر آسمانی lv92, گرگ ماه ابدی lv98, پادشاه پنهان آسمان
lv100). Every kill paid coins (100 -> 25956 total), bosses recorded
[1,2,3,4,5,6], visited [1..6], skyLoot 6 distinct (آبنوس‌پرور،
چنار‌افروز، طاووس‌دار، انتقام‌بال‌دار، استخوان‌دار، آبادی‌پرور),
skyKills 23. Save + reload same session: still in sky r6a4 lv100,
coins/bosses/visited/skyLoot intact. Badge v1506 no mark during run
(code identical except version strings). One jsdom-internal RangeError
in mutation-observers during hero creation, pre-existing harness noise,
not game code. No new SQL, no extra button, Eron untouched.
Honest gaps item10: ascent during a live appearance window on this
build and Eron phone proof still owed; mini-bosses (area2/3) not
separately killed this run; NOT ticked (ticks only on Eron approval).
Pre-existing: tests/fps-deep-v1478 fails identically on clean v1506 (danger v1478 assert), untouched this stage.
