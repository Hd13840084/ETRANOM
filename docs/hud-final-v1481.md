# v1481 item2 final HUD layer + honest badge (2026-12-27 Tehran)

Live desktop v1480 (1920x959) failed: ceiling 36→48→46→67→71, capacity
18→218, minimap/orbs tiny, quick half-clipped, skill bottom row + attack
clipped, cloud-restore tall centre panel. Layout model had passed twice.

## Roots found by cascade enumeration
- HUD CSS was injected by portrait-body-hud-v1440, module 255/256 in the
  loader. Modules load after entry in slices; at browser FPS 8-13 the
  authoritative layer arrived minutes after entry (or not within the
  check), so live showed the old index/danger cascade the model never
  measured. Danger module style (module 140) also injects HUD rules.
- Badge claimed the wanted version: index badge script showed
  `want + ⟳` when an older build was served (deploy lag), and the frame
  updater used the want version too. The v1480 live check therefore ran
  an older build while badging v1480 (entry sample carried ⟳); ceiling
  values 36/46/48/67/71 are impossible in v1480 snap code.
- Ceiling snap needed only 8 clustered intervals; capacity used raw-ish
  EMA over 500ms samples.

## Fix
- One authoritative HUD layer: the exact CSS now lives in index.html
  `<style id="hudFinal1481">`, last style in head, applied from first
  paint. Portrait module style injection deleted (JS behaviour kept).
  Desktop scale up: hudU cap 54→64, minimap cap 124→148 (1920px:
  minimap 147, orbs 59, skills 232 with 14px margins); phone unit
  unchanged. Toast: single #toast element, compact top pill below orbs,
  max-height 46px, auto-dismiss 2.6s, from first paint; online/cloud/
  save/error all go through toast().
- Honest badge: served BUILD version always; older-than-want shows
  served version + ⟳, never the want version.
- Ceiling: >=60 samples, >=40% of rAF intervals within 10% of a
  plausible 30/60/90/120/144/165Hz period and no faster cadence,
  else سقف —. Never 36/46/48/67/71.
- Capacity/ms: median of last 8 samples (>=2s window at 500ms cadence)
  then bounded EMA; basis is measured frame-work totalMs, توان is
  headroom only, visible FPS capped by display refresh.
- No headless Chromium in VM; test parses the actual final stylesheet
  (order + constants) and computes rects at 1920x959, 1920x1080,
  915x412, 915x342, 412x915. jsdom/model is not live or phone proof.

## Proof (repo only)
tests/hud-final-v1481 + hud-badge + hud-responsive + hud-exact +
fps-deep PASS; syntax main/portrait OK. No SQL, Eron untouched/not
signed out. Item2 unticked until parent live exact v1481 (badge must
read v1481 without ⟳) + Eron fullscreen phone screenshot.
