# v1534 — live v1533 faults

- FPS badge line 2 clipped at left edge / scrambled order: long
  «توان پردازش» inside RTL right-aligned badge capped by --badgeW.
  Shortened to «توان», badge direction LTR + plaintext bidi, left
  aligned, max-width viewport-16. Exact fields kept.
- First frame dark/empty ground, complete scene within ~10s: saved
  interior plate (market) was absent from the unified core manifest,
  core images were onload-only (not decoded/retained), and the entry
  gate escaped after 2.5s onto the incomplete scene. Saved plate is
  now core, core images decode and are retained before entry with
  honest done/failed counts, gate waits up to 15s for the first
  complete plate+hero frame with progress text. No loading overlay
  during movement/regions.
- Darya appeared standing on the left stall counter: market guest
  [.36,.86] sat on the gate-crate/stall edge; moved to open south
  floor [.43,.90]. Audit of all city+settlement keeper/guest bases
  against full furniture rects found bakery guest on a stool
  ([.68,.78] -> [.82,.84]); settlement NPC routes now avoid the
  whole drawn furniture, not only its footprint.
No new SQL, no tick. Live exact-link + Eron phone proof owed.
