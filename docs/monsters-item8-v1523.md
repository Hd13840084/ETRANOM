# v1523 item8 boss-room exit penalty
- Fault: exitBossRoom nulled bossRoom before checking defeated1251, so leaving a defeated final-boss room still took the 10% emergency coin fee.
- Fix: capture defeated before nulling; fee only when boss alive.
- Disposable boss/mini-boss/chest/gate harness re-run. No new SQL. Phone proof owed, item8 not ticked.
