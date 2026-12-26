# v1443 item5 distinct NPCs + item6 animation (2026-12-26 Tehran)
No FPS work. Eron untouched/not signed out. No SQL.
Approved sheets: Ash12 + settlements12 + settlement-extras3 + sky12
distinct mature anime-pixel cells (39), old NPC fallback deleted earlier.
Roots found: grain-farmhouse duplicated granary body; sky-inn duplicated
another sky cell; outside carpenter/architect reused settlement bodies;
unknown NPCs all fell back to Darya guest cell ash4; NPC pose cache
quantized to 24 steps; walk had leg halves but no arm counter-swing.
Fix: farmhouse/outside keepers distinct hue variants of approved cells,
sky-inn own cell10, region guard cell11, unknown NPC stable identity-hash
distinct approved cell (never one fallback body), pose cache 120 frames,
walk 120 quantized frames with leg halves + centre coat strip + arm
strips counter-swinging against legs; idle/work(gather)/talk(interact)
band deformation retained; coordinated scale H96 world / 104-110 interior.
Proof: tests/npc-anim-v1443.test.mjs PASS executing real NPC_MAP/design:
41 map entries, 0 duplicate bodies, 38/39 unknown identities distinct.
Honest limits: hue variants are not separately painted bodies; jsdom
cannot decode webp so pixel look + all-interior/settlement/sky visual
traversal live proof owed to parent; deformation of approved cells, not
separately painted limbs per NPC/action.
Sky north 21:30-21:45 Tehran: disposable scroll only if isolation proven,
never sign Eron out.
