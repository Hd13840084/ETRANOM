# Boot/session root v1404 — bounded auto-login, exact reason, never stuck

Live exact v1403: form empty, «نشست ذخیره‌شده پیدا شد؛ در حال ورود
خودکار…», online, badge FPS — v1403. After submit: «در حال ورود…» then
«در حال بررسی ورود خودکار…» and back to the same stuck saved-session
note. No reason given; credentials never said wrong.

## Root in code

- The saved-session note came from the early owner's one-shot 4 s timer,
  which fires only while the huge main script has not landed
  (`__authReady1098` unset). After printing the note, **nothing owned
  the wait**: no deadline, no exact error, no drive into entry. If the
  main script download/execution stalled (668 KB document; SW precache
  of 246 modules in batches of 24 competing on reload), auto-login sat
  on that note forever.
- Refresh path could also hang silently: refresh-lease claim looped
  70×500 ms = 35 s, and refresh retries waited 8 s/25 s/60 s before
  any form release.
- `initOnline` awaited `enterGame` with no bound or exact reason.

## Fix

- Early boot watchdog (1 s poll, hard 12 s deadline): drives the saved
  live session into entry the moment main exposes `__enterSaved1404`;
  expired session gets its exact reason; on deadline the form is
  released with the exact reason and email prefilled. Never an endless
  auto-login note.
- `enterBounded1404`: entry raced at 9 s; on timeout exact Persian
  reason + automatic entry retry scheduled, hero untouched.
- Refresh lease claim bounded to 3 s; refresh tries capped at
  [0, 4 s] then form release/rearm, no 25 s/60 s silent waits.
- SW precache deferred 20 s and batched by 4 so it never competes
  with document/main-script download or entry. Cache/register v1404;
  Telegram Mini App URL v1404.

## Disposable proof (same-origin proxy, game endpoints)

Eron/checker never touched, signed out, or deleted. No SQL run.
Password not recorded.

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Signup | 200 | 1947 ms |
| Logout | 204 | 803 ms |
| Wrong password | 400 `invalid_credentials` | 1492 ms |
| Correct login | 200 | 948 ms |
| Create hero (gunner) | 200 | 876 ms |
| Rows profile/save | 1 / 1 | 395 / 836 ms |
| Fresh-start delete RPC | 200 | 1078 ms |
| Rows after delete | 0 / 0 | 339 / 1276 ms |
| Recreate hero (wizard) | 200 | 373 ms |
| Logout / login again | 204 / 200 | 440 / 566 ms |
| Final rows profile/save | 1 / 1 | 358 / 797 ms |

Test `tests/v1404-boot-watchdog.test.mjs` executes the real early
script: main-never-lands deadline releases form with exact reason and
prefilled email; main-lands-late drives saved session exactly once;
expired session exact. PASS. Inline scripts syntax-checked (13, 0 bad).

Still owed: parent strict live check of exact v1404 saved-login entry
(and v1401 first-frame/FPS/collision claims), real-phone UI proof,
portrait/HUD proof, systems/Telegram live proof. Sky south
18:30–18:45 Tehran disposable account with scroll only; never sign
Eron out. API/harness proof is not phone proof.
