# v1426 FPS label sprite + raster counters
Live v1425: dom366 cv2 FPS12 avg gap61-90ms js1.5-5ms.
Audit: main canvas already alpha:false + pixelated upscale; backdrop/plate cached 1:1; no backdrop-filter; CSS atlas backgrounds only on HUD icons (perf-low kills filter/shadow). Remaining per-frame raster: every label plate re-rasterized rounded rect + stroke + Persian fillText each frame; mob icon shadowBlur text; HUD composite over scene.
Fix: label plate rendered once per text/size/accent into bounded sprite cache (font-ready clears), one drawImage per frame, identical pixels; shadowBlur gated FPS<25; #cv will-change layer; diag badge adds txt/gr/img resource counters to measure remaining text/gradient/decoded-image load. Entry/visual/races unchanged. No SQL.
