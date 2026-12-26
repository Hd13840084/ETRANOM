# v1438 item1: v1437 level1/blue-body save diagnosis + guard (2026-12-26 Tehran)

Live evidence: v1436 Eron level3 HP132/132 energy86/86 complete body;
v1437 level1 HP79/120 energy64/72 transparent icy-blue body, toast
«ذخیره ابری تازه‌تر بود و همان برگشت», temporary cb param. FPS work
stopped by Eron order 20:18; no FPS logic changed in this stage.

Read-only code diagnosis (Eron/checker untouched, no sign-out, no SQL):
1. `profileName` defaulted to hardcoded `'Eron'`: any unloaded/other
   hero was labelled Eron, and saveCloud wrote that name into the
   account row. Identity now starts empty until profile/save proves it.
2. Account switch in enterGame cleared only stamp/plot/house/mats:
   previous account hero level/class/race/customization stayed in
   memory, entered instantly and could be saved into the new account.
   Mismatch now resets the in-memory hero only (localStorage copy
   untouched); account read proves the real hero, save stays blocked
   while account-pending.
3. applyCloudCityState applied a newer-stamped cloud save whole with
   no level sanity, and the second save-conflict branch applied the
   server state unconditionally with the cloud-newer toast. Level
   never drops in play: a lower-level cloud now applies only for a
   proven fresh-start/recreate (different heroCreatedAt); otherwise
   the higher local hero is preserved and pushed back with the fresh
   revision. A save stamped for another posUser never applies, and
   the character block no longer overwrites name/class after a
   blocked apply. saveCloud refuses unidentified/other-account heroes
   and stamps posUser into the snapshot.
4. cb root: live-faults-v318 stale-badge check could still
   location.replace with cb before entry busy flags existed. The
   reload path is deleted entirely; update lands on manual reload.

Whether Eron's server row itself regressed cannot be proven read-only
from here without touching his account; the guard makes the observed
drop impossible to apply or re-save, and preserves/pushes back the
higher hero on next entry if the local copy still holds it. Parent
live check must confirm level/body on the exact v1438 link; if it
still shows level1, server row/history recovery is the next step
(no overwrite/delete without Eron decision).

Test: tests/save-regression-v1438.test.mjs executes the real
applyCloudCityState: level3 vs newer level1 blocked, proven recreate
allowed, other-account save blocked, no cb reload path.
