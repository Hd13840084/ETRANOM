# v1439 item1: level3 recovery sources + preservation hold (2026-12-26 Tehran)

Live v1438 still Eron level1 HP108/120 energy72/72, green orc-like then
transparent icy-blue body, no cb/reload/toast. Item1 not finished.
No FPS change. Eron/checker untouched, no sign-out, no SQL write, no restore.

Recovery sources found read-only:
1. `public.game_save_history` + `public.game_save_conflicts` EXIST live
   (anon REST 200 `[]`, RLS hides rows). Schema
   `database/etranom_save_rollback_protection_v1643.sql`: every
   game_saves update archives the PREVIOUS save_data, keeps newest 100
   snapshots/account; conflicts preserve client+server save_data.
   The level3 save (v1436, HP132/132, energy86/86) should be the
   archived snapshot immediately before the level1 overwrite, unless
   >100 later saves pruned it. Reading it needs Eron's session
   (RLS own-row) or dashboard SQL editor SELECT — parent/Eron route.
2. `player_profiles.player_level` is independent evidence; code
   `syncProfileLevel` blindly overwrote it with regressed S.lv.
3. Browser local copies: `etranom-ashcity-v118`,
   `etranom-ashcity-v118-backup1050`, `etranom-simple-v1`
   (parent browser/phone read-only extract lv/name/posUser/savedAt).
4. Supabase Free plan: no automatic backups, no PITR (paid add-on,
   cannot reach back before enabling). Project was Free/ap-south-1.
5. Historical record: level3, 306 coins (2026-12-25/26 reports);
   checker changes (Darya quest, accuracy21, free9, precise shot,
   zoom125%) still pending Eron revert-or-keep.

v1439 preservation hold: when profile player_level > hero lv,
`__saveRegressionHold1439` blocks cloud save (stops history pruning)
and profile-level sync (stops evidence overwrite) until hero level
reaches profile level. Test executes real syncProfileLevel.

Safe restore route (needs Eron decision, not done): SELECT history/
conflicts/profile for Eron, identify newest level3 snapshot with
timestamp/coins/checker state, show Eron, then with his explicit
approval restore that snapshot into game_saves (archiving current
level1 first) or apply via client; verify live level3/HP/energy.
