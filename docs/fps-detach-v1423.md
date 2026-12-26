# v1423 FPS detach hidden canvases
Live v1422: normal FPS10 avg10 js1.64 gap94 dom431 cv4; hudoff FPS12 avg10 js2.12 gap79.
Audit attached canvases: #cv main, #miniCv 300x232, #rtCanvas1255 fullscreen combat overlay, #worldCanvas1257 fullscreen node overlay. No will-change found.
Fix: combat/node fullscreen canvases are removed from DOM while idle/safe and reattached only for combat/node scenes; world canvas created detached. Visual/entry/races preserved. Live proof owed: diag cv should drop 4->2 in market, FPS/gap.
