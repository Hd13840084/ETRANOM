# v1537 — equipped items visibly worn (stage 6)
Final hero draw never called the equipped atlas-piece path; swapping
items changed only mean hue/scale/glow rings and gunDesign1444 was
dead code. Now real equipped pieces compose behind/front at exact
anchors (mature-safe set: armor/belt/weapon/amulet/badge/rings),
and gunner weapon identity (length/glow from exact id) draws along
the held rifle, never a second gun/shield/bow. Honest: composed
atlas pieces on approved body, not separately painted body per
combination. No new SQL, no tick, phone owed.
