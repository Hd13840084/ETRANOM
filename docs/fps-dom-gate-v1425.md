# v1425 FPS hidden-DOM gate
Live v1424: cv2 fixed, FPS11 avg, gap70-97ms, js2-4ms, dom429.
Audit: auth/create/panel roots plus display:none status/pot/online/quest roots stayed attached; minimap repainted on throttle even when marker pixel unchanged; main canvas carried a second fullscreen gradient under the opaque scene.
Fix: gateDom1425 detaches hidden roots only after entry, registry + narrow getElementById return + MutationObserver + frame gate reattach on show (entry/creation/panel/sign-out paths preserved); panel content cleared on close; minimap repaint only on scene/marker-pixel/sky-minute change; canvas background transparent (body boot gradient kept). Visible HUD/visual/races unchanged. No SQL.
