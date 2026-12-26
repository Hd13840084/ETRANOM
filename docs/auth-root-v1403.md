# Auth root v1403 — single early owner, exact errors, disposable proof

Live v1402 (2026-12-26 16:40–16:42 Tehran): saved login submitted repeatedly and
returned to the form with only the generic «با حساب بازی خودت وارد شو یا حساب
تازه بساز.» — no reason, credentials never said wrong.

## Root in code

The auth form had **no submit guard at all** until the huge main script
registered its handler, or the independent rescue attached after 4 s. An early
saved-login submit native-reloaded the page, lost the password, and landed back
on the generic boot note. When the rescue attached late, the main handler
attached too, so one submit could run two grants racing (rescue reload vs main
entry), and the boot note could overwrite the in-flight «در حال ورود…».

Backend was not down: proxy and direct Auth health 200 (~1.3–1.6 s from exec),
wrong-password probe 400 `invalid_credentials` on both routes.

## Fix

- One early owner script right after the form: `preventDefault` from first
  paint; delegates to main (`window.__authMain1403`) when it lands; otherwise
  one direct grant/signup, session persisted **and read back verified** before
  reload; storage-blocked, timeout (8 s), 429, 5xx and other HTTP failures each
  show their exact Persian reason with status/code. Generic note never
  overwrites a failure or an in-flight grant.
- Main registers the delegate and only attaches its own listeners if the early
  owner is absent — never two submit handlers.
- Boot reason exact: expired session / no session with email prefilled / no
  session on this device.
- `httpError1099` carries `error_code`; `authErrorFa` maps
  `invalid_credentials` exactly and appends HTTP status/code otherwise.
- Telegram Mini App default URL bumped to v1403; SW cache/register v1403.

## Disposable proof (same-origin proxy route, game endpoints)

Account `etranom.disposable1403.98292232@example.com`
(uid `caff0db8-0b5c-4c53-a5f8-534b3901cf89`), password not recorded.
Eron/checker never touched, signed out, or deleted. No SQL run.

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Signup | 200 | 1851 ms |
| Logout | 204 | 1314 ms |
| Wrong password | 400 `Invalid login credentials` | 1248 ms |
| Correct login | 200 | 1152 ms |
| Create hero (gunner) | 200 | 1936 ms |
| Rows profile/save | 1 / 1 | 1350 / 1249 ms |
| Fresh-start delete RPC | 200 | 1197 ms |
| Rows after delete | 0 / 0 | 1133 / 1237 ms |
| Recreate hero (wizard) | 200 | 1264 ms |
| Logout / login again | 204 / 200 | 1365 / 1263 ms |
| Final rows profile/save | 1 / 1 | 1032 / 1230 ms |

Test `tests/v1403-auth-single-owner.test.mjs` executes the real early-owner
script: early submit prevented, wrong password exact, correct login persists +
readback + one reload, main delegate with no second grant. PASS.

Still owed: parent strict live check of exact v1403 (saved login entry,
first-frame NPC/FPS/collision from v1401 claims) and real-phone UI proof.
API/harness proof is not phone proof.
