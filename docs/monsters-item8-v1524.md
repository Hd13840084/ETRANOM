# v1524 item8 deep faults 2-4
- Skill range was never enforced: rtCast took targets to 560px and burned mana/cooldown. Now out-of-range moves toward target, no mana/cd consumed (heal-only exempt).
- Pack mates never joined battle: names were matched against living ids. Now packMateIds used; mate copies clear pack ids.
- Boss/mini-boss corpse never lingered and v744 resurrected a live boss at spawn for 600ms. Boss corpse now in RT.corpses 12s, overlay busy includes corpses, resurrection is defeated-only.
- No new SQL. Phone proof owed, item8 not ticked.
