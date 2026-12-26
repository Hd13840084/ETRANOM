# Entry cold first-load v1409 — watchdog gave up at 12s

Live exact v1408: initial auto-entry released at 12s
(main-executing), then one manual saved login succeeded (Eron
level 3, Ren market, FPS 67 avg67 worst48) and reload entered
directly same place (FPS 53/47). Entry works warm; cold first
load was abandoned by the hard 12s watchdog deadline while main /
entry was still progressing.

## Fix
- Watchdog deadline extends in 6s steps to a 36s cap while a
  live/refreshing session or pending main/entry can still land
  (`bootDeadline1409`, `extensions1409` markers). Exact release
  only on runtime/main error or the 36s cap, with the real elapsed
  seconds in the Persian message.
- Entry drive throttle 3s -> 1.5s; main `onload` drives the
  watchdog immediately (`__bootWatch1409`).
- Independent deadline timer follows extensions; never chained
  to poll survival. Manual grant never overwritten (v1407 kept).
- BUILD/main `assets/main-v1409.js?v=1409`, `__boot1409` markers
  (aliases 1408/1407/1406/1405), SW register + Telegram URL v1409;
  bot still not live. Human-like 30-race sheet approved by Eron
  18:12 Tehran is applied in the next stage, not this one.

## Proof
- `tests/v1409-entry-cold.test.mjs` PASS: extension logic present,
  no hard 12s release, main executed in stub DOM auth-ready/
  initOnline/mainExecEnd 80ms, TDZ regression kept.
- Disposable direct Auth/REST/RPC: signup 200/1552ms, logout
  204/999, wrong 400 invalid_credentials/1371, login 200/445,
  create gunner 200/673, rows 1/1, fresh-delete 200/610,
  rows 0/0, recreate wizard 200/379, logout/login 204/403 +
  200/475, final rows 1/1. No SQL; Eron/checker untouched.

Still owed: parent strict live exact v1409 cold first load
auto-entry without manual login + reload. Sky south 18:30-18:45
disposable scroll only, never sign Eron out.
