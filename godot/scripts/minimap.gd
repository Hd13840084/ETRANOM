extends Node2D
## Minimap: wall, river, bridges, fountain, gates, 11 numbered buildings,
## live hero + direction. Click/tap toggles a larger readable version.
const DOTS := [
	Vector2(0.238, 0.677), Vector2(0.300, 0.156), Vector2(0.143, 0.512),
	Vector2(0.213, 0.286), Vector2(0.836, 0.247), Vector2(0.600, 0.208),
	Vector2(0.357, 0.521), Vector2(0.604, 0.590), Vector2(0.861, 0.495),
	Vector2(0.736, 0.173), Vector2(0.368, 0.260),
]
const NAMES := ["آهنگری", "کیمیاگری", "مسافرخانه", "انجمن", "بازار", "معبد", "درمانگاه", "اصطبل", "تالار نبرد", "نگهبانی", "افسونگر"]
var hero_frac := Vector2(0.5, 0.58)
var hero_dir := Vector2.ZERO
var expanded := false
var last_toggle_msec := 0
var FONT := preload("res://assets/font-fa.ttf")

func _input(event: InputEvent) -> void:
	var pos := Vector2(-9999, -9999)
	var pressed := false
	if event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		pos = mb.position
		pressed = mb.pressed and mb.button_index == MOUSE_BUTTON_LEFT
	elif event is InputEventScreenTouch:
		var st := event as InputEventScreenTouch
		pos = st.position
		pressed = st.pressed
	if pressed:
		# One physical tap can arrive as both touch and mouse events;
		# without this lock the second event toggled the map straight
		# back (live: click closed the minimap instead of enlarging).
		var now := Time.get_ticks_msec()
		if now - last_toggle_msec < 400:
			return
		var size := Vector2(560, 360) if expanded else Vector2(162, 104)
		var origin := Vector2(get_viewport_rect().size.x, 12) - Vector2(size.x + 12, 0)
		if Rect2(origin, size).has_point(pos):
			last_toggle_msec = now
			expanded = not expanded
			var new_size := Vector2(560, 360) if expanded else Vector2(162, 104)
			position = Vector2(get_viewport_rect().size.x, 12) - Vector2(new_size.x + 12, 0)
			queue_redraw()

