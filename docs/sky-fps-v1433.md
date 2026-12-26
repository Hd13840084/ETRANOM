# v1433 sky west ascent + FPS regression root
- Live v1432 FPS avg24 worst12 vs v1431 avg33 worst18.
- Roots: v1432 ambience stroked/filled a fresh path per entity every frame and HUD containment was always on (extra composite layers). Fix: one pre-rendered sprite blit per entity, count halved below FPS45 / third below 25, containment only when FPS<20. Portrait model/HUD unchanged.
- Sky west window 2026-12-26 20:00-20:15 Tehran, disposable isolated harness account only, Eron never signed out/touched: first proof consumed the scroll in city and never travelled — ascentDraw1233 only ran inside drawSky/drawOutside. Fix: ascent advances on its own timer from any scene (ascentStep1233), draw visual only; visits NaN guard.
- Re-proof in window: grant 1 scroll, use in city, scene sky in 1252ms, scrolls 1->0, returnSide west(3), faults 0; skyReturn to outside west circle (620,4204) in 1318ms; reload outside, scrolls 0, returnSide 3. Signup 4985ms create 1205ms reload 335ms (harness timings).
- No SQL. Telegram URL v1433, bot not live. Live FPS/entry proof owed parent; FPS60/phone not proven.
