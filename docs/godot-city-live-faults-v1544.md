# Godot Ash City live faults v1544

Separate preview only: https://hd13840084.github.io/ETRANOM/godot-web/?v=1544
Main game untouched, old content not deleted, hero/NPC stage still left,
no new tick.

## Live v1543 faults fixed

- Rectangular ground seams and abrupt texture changes: the per-tile
  ground (random flip/tint per 64px tile) and the hard-edged cobble
  patch/path sprites are gone. Ground is now one seamless world-space
  pixel shader (`godot/shaders/ash_ground.gdshader`): grass, ash-earth
  patches, plaza, roads, a worn path to every building entrance and
  the south-east stream are computed from world position and feather
  into each other through dirt bands. Cobbles are irregular domed
  setts with mossy joints and cracks. Ground continues past the city
  wall so portrait framing shows no black void.
- Purple pixel fringe on tile/path edges: removed with the cobble
  patch sprites; the shader ground has no sprite edges at all.
- Footer tofu squares: the Persian font has no bullet or em dash;
  status text now uses only glyphs the font contains and sits on a
  dark high-contrast panel.
- Two code-like right-side buttons: attack and shield used emoji
  missing from the icon font; replaced with glyphs the font contains
  (crossed swords, rook), readable in the scene screenshot.
- Low-contrast version text: place and version now sit on a dark
  gold-bordered panel with bright text; in portrait the panel moves
  below the orbs so nothing overlaps.
- Unlabelled HUD numbers: orbs now read جان 108, انرژی 72,
  استقامت 100.

## Proof

- Local Godot 4.5.1 scene screenshots inspected: plaza/market/arena,
  north buildings, stable/stream/bridge, smith/gate, portrait
  720x1280. No seams, no tofu, readable icons/labels/version.
- Movement test: camera marker moved 357 units in 1s.
- Bench (software render, not phone proof): ready in about 0.79s,
  8 FPS under llvmpipe at 1280x720, 2612 nodes. Phone load time and
  FPS still owed; web export is about 47MB total.
- Web export rebuilt into `godot-web/`; live separate-link check and
  Eron phone proof still owed.
