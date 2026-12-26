# v1498 item9 online badge (2026-12-27 Tehran)
Fault: online badge text correct but display none. Roots: old v1261/v1264 CSS display:none!important, hudTidy1261 periodically hid online/place pills, setOnlineBadge not re-run after entry.
Fix: final HUD layer compact online pill, tidy hide list excludes place/online, entered-flip scene watcher re-hud, setOnlineBadge entered-aware.
Disposable: onlineBadge block «آنلاین • ۱ بازیکن», coins107 reload persisted same hero/scene, badge v1498. Market/guild/purchase phone proof owed, NOT ticked.
