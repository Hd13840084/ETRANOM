# Entry TDZ root v1408 — main threw before auth-ready

Live exact v1407: badge v1407, saved login + reload released at 12 s
with exact reason «بخش اصلی هنوز در حال اجراست» (main-executing),
no entry. Entry was still not fixed.

## Root (proven by executing main, not inferred)

Release reason `main-executing` requires `mainLoadedAt` set and
`authReadyAt` missing. For a classic script, `onload` fires after
execution finishes or aborts — so main was not slow, it had aborted
before auth-ready.

Executing `assets/main-v1407.js` top-level in a stub DOM threw in
97 ms:

```
ReferenceError: Cannot access 'settlementNpcAnim' before initialization
    at main line 1131
```

Line 1131 `window.__npcSheets1401={ash:npcGrounded,settlements:settlementNpcAnim}`
referenced `settlementNpcAnim` 20 lines before its `const`
declaration at line 1151 (TDZ). Introduced in v1401 — exactly when
live saved-login entry started failing (v1402 onward). Every load
since threw before `__authReady1098`, `__enterSaved1404` and
`initOnline`, so the watchdog could only release at 12 s. Compile-only
tests never caught it; main was never executed in a test.

Top-level synchronous work is otherwise light: with the TDZ fixed,
main executes fully in 43–163 ms (stub DOM / jsdom), auth-ready and
initOnline reached, no audits/data generation block entry.

## Fix (entry only, no breadth)

- `const settlementNpcAnim` moved above `__npcSheets1401`; duplicate
  declaration removed. Single declaration, order asserted in test.
- Early runtime-error capture: any pre-auth error from
  `main-v1408.js` is stored in `__boot1408.mainRuntimeError`
  (message/line/at) and the form releases at once with exact reason
  `main-runtime-error` / «بخش اصلی بازی خطا داد…», never a silent 12 s.
- Noncritical plate warming (`startWarm`) deferred until after
  entry/create (20 s idle fallback, `__boot1408.warmStartAt`).
  Modules already wait for entry (v1407).
- Main renamed `assets/main-v1408.js?v=1408`, BUILD v1408,
  `__boot1408` markers (aliases 1407/1406/1405 kept), SW register
  v1408, Telegram Mini App URL v1408; bot still not live.

## Proof

- `tests/v1408-entry-tdz.test.mjs` PASS: TDZ order + single
  declaration, runtime-error capture present, warming deferred,
  main + inline compile, and main EXECUTED in stub DOM reaching
  auth-ready/initOnline/mainExecEnd in 43 ms (<2 s), watchdog drive
  and auth owner exposed.
- Disposable direct Auth/REST/RPC (2026-12-26 Tehran), Eron/checker
  never touched/signed out/deleted, no SQL:

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Signup | 200 | 1759 ms |
| Logout | 204 | 915 ms |
| Wrong password | 400 `invalid_credentials` | 1262 ms |
| Correct login | 200 | 1036 ms |
| Create hero (gunner) | 200 | 821 ms |
| Rows profile/save | 1 / 1 | 434 / 420 ms |
| Fresh-start delete RPC | 200 | 1122 ms |
| Rows after delete | 0 / 0 | 839 / 1290 ms |
| Recreate hero (wizard) | 200 | 382 ms |
| Logout / login again | 204 / 200 | 855 / 466 ms |
| Final rows profile/save | 1 / 1 | 351 / 420 ms |

Still owed before any breadth: parent strict live check of exact
v1408 — badge, `__boot1408` timings, saved-login entry or exact
failure, reload entry. Sky south 18:30–18:45 Tehran disposable
account with scroll only; never sign Eron out.
