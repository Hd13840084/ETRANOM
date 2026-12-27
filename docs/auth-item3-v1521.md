# v1521 item3 auth deep fault
- Invalid email format rejected client-side in both early owner and main auth (never reaches server, exact Persian message).
- Duplicate signup: Supabase anti-enumeration returns no session; follow-up sign-in failing with invalid credentials now says the email already has an account and the password differs, instead of falsely claiming the account was created.
- Full disposable cycle re-proven (signup/create/reload/sign-out/wrong/right/fresh double-confirm rows 0/0/recreate rows 1/1). No new SQL. Phone proof owed, item3 not ticked.
