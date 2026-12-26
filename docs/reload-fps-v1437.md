# v1437 initial cb reload + FPS
Live v1436: entry/body/HUD healthy, sky pill west 2->1min visible indoors,
but initial cb reload ~10s and FPS avg11-13 worst4-9.
Root: badge script at first paint cb-reloaded immediately when deploy lag
served an older build, before __entered1272 existed. Fix: badge never
reloads; older build badges wanted version with updating mark honestly,
update lands on next manual reload. live-faults busy() still never reloads
after entry.
FPS: loader slice 16ms->6ms below FPS20; paint pace 50/40/33 -> 40/33/25ms.
Entry/auth/sky/combat preserved. No SQL, Eron/checker untouched, no sign-out.
Test tests/reload-fps-v1437.test.mjs executes badge with older served build
(replaced=0, badge v1437 updating) and sky pill module.
Live owed: exact v1437 no cb reload 60s, FPS sustained, pill, entry/body/HUD.
Sky north 21:30-21:45 Tehran disposable scroll only.
