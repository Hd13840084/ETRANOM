# v1393 — Live v1392 faults fixed at root (before interiors section)

Parent live gate v1392 (exact link, saved login, Ren market interior,
observation/short walk): Ash kit buildings/props visible, hero whole,
label centred, ground-click walk + leg stride OK. Six faults fixed:

1. **Keyboard ArrowLeft ×6, no displacement** (ground click worked).
   Two roots: (a) the keydown gate returned *before* arming the pulse
   whenever `panelOpen`/`authOpen` was stale — the v1392 self-heal ran
   only in `frame()` and only for `panelOpen` with display exactly
   `'none'`, so a hidden panel (`display:''`) or hidden auth gate with
   a live hero ate every tap at the listener; a hidden focused input
   also ate arrows. Heal both stale gates at the listener and in
   frame (`__inputGate1393`), only visible fields own typing.
   (b) Hero wedged in a prop collision circle: depenetration always
   exited south-first, resetting him into the circle every sim step
   and cancelling west input. Exit now minimises distance minus
   alignment with input (`__depen1393`); a step reaching open ground
   sooner is never refused while wedged. Tap and held key both
   displace (test simulates wedged start + 22 pulse steps).
2. **Detached ring**: hero ring drew full-bright before the faded
   (α.42) building sprite, so it floated on the roof; a second
   target ellipse sat at Arden's feet. Ring now depth-fades (α.30,
   same behind test as the building) and stays at the soles; NPC
   target ellipse removed (plate + hero ring are the markers); hero
   label stays readable on top.
3. **FPS** (interior 19→36–51, exit 9–40, city avg 65–68 dips 48–55,
   strict ≥60 not met): per-frame costs removed without deleting
   detail — building/lantern glow was `createRadialGradient`+arc
   every frame per entity, now one pre-rendered glow sprite with
   alpha flicker; props `slice().sort()` per frame gone (static
   depth-sorted entities, one drawImage each, no save/restore in
   blit); interior minimap static floor/rug/title cached per
   building (fillRects 6→1 per redraw in test); full-plate
   `imageSmoothingQuality:'high'` every frame → medium under FPS 55,
   high returns sustained (interior rule); frame-cost profile object
   reused. Honest: repo test cannot prove FPS ≥60; live gate decides.
4. **Hero on fence/planter edge**: prop collision was a circle
   (r+13) and props painted after the whole city pass, covering the
   hero's feet. Collision is now an exact ellipse per prop matching
   the visible body (all 16 tested: centre solid, beside/south-stop/
   north-behind open), and props are depth-sorted entities in the
   city pass — south props in front, north props behind.
5. **Navy strip/smudge first interior frame**: base fill was navy
   `#1b122b` and the extended backdrop only reaches pad=320 beyond
   the room, so viewBox margins showed the navy CSS gradient. Warm
   ground now covers the full viewBox from frame one in both the
   module backdrop path and the index fallback room.
6. **Black specks / coloured pixels**: every atlas crop touches its
   rect border (measured), so border fringe from neighbouring sheet
   art bled in. Sprite source inset 3px on all sides cuts the fringe
   without regenerating approved art. NPC-foot coloured pixels not
   separately identifiable in code; not invented — recheck live.

## States
- Repo: `tests/v1393-live-faults.test.mjs` PASS (real world module,
  extracted input/depenetration helpers, final-draw minimap; 11
  inline scripts parse).
- Supabase: no SQL run (old SQL never rerun).
- Live: NOT yet proven. Exact link
  https://etranom.pages.dev/?v=2026-12-26-etranom-v1393 — parent
  strict gate: keyboard tap + held key displace, ring attached/faded
  behind building/NPC, FPS ≥60 sustained incl. interior + exit,
  hero stops beside fence/planter/crate/barrel, no navy first frame,
  specks gone. Then interiors section (approved order).
  Eron/checker untouched.
