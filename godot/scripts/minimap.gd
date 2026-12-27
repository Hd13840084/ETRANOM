extends Node2D
## Readable Ash City minimap: circular wall, river, roads, all 11 buildings
## as numbered distinct markers plus a legible numbered legend, gates, hero.
var buildings: Array = []
var gates: Array = []
var hero_pos := Vector2.ZERO
var expanded := false
var font: Font
const RX := 2150.0
const RY := 1480.0
const W := 340.0
const H := 238.0
const COLORS := [Color(1,0.45,0.35),Color(0.75,0.45,1),Color(0.35,0.9,0.95),Color(1,0.75,0.35),Color(0.65,0.4,1),Color(0.4,0.7,1),Color(1,0.9,0.55),Color(0.45,1,0.6),Color(1,0.65,0.4),Color(1,0.4,0.55),Color(0.8,0.85,1)]

func _map(p: Vector2) -> Vector2:
	return Vector2(W * 0.5 + p.x / RX * W * 0.46, 34.0 + H * 0.5 + p.y / RY * H * 0.42)

func _draw() -> void:
	draw_rect(Rect2(-8, -8, W + 16, H + 184), Color(0.05, 0.04, 0.12, 0.9))
	draw_rect(Rect2(-8, -8, W + 16, H + 184), Color(0.85, 0.66, 0.3), false, 2.0)
	if font:
		draw_string(font, Vector2(4, 20), "شهر خاکستر · ۱۱ ساختمان", HORIZONTAL_ALIGNMENT_LEFT, W, 22, Color(1, 0.94, 0.78))
	var wall := PackedVector2Array()
	for k in 49:
		var a := TAU * k / 48.0
		wall.append(_map(Vector2(cos(a) * RX, sin(a) * RY)))
	draw_colored_polygon(wall, Color(0.3, 0.2, 0.48, 0.9))
	draw_polyline(wall, Color(0.82, 0.76, 0.95), 3.0)
	var river := PackedVector2Array()
	var y := -RY
	while y <= RY:
		river.append(_map(Vector2(1080.0 + sin(y * 0.0016) * 130.0, y)))
		y += 160.0
	draw_polyline(river, Color(0.3, 0.65, 1), 6.0)
	draw_line(_map(Vector2(0, -RY)), _map(Vector2(0, RY)), Color(0.85, 0.8, 0.95, 0.8), 3.5)
	draw_line(_map(Vector2(-RX, 0)), _map(Vector2(RX, 0)), Color(0.85, 0.8, 0.95, 0.8), 3.5)
	draw_circle(_map(Vector2(0, -60)), 8.0, Color(0.55, 0.85, 1))
	for g in gates:
		draw_circle(_map(g[2]), 6.0, Color(1, 0.85, 0.4))
		draw_arc(_map(g[2]), 6.0, 0, TAU, 16, Color(0.1, 0.08, 0.16), 1.5)
	for i in buildings.size():
		var c := _map(buildings[i][4])
		draw_circle(c, 15.0, COLORS[i % COLORS.size()])
		draw_arc(c, 15.0, 0, TAU, 24, Color(1, 1, 1), 2.5)
		draw_arc(c, 12.5, 0, TAU, 24, Color(0.08, 0.06, 0.14), 1.5)
		if font:
			var num := str(i + 1)
			var tw := font.get_string_size(num, HORIZONTAL_ALIGNMENT_LEFT, -1, 18).x
			draw_string(font, c + Vector2(-tw * 0.5, 6), num, HORIZONTAL_ALIGNMENT_LEFT, 30, 18, Color(0.08, 0.06, 0.14))
	var hp := _map(hero_pos)
	draw_circle(hp, 8.0, Color(1, 1, 1))
	draw_arc(hp, 13.0, 0, TAU, 24, Color(1, 0.85, 0.35), 3.0)
	# legible numbered legend, two columns, no overlap
	if font:
		for i in buildings.size():
			var col := i % 2
			var row := i / 2
			var base := Vector2(8 + col * 168, H + 54 + row * 20)
			draw_circle(base + Vector2(8, -6), 8.0, COLORS[i % COLORS.size()])
			draw_string(font, base + Vector2(22, 0), str(i + 1) + " " + str(buildings[i][1]), HORIZONTAL_ALIGNMENT_LEFT, 152, 17, Color(1, 0.96, 0.86))

	if font:
		draw_string(font, Vector2(8, H + 176), "برای کوچک‌کردن بزن" if expanded else "برای بزرگ‌کردن نقشه بزن", HORIZONTAL_ALIGNMENT_LEFT, W, 17, Color(1, 0.85, 0.45))
