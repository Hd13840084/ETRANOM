# v1397 — Approved interiors section, separate living entities

Approved 2026-12-26 13:54 Tehran (all five world designs).
Interiors section applied as separate entities, never the whole
design sheet over the room and never its English captions:

- All 11 Ash City interiors (market, inn, smith, guild, pvp,
  stable, alch, clinic, ench, temple, guard) gain four themed
  separate props from the approved building-kit atlas: lantern
  (live warm glow flicker, pre-rendered glow sprite), crates,
  barrel, planter, bench, fence, sign.
- Props are depth-sorted with hero/keeper/guest, contact shadow
  under each, exact ellipse collision = visible body + feet.
- Positions on open floor edges, clear of keeper/guest/exit.
- NPC collision reduced from invisible 92/84/64 radii to body+feet
  52/46 (guest radius overlapped the hero spawn).

Honest scope: distinct interior plates and measured keeper/guest/
solids geometry are preserved; this stage adds the approved
separate-entity/living-light layer. It does not claim the rooms
were repainted from the design sheet.

Preserved: item full character design in every combination;
exact skill animation per skill. No SQL; Eron/checker untouched.

## States
- Repo: `tests/v1397-interiors.test.mjs` PASS (11 buildings).
- Supabase: unchanged, no SQL.
- Live: NOT yet proven. Exact link
  https://etranom.pages.dev/?v=2026-12-26-etranom-v1397 — parent
  gate includes v1396 faults (Ren/Darya bodies+labels, W, gate/
  crate/planter collision, ring, FPS ≥60) plus interior props
  visible/depth/collision and NPC approach. Then settlements/
  houses, Region 1. Sky east 17:00 Tehran disposable scroll only.
