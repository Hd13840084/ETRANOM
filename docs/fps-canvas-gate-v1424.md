# v1424 FPS canvas gate
Live v1423: cv2 at entry, then modules reattached both fullscreen canvases (cv4, dom431, FPS7 avg11, js13, gap87).
Append paths found: tick gate (battle+world), buildUi1255 creation append x2, drawOverlay1255 unconditional append (ran after the gate in the same tick, undoing it), drawNodes1257 node-scene append.
Fix: one central gateCanvases1424() enforced at tick start and end; battle canvas attached only in zone combat, node canvas only in node scenes, safe scene always detached; creation detached; drawOverlay itself refuses safe scenes; safe cleanup clears fx/nums/cast/target. Entry/visual/races preserved. No SQL.
