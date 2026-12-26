# Entry first v1407 — modules after entry, exact release reason

Live exact v1406 (both browsers): badge v1406, saved login returned
to form with «ورود خودکار در ۱۲ ثانیه کامل نشد…», no reason given,
credentials not said wrong, reload same. Entry still not fixed.

## Root (served path, measured in repo bytes)

External main alone did not make entry first:

- Document 197,704 B no-store; auth/watchdog script at ~146 KB,
  main tag at ~156 KB; main 479,117 B classic script blocks parser,
  auth-ready marker ~393 KB into main execution, initOnline ~443 KB.
- Immediately after main + animation-frames, the loader fetched and
  executed 248 modules (~4.56 MB, pool 8) — competing with
  enterGame, hero-sprite decode (capped 2,500 ms), account load and
  frame start inside the 12 s watchdog.
- SW precache started 20 s after install, inside the entry window
  on a slow entry.
- Watchdog only drove LIVE sessions; an expired saved token waited
  for main + initOnline refresh against the same deadline.
- Release message gave no reason; a manual grant in flight could be
  overwritten by the auto-login deadline message.

## Fix (entry only, no breadth)

- Animation-frames + 248-module loader wait until entered or hero
  creation shown (20 s idle-login fallback preload). Entry lands
  first, modules follow; `__boot1407.loaderGateAt` proves it.
- Hero-sprite decode cap in finishEnter 2,500 ms -> 900 ms.
- Expired saved session refreshes direct at boot under main's own
  refresh lease, rotation persisted, then watchdog drives entry.
- Release reason exact from markers (`__boot1407.releaseReason`:
  main-download / main-executing / session-not-live /
  session-refresh-failed / enter-pending / main-error) and shown
  in Persian in the form message.
- Manual grant in flight is never overwritten by the watchdog.
- Watchdog poll 500 ms -> 250 ms. SW precache 20 s -> 45 s; cache
  name kept v1406 so the new worker never deletes cached code.
- Main renamed assets/main-v1407.js?v=1407, BUILD v1407,
  `__boot1407` markers (aliases __boot1406/__boot1405 kept).
  Telegram Mini App URL v1407; bot still not live.

## Disposable proof (direct Auth/REST/RPC, 2026-12-26 Tehran)

Eron/checker never touched, signed out, or deleted. No SQL run.

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Signup | 200 | 1580 ms |
| Logout | 204 | 369 ms |
| Wrong password | 400 `invalid_credentials` | 1309 ms |
| Correct login | 200 | 429 ms |
| Create hero (gunner) | 200 | 730 ms |
| Rows profile/save | 1 / 1 | 398 / 408 ms |
| Fresh-start delete RPC | 200 | 621 ms |
| Rows after delete | 0 / 0 | 348 / 816 ms |
| Recreate hero (wizard) | 200 | 377 ms |
| Logout / login again | 204 / 200 | 348 / 925 ms |
| Final rows profile/save | 1 / 1 | 367 / 417 ms |

Test `tests/v1407-entry-first.test.mjs` PASS.

Still owed before any breadth: parent strict live check of exact
v1407 — badge, `__boot1407` timings + releaseReason if released,
saved-login entry or exact failure, reload entry. Sky south
18:30–18:45 Tehran disposable account with scroll only; never
sign Eron out.
