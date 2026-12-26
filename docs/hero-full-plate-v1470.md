# v1470 item1 hero full plate + proportionate rifle

Live v1469: height slightly taller/bulkier than Ren, face readable,
legs thick, no fragmentation; faults: bare green chest/arms with
straps/fur skirt read, huge thick gun wider than body, no leg/boot
plate, green toes, hero label wider than NPC.

Pixel inspection: v1469 sprite (236x274) had plate torso but olive
upper arms/thighs/toes, shield-arm stub, and a ~225px rifle across a
~160px body. New assets/hero-gunner-brute-v1470.webp composed from
the same approved pieces: olive upper-arm/thigh/toe pixels remapped
to banded steel plate preserving painted shading (full plate arms,
cuisses, closed sabatons, dark sole), chest straps darkened to
plate, shield-arm stub erased, old gun erased with belt/skirt
reconstructed behind, exact horizontal rifle piece at length 150
(barrel inside body width), exact painted grip hand on receiver and
mirrored support hand under fore-end with armoured forearm piece.
Face, height (H112 in / 108 out), no shield/bow preserved.

Load root hardened: asset preloaded in index, included in entry
sprite wait, one shared image object for both draw paths, onerror
retry with cache-bust (deploy-race SPA HTML can no longer leave the
bare-chest fallback for the session).

Hero label compact: font 14 landscape / 12 portrait (NPC 17/13),
plate padding fs*.55.

Pixel simulation beside Ren: portrait hero 88px vs Ren 86,
landscape 140 vs 137, armoured torso/arms/legs, proportionate
horizontal gun, readable face. Test hero-full-plate-v1470 PASS.
No FPS/SQL, Eron untouched/not signed out. Live + phone proof owed;
item1 unticked.
