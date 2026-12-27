extends Node2D
## Readable Ash City minimap: circular wall, river, roads, all 11 buildings
## as numbered distinct markers, gates and the hero. Count is legible.
var buildings: Array = []
var gates: Array = []
var hero_pos := Vector2.ZERO
var font: Font
const RX := 2150.0
const RY := 1480.0
const W := 252.0
const H := 190.0
const COLORS := [Color(1,0.45,0.35),Color(0.75,0.45,1),Color(0.35,0.9,0.95),Color(1,0.75,0.35),Color(0.65,0.4,1),Color(0.4,0.7,1),Color(1,0.9,0.55),Color(0.45,1,0.6),Color(1,0.65,0.4),Color(1,0.4,0.55),Color(0.8,0.85,1)]

func _map(p: Vector2) -> Vector2:
	return Vector2(W * 0.5 + p.x / RX * W * 0.46, H * 0.54 + p.y / RY * H * 0.42)

func _draw() -> void:
	draw_rect(Rect2(-8, -30, W + 16, H + 42), Color(0.05, 0.04, 0.12, 0.86))
	draw_rect(Rect2(-8, -30, W + 16, H + 42), Color(0.85, 0.66, 0.3), false, 2.0)
	if font:
		draw_string(font, Vector2(2, -8), "شهر خاکستر · ۱۱ ساختمان", HORIZONTAL_ALIGNMENT_LEFT, W, 19, Color(1, 0.94, 0.78))
	# meadow + wall ellipse
	var wall := PackedVector2Array()
	for k in 49:
		var a := TAU * k / 48.0
		wall.append(_map(Vector2(cos(a) * RX, sin(a) * RY)))
	draw_colored_polygon(wall, Color(0.3, 0.2, 0.48, 0.9))
	draw_polyline(wall, Color(0.82, 0.76, 0.95), 3.0)
	# river
	var river := PackedVector2Array()
	var y := -RY
	while y <= RY:
		river.append(_map(Vector2(1080.0 + sin(y * 0.0016) * 130.0, y)))
		y += 160.0
	draw_polyline(river, Color(0.3, 0.65, 1), 5.0)
	# main roads
	draw_line(_map(Vector2(0, -RY)), _map(Vector2(0, RY)), Color(0.85, 0.8, 0.95, 0.75), 3.0)
	draw_line(_map(Vector2(-RX, 0)), _map(Vector2(RX, 0)), Color(0.85, 0.8, 0.95, 0.75), 3.0)
	draw_circle(_map(Vector2(0, -60)), 7.0, Color(0.55, 0.85, 1))
	# gates
	for g in gates:
		draw_circle(_map(g[2]), 5.0, Color(1, 0.85, 0.4))
		draw_arc(_map(g[2]), 5.0, 0, TAU, 16, Color(0.1, 0.08, 0.16), 1.5)
	# 11 numbered buildings
	for i in buildings.size():
		var c := _map(buildings[i][4])
		draw_circle(c, 10.0, COLORS[i % COLORS.size()])
		draw_arc(c, 10.0, 0, TAU, 20, Color(0.08, 0.06, 0.14), 2.0)
		if font:
			draw_string(font, c + Vector2(-4, 5), str(i + 1), HORIZONTAL_ALIGNMENT_LEFT, 20, 14, Color(0.08, 0.06, 0.14))
	# hero marker
	var hp := _map(hero_pos)
	draw_circle(hp, 7.0, Color(1, 1, 1))
	draw_arc(hp, 11.0, 0, TAU, 20, Color(1, 0.85, 0.35), 2.5)
