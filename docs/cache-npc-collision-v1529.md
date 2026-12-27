# v1529 — module cache-bust and NPC collision

Fault: v1528 changed `danger-separate-v1161.js`, `main.js` and
`map-root-v820.js` but their module URLs still carried `?v=1527`, so a
browser could keep serving the old NPC painter from HTTP cache.
All `?v=1527` module URLs bumped to `?v=1529`.

NPC body collision differed by layer (main 28, map-root 22), so the
hero could overlap an NPC body after the map-root layer loaded.
Unified to 26 in both.

No new SQL, no tick. Live/phone proof owed separately.
