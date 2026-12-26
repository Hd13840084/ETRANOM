# v1493 deploy self-heal (2026-12-27 Tehran)
Live exact v1492 02:12-02:14 served v1490 badge+mark 90s (propagation lag, honest badge correct, no hang).
Verified 02:14: live index byte-size equals repo, 5x v=1492, index Cache-Control no-cache/no-store + CDN no-store, main.js immutable versioned.
Fix: if exact-link want > served meta build, poll index no-store every 15s (max 20), one sessionStorage-guarded reload when deploy catches up; equal/newer no fetch/reload. SW cache name bump v1493 purges stale assets.
Harness disposable: signup/create city/move/3 modes/reload same hero, badge v1493 no mark FPS62 ms2.7-3.7. Error noted: Maximum call stack size exceeded (jsdom). Phone proof owed, NOT ticked.