func _draw() -> void:
	var size := Vector2(560, 360) if expanded else Vector2(162, 104)
	var k := 3.2 if expanded else 1.0
	draw_rect(Rect2(Vector2.ZERO, size), Color(0.20, 0.13, 0.36, 0.90))
	draw_rect(Rect2(Vector2.ZERO, size), Color(1.0, 0.86, 0.5, 0.98), false, 2.0)
	var c := size / 2.0
	var pts := PackedVector2Array()
	for i in range(49):
		var a := i * TAU / 48.0
		pts.append(c + Vector2(cos(a) * 72.0 * k, sin(a) * 44.0 * k))
	draw_polyline(pts, Color(0.92, 0.84, 1.0), 2.0)
	# avenues, river and bridges
	draw_line(Vector2(size.x * 0.5, 4), Vector2(size.x * 0.5, size.y - 4), Color(0.85, 0.72, 0.55, 0.55), 2.0 * k)
	draw_line(Vector2(6, size.y * 0.46), Vector2(size.x - 6, size.y * 0.46), Color(0.85, 0.72, 0.55, 0.45), 2.0 * k)
	var river := PackedVector2Array()
	for f in [Vector2(0.825, 0.19), Vector2(0.73, 0.31), Vector2(0.75, 0.45), Vector2(0.80, 0.62), Vector2(0.90, 0.76), Vector2(0.96, 0.86)]:
		river.append(Vector2(f.x * size.x, f.y * size.y))
	draw_polyline(river, Color(0.45, 0.88, 1.0), 3.0 * k)
	draw_line(Vector2(size.x * 0.66, size.y * 0.43), Vector2(size.x * 0.82, size.y * 0.43), Color(0.95, 0.82, 0.55), 3.0 * k)
	draw_line(Vector2(size.x * 0.68, size.y * 0.55), Vector2(size.x * 0.84, size.y * 0.55), Color(0.95, 0.82, 0.55), 3.0 * k)
	# fountain and gates
	draw_circle(Vector2(size.x * 0.488, size.y * 0.44), 5.0 * k, Color(0.55, 0.9, 1))
	for gp in [Vector2(0.5, 0.04), Vector2(0.5, 0.96), Vector2(0.055, 0.46), Vector2(0.945, 0.46)]:
		draw_circle(Vector2(gp.x * size.x, gp.y * size.y), 3.6 * k, Color(1, 0.82, 0.42))
	# v1585 expanded labels: candidate rectangles around each numbered
	# dot are tested against every placed label and the panel bounds;
	# the first free candidate wins, so labels never overlap or clip.
	var placed: Array = []
	var label_draws: Array = []
	for i in DOTS.size():
		var p := Vector2(DOTS[i].x * size.x, DOTS[i].y * size.y)
		var col := Color.from_hsv(fmod(i * 0.09, 1.0), 0.65, 1.0)
		if expanded:
			var tw := FONT.get_string_size(NAMES[i], HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x
			var th := 19.0
			var candidates := [
				Vector2(p.x + 14, p.y - 9), Vector2(p.x - 14 - tw, p.y - 9),
				Vector2(p.x + 14, p.y - 30), Vector2(p.x - 14 - tw, p.y - 30),
				Vector2(p.x + 14, p.y + 12), Vector2(p.x - 14 - tw, p.y + 12),
				Vector2(p.x - tw / 2, p.y - 34), Vector2(p.x - tw / 2, p.y + 16),
				Vector2(p.x + 24, p.y - 51), Vector2(p.x - 24 - tw, p.y - 51),
				Vector2(p.x + 24, p.y + 33), Vector2(p.x - 24 - tw, p.y + 33),
			]
			var chosen := Rect2(clampf(p.x + 14, 6, size.x - tw - 6), clampf(p.y - 9, 6, size.y - th - 6), tw, th)
			for cand in candidates:
				var rect := Rect2(cand, Vector2(tw, th))
				if rect.position.x < 6 or rect.position.y < 6 or rect.end.x > size.x - 6 or rect.end.y > size.y - 6:
					continue
				var free := true
				for j in DOTS.size():
					var dp := Vector2(DOTS[j].x * size.x, DOTS[j].y * size.y)
					if rect.grow(2).intersects(Rect2(dp - Vector2(13, 13), Vector2(26, 26))):
						free = false
						break
				for other in placed:
					if rect.grow(3).intersects(other):
						free = false
						break
				if free:
					chosen = rect
					break
			placed.append(chosen)
			label_draws.append([chosen, NAMES[i]]) # v1586 labels drawn after dots, never under number circles
		draw_circle(p, 6.2 * k, Color.WHITE)
		draw_circle(p, 5.0 * k, col)
		draw_string(FONT, p + Vector2((-7.0 if i >= 9 else -3.5) * k, 3.5 * k), str(i + 1), HORIZONTAL_ALIGNMENT_LEFT, -1, int(10 * k), Color(0.08, 0.04, 0.12))
	for ld in label_draws:
		var lr: Rect2 = ld[0]
		draw_rect(Rect2(lr.position - Vector2(5, 0), lr.size + Vector2(10, 0)), Color(0.08, 0.05, 0.18, 0.92))
		draw_string(FONT, lr.position + Vector2(0, 14), ld[1], HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color(1, 0.96, 0.86))
	var hp := Vector2(hero_frac.x * size.x, hero_frac.y * size.y)
	if hero_dir.length() > 0.05:
		draw_line(hp, hp + hero_dir.normalized() * 13.0 * k, Color.WHITE, 2.5 * k)
	draw_circle(hp, 5.2 * k, Color.WHITE)
	draw_circle(hp, 3.2 * k, Color(1, 0.82, 0.25))
