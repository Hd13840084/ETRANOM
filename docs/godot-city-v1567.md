# v1567 live v1566 faults
- First frame empty green: inline unified-loading cover from first paint (index+game), entry script keeps it until login form or entered scene; Godot city overlay until ready. Never empty frame.
- FPS decay 74->36-40 worst10 root: previous game kept painting full canvas+HUD underneath Godot iframe, plus Godot minimap queue_redraw every frame and 1016 sway nodes updated every frame. Fix: main frame returns while Godot city shown, main HUD hidden, minimap redraw 4Hz, sway staggered half-frame + view-culled, Godot own exact FPS label. Detail unchanged.
- Minimap: bigger panel, 11 numbered distinct markers radius13, legible two-column numbered name legend, river/roads/gates/hero.
- City entry view starts on natural road with fountain plaza, market/temple and river water visible exactly as design.
- Audit buildings11 doors11 npcs11 sway1016 gates4; shot inspected; test godot-city-v1567 PASS. No SQL, not ticked. Live exact-link + Eron phone owed.
