# Entry root v1406 — external cacheable main, cache-first modules

Eron order 2026-12-26 17:57 Tehran (exact security confirmation)
and 17:59: entry fix first, entry only until exact live entry is
proven; no breadth/systems before that.

Live exact v1405: badge `FPS — • v1405`, watchdog released at
exactly 12 s, message «بخش اصلی بازی در ۱۲ ثانیه آماده نشد», email
prefilled, online, no entry. Bounded release worked; main
readiness did not.

## Root

Entry waited on a 478 KB inline main script inside the 674,432 B
no-store document (auth-ready marker ~393 KB into main), then 248
modules (~4.56 MB) were network-first in the service worker on
every reload, precache deferred 20 s, hero sheet preloaded high
priority competing with document/main/auth.

## Fix (entry only)

- Main extracted byte-for-byte (plus timing markers + BUILD bump)
  to `assets/main-v1406.js?v=1406` (479,117 B): immutable
  `_headers` + SW cache-first; preloaded in head so it downloads
  parallel with the slim document; classic script at the exact
  same position, so global-lexical/module order is unchanged.
- Document 674,432 B -> 197,704 B. Critical auth owner stays
  inline before the main script tag: a grant/signup is accepted
  and exact errors shown without waiting for main or modules;
  saved session is driven the moment main exposes entry, with the
  immortal 12 s exact release preserved.
- Versioned JS (main + 248 modules) SW cache-first; unversioned
  JS network-first; loader fetches modules `cache:'force-cache'`.
  Precache (background-only, never blocks activation/entry) now
  includes main. No index/auth/API caching.
- Hero sheet preload deferred until after entry; font preload
  low priority; SDK/font preconnects removed, Supabase direct
  fallback preconnected.
- Timing markers `window.__boot1406`: authScriptAt,
  mainLoadedAt/mainErrorAt, mainExecStartAt/EndAt, authReadyAt,
  initOnlineAt, lastDriveAt, enteredAt, releasedAt,
  swRegisteredAt/swController, loaderStartAt/DoneAt/modules/errors.
  Main load failure releases with its exact reason.
- Telegram Mini App URL v1406. Bot still not live (BotFather +
  secure token/secret + webhook remain); not touched here.

## Disposable proof (direct Auth/REST/RPC, 2026-12-26 Tehran)

Eron/checker never touched, signed out, or deleted. No SQL run.
Password not recorded.

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Signup | 200 | 1852 ms |
| Logout | 204 | 781 ms |
| Wrong password | 400 `invalid_credentials` | 1306 ms |
| Correct login | 200 | 848 ms |
| Create hero (gunner) | 200 | 845 ms |
| Rows profile/save | 1 / 1 | 386 / 365 ms |
| Fresh-start delete RPC | 200 | 1567 ms |
| Rows after delete | 0 / 0 | 722 / 1131 ms |
| Recreate hero (wizard) | 200 | 795 ms |
| Logout / login again | 204 / 200 | 713 / 452 ms |
| Final rows profile/save | 1 / 1 | 330 / 784 ms |

Test `tests/v1406-entry-main.test.mjs` PASS: slim index, external
main, auth before main, no hero preload, markers, 248 modules,
SW cache-first, main + inline syntax, watchdog release/drive/
entered/main-error harness.

Still owed before any breadth: parent strict live check of exact
v1406 — badge, `__boot1406` timings, saved-login entry or exact
failure; reload entry from cache. Sky south 18:30–18:45 Tehran
disposable account with scroll only; never sign Eron out.
