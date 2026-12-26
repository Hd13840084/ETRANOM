# v1445 — item 8 whole-world upgrade: settlement buildings

No FPS work. Eron untouched, never signed out. No SQL.

## Root
Ash City buildings draw as separate volumetric kit sprites (v1392),
but the 16 settlement buildings were plate-only: `drawBuildingFront`
fell back to repainting a slice of the settlement plate, so they had
no separate body, no own contact shadow and no hero-behind fade.

## Fix
`assets/world-settlement-buildings-v1445.js`: each settlement
building (grainfield 6, rootwood 5, ironhollow 5) draws as its own
volumetric sprite from the approved building-kit atlas
(roof + front/side walls + entrance), role-mapped per building,
anchored on measured footprint `fp`, contact shadow, depth entity
at `b.y+72`, hero-behind fade .42, warm window glow near hero.
City path untouched (previous front owns city). Unknown building
falls back, never blank. Collision unchanged: `solidAt` footprint
rect `fp..b.y-6` matches visible body, entrance lane south open.

## Proof
`tests/world-settlement-buildings-v1445.test.mjs` PASS: real module
executed, 16/16 real settlement building ids mapped, 10 sprite
roles, settlement draw does not fall back to plate slice,
hero-behind alpha .42, city path preserved, unknown fallback.

## Honest limits
Ground/plate preserved, not repainted; sprites are kit role
variants, not a separately painted body per building; jsdom/harness
cannot decode webp, so pixel appearance and disposable traversal of
interiors/settlements/outside/regions live are owed to parent.
Sky north 21:30-21:45 Tehran: disposable scroll only if isolation
proven, never sign Eron out.

Link: https://etranom.pages.dev/?v=2026-12-26-etranom-v1445
