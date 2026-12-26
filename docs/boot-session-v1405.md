# Boot/session root v1405 — watchdog chain death + stale SW trap

Live exact v1404: stuck >30 s on «نشست ذخیره‌شده پیدا شد؛ در حال
ورود خودکار…», online, badge FPS — v1404, no entry. The v1404
12 s watchdog deadline claim was contradicted live.

## Roots in served code

- The v1404 watchdog was a chained `setTimeout` poll that returned
  **without rescheduling** when a grant was busy
  (`__authEarlyBusy1403`) or the auth gate was transiently hidden.
  One transient state killed the poll chain and the 12 s deadline
  with it. Drive into entry was also once-only.
- The early grant cleared its abort timer before `r.json()`, so a
  stalled response body held `busy` (and the watchdog) forever.
- Stale SW trap: v1404 `install` put a 20 s wait + full precache
  inside `e.waitUntil()`, so the new SW could not activate, delete
  old caches, or claim clients until precache finished; the old SW
  kept controlling the page and serving cache-first modules.
  Registration also sat at the end of the 672 KB document.
- 12 image preloads + Supabase modulepreload competed with the
  document/main-script download before entry.

## Fix

- Watchdog is now an interval poll plus an independent hard
  deadline timer; transient busy/hidden states never kill it.
  Entry is re-driven every 3 s (coalesced in `enterGame`) until
  entry, hero creation, or exact 12 s release with email prefilled
  and the gate re-shown. `window.__boot1405` exposes version,
  drive count, and release state for live verification.
- Watchdog drive uses bounded entry (`enterBounded1404`, 9 s),
  not unbounded `enterGame`.
- Early grant abort deadline lives until the body is consumed.
- SW registers early from the auth script (`updateViaCache:'none'`,
  `sw.js?v=1405`); install activates immediately, precache is
  background-only outside `waitUntil`; activate deletes old caches
  and claims clients. JS modules are network-first with cache only
  as offline fallback; versioned images stay cache-first. No
  index/auth/API caching.
- Competing preloads removed; only the hero gunner sheet preloads.
- Telegram Mini App URL v1405.

## Disposable proof (direct Auth/REST/RPC; same-origin proxy 403
from exec environment, game falls back the same way)

Eron/checker never touched, signed out, or deleted. No SQL run.
Password not recorded.

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Signup | 200 | 1670 ms |
| Logout | 204 | 1077 ms |
| Wrong password | 400 `invalid_credentials` | 1285 ms |
| Correct login | 200 | 1332 ms |
| Create hero (gunner) | 200 | 1460 ms |
| Rows profile/save | 1 / 1 | 1400 / 1078 ms |
| Fresh-start delete RPC | 200 | 1361 ms |
| Rows after delete | 0 / 0 | 1207 / 1126 ms |
| Recreate hero (wizard) | 200 | 657 ms |
| Logout / login again | 204 / 200 | 1230 / 1227 ms |
| Final rows profile/save | 1 / 1 | 1081 / 1051 ms |

Test `tests/v1405-boot-watchdog.test.mjs` executes the real early
script: main-never-lands release, transient-busy regression,
transient-hidden-gate regression, drive + re-drive until entry,
expired session exact. PASS. Inline scripts syntax-checked (12).

Still owed: parent strict live check of exact v1405 saved-login
entry (verify served `__boot1405`, badge, entry or exact release
by 12 s), real-phone UI proof, portrait/HUD, systems/Telegram
live proof. Sky south 18:30–18:45 Tehran disposable account with
scroll only; never sign Eron out.
