# v1539 — expired session / wrong password (stage 3/9)
Typed-password login entered from cached session before any password
check; with expired token + dead refresh the game played silently
with cloud save permanently pending. Now cached fast-entry on the
typed-password path requires a live token; expired falls through to
the password grant (wrong password rejected, right password enters
and saves). Auto-entry with expired token warns visibly if refresh
fails. No new SQL, no tick, phone owed.
