# Disposable auth proof v1372 — API end-to-end passed, UI proof owed

Parent reported standard Supabase restart completed about 11:22 Tehran and all services Healthy at 11:23. This subagent did not restart, delete, reset, change settings, rerun SQL, sign out Eron, or touch Eron/Eron2/checker state.

Disposable account: `etranom.disposable1372.11126349@example.com`
User id: `f29a66f2-9707-4b39-8ffd-5e90f96501f8`

Direct Supabase Auth/REST proof (same endpoints/RPCs as the game; password not recorded):

| Step | Result | Elapsed |
| --- | ---: | ---: |
| Auth health | 200 | 1161 ms |
| Signup | 200 | 1374 ms |
| Logout | 204 | 1163 ms |
| Wrong password | 400 `Invalid login credentials` | 1384 ms |
| Correct login | 200 | 1258 ms |
| Create hero `Test1372111263`, gunner | 200 | 820 ms |
| Save elf race + customization | 200 | 602 ms |
| Reload-equivalent profile/save/customization read | profile=1, save=1, race/customization intact | reads 1167/1041 ms |
| Fresh start/delete hero RPC | 200 | 1305 ms |
| Server rows after delete | profile=0, save=0 | reads 1087/1115 ms |
| Recreate hero `Again137211126`, wizard | 200 | 978 ms |
| Logout after recreate | 204 | 982 ms |
| Login after recreate | 200 | 629 ms |
| Final reload-equivalent rows | profile=1, save=1 | reads 1015/989 ms |

Notes:
- A first disposable attempt proved create/save/delete too, but its profile read was unfiltered and returned public profiles; the corrected proof filters by disposable `user_id`.
- Same-origin proxy health from this exec environment returned 403 in 480 ms before any signup; direct Supabase health and all auth/RPC steps passed. Browser UI must still verify the same-origin route, double-confirmation clicks, race → class → customization screens, reload persistence, and exact Persian errors. API proof is not UI proof.
