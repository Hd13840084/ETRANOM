# Godot Ash City separate preview v1543

Eron correction: the Godot redesign stays in Godot, separate from the
main game for now. It was wrong to combine it into the game domain.

- Separate address: https://hd13840084.github.io/ETRANOM/godot-web/?v=1543
- Removed `godot-city/` from the repo and blocked `/godot-city/*` and
  `/godot-web/*` on the main game domain (Cloudflare Pages functions
  return 404 there). No Godot entry button in the main game.
- Preview has no login form, no account, no Supabase bridge in the
  export, no main-game loader. City shows directly; camera marker
  moves with the joystick. Hero/NPC stage comes later.
- Web export: cross-origin-isolation header requirement disabled
  (single-thread build) so the separate static host can run it.
- Old game untouched and not deleted. No SQL. Not ticked.
