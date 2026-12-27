# v1558 previous game restored, redesigned Ash City inside it

Eron: remove Godot; account login/signup exactly as before; the
changed Ash City must show inside his own previous game. Every
future change goes directly onto the game itself, no separate
sample or engine.

- Root index.html is the previous game again (same unified
  loading, same login/signup form and order, same hero/server
  save, all previous content and systems in place).
- Godot exports and source removed from the repo; nothing on the
  main address or login uses it.
- Only change: Ash City redesigned inside the previous game
  (assets/ash-city-redesign-v1558.js): same buildings/layout/
  entities/collision, darker Eldoria mood, warm lamp/fountain
  glow, living ash and petals, readable building plaques.
- Previous service worker restored (cache v1558).
- Disposable proof: signup, hero creation, entry into city,
  unified load 257/257 modules, badge v1558, no page errors.
  Eron hero untouched. No new SQL. Not ticked.
