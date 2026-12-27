# v1533 loader watchdog / module fetch timeout

Fault found auditing v1530-v1532: entry (`finishEnter`) waits up to 90s for
the unified load, but the auto-login watchdog capped extensions at 36s and
then released the login form mid-load on a slow phone, inviting a second
manual login while entry was still progressing. Separately, module fetches
in the unified loader had no timeout at all: one hung fetch stalled the
whole load (and entry) for the full 90s; only core images had a timeout.

Fix: watchdog extends in 6s steps up to 100s only while loader progress
(`__loader1393.executed`) advanced within the last 20s, with honest Persian
progress text; `bootRelease` never releases while entry is waiting on a
progressing unified load. Module fetch/body reads are race-bounded at 12s
(AbortController plus Promise.race, so it holds even if the signal is
ignored) with one cache-bust retry; timeouts counted in
`__loader1393.fetchTimeouts1533`. No visual/design change, no new button,
no SQL. Phone proof still owed; no stage ticked.
