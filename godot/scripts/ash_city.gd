extends Node2D
## ETRANOM Ash City in Godot — Eron approved design (2026-12-27), built as
## separate living entities, never a picture laid over the map: every
## building, wall segment, gate, road, bridge, tree, flower, lamp and prop
## is its own node with its own place, depth and exact collision. Only the
## city land is bigger; buildings keep their size (the four Eron marked
## are bigger with a clear front door that opens and closes). Everything
## except the buildings moves: flowers and grass in the wind, trees, lamp
## flames, fountain water, river sparkle, smoke, petals, flags, NPCs.
## Login/signup stay exactly the previous game's; this scene only appears
## inside that game after entry, same account, hero and server save.

const VERSION := "v1565"
const WALL_RX := 2150.0
const WALL_RY := 1480.0
var FONT := preload("res://assets/font-fa.ttf")
const ICON_FONT := preload("res://assets/font-icon.ttf")

# id, name, npc, sprite, pos, width, marked-bigger
const BUILDINGS := [
	["smith", "آهنگری برام", "برام", "smith", Vector2(-1180, -800), 430.0, false],
	["ench", "افسونگر آمون", "آمون", "ench", Vector2(-500, -850), 230.0, false],
	["alch", "کیمیاگری لیورا", "لیورا", "alch", Vector2(-1500, -280), 380.0, true],
	["inn", "مسافرخانه الا", "الا", "inn", Vector2(-900, -350), 380.0, true],
	["guild", "انجمن ماجراجویان", "تورن", "guild", Vector2(-540, 210), 420.0, false],
	["market", "بازار رن", "رن", "market", Vector2(720, -560), 410.0, true],
	["temple", "معبد آتش سنا", "سنا", "temple", Vector2(720, 270), 450.0, false],
	["clinic", "درمانگاه نارا", "نارا", "clinic", Vector2(-1300, 650), 300.0, false],
	["stable", "اصطبل میرا", "میرا", "stable", Vector2(280, 730), 400.0, true],
	["pvp", "تالار نبرد", "کای", "pvp", Vector2(1280, 650), 430.0, false],
	["guard", "نگهبانی آردن", "آردن", "guard", Vector2(1560, -200), 430.0, false],
]
const DECOR := [
	["castle", Vector2(1380, -850), 350.0],
	["house", Vector2(-1520, 300), 300.0],
]
const GATES := [
	["outside", "دروازه شمالی", Vector2(0, -WALL_RY), 10240.0, 7600.0],
	["grainfield", "دروازه جنوبی", Vector2(0, WALL_RY), 1024.0, 1700.0],
	["rootwood", "دروازه غربی", Vector2(-WALL_RX, 0), 1900.0, 1040.0],
	["ironhollow", "دروازه شرقی", Vector2(WALL_RX, 0), 150.0, 1040.0],
]

var hero: CharacterBody2D
var hero_sprite: Sprite2D
var hero_label: Label
var camera: Camera2D
var bridge: Node
var status_label: Label
var place_label: Label
var time := 0.0
var walk_phase := 0.0
var joy_vector := Vector2.ZERO
var joy_touch := -1
var joy_base := Vector2.ZERO
var joy_knob: ColorRect
var doors: Array = []
var npcs: Array = []
var sway: Array = []
var glows: Array = []
var petals: Array = []
var sparkles: Array = []
var smokes: Array = []
var flags: Array = []
var transitioning := false
var save_timer := 0.0
var dirty := false
var rng := RandomNumberGenerator.new()

func _tex(n: String) -> Texture2D:
	return load("res://assets/city1592/" + n + ".png")

func _ready() -> void:
	rng.seed = 1592
	y_sort_enabled = true
	(FONT as FontFile).fallbacks = [ICON_FONT]
	var mood := CanvasModulate.new()
	mood.color = Color(0.92, 0.9, 1.0)
	add_child(mood)
	_build_land()
	_build_river()
	_build_roads()
	_build_wall()
	for d in DECOR:
		_build_decor(d)
	for b in BUILDINGS:
		_build_building(b)
	_build_fountain()
	_build_nature()
	_build_hero()
	_build_npcs()
	_build_hud()
	bridge = preload("res://scripts/supabase_bridge.gd").new()
	bridge.name = "SupabaseBridge"
	add_child(bridge)
	bridge.hero_loaded.connect(_on_hero_loaded)
	bridge.save_done.connect(func(ok: bool, msg: String) -> void:
		if ok:
			dirty = false
		_set_status(msg))
	if OS.has_environment("ETRANOM_MOVE_TEST"):
		var start := hero.position
		joy_vector = Vector2.RIGHT
		await get_tree().create_timer(1.0).timeout
		print("MOVE_TEST start=", start, " end=", hero.position,
			" dist=", hero.position.distance_to(start))
		get_tree().quit()
		return
	if OS.has_environment("ETRANOM_AUDIT"):
		print("AUDIT buildings=", BUILDINGS.size(), " doors=", doors.size(),
			" npcs=", npcs.size(), " sway=", sway.size(), " glows=", glows.size(),
			" petals=", petals.size(), " sparkles=", sparkles.size(),
			" flags=", flags.size(), " gates=", GATES.size())
	if OS.has_environment("ETRANOM_SHOT"):
		if OS.has_environment("ETRANOM_SHOT_WIDE"):
			hero.position = Vector2(0, 0)
			camera.zoom = Vector2(0.155, 0.155)
		await get_tree().create_timer(1.2).timeout
		var img := get_viewport().get_texture().get_image()
		img.save_png(OS.get_environment("ETRANOM_SHOT"))
		print("SHOT saved ", img.get_size())
		get_tree().quit()
		return
	if OS.has_feature("web"):
		bridge.load_hero()
	_set_status("شهر خاکستر · " + VERSION)

# ---------- land, river, roads: separate entities, land only bigger ----------
func _build_land() -> void:
	var ground := _tex("grass")
	for gx in range(-4, 5):
		for gy in range(-3, 4):
			var s := Sprite2D.new()
			s.texture = ground
			s.position = Vector2(gx * 590, gy * 590)
			s.scale = Vector2(2.05, 3.05)
			s.z_index = -100
			s.modulate = Color(0.66, 0.62, 0.86)
			add_child(s)
	# purple meadow patches, each its own entity
	for i in 90:
		var p := Polygon2D.new()
		var c := _rand_in_wall(0.92)
		var pts := PackedVector2Array()
		for k in 9:
			var a := TAU * k / 9.0
			pts.append(Vector2(cos(a) * rng.randf_range(60, 150),
				sin(a) * rng.randf_range(34, 80)))
		p.polygon = pts
		p.position = c
		p.color = Color(0.42, 0.24, 0.62, 0.18)
		p.z_index = -95
		add_child(p)

func _rand_in_wall(f: float) -> Vector2:
	while true:
		var p := Vector2(rng.randf_range(-WALL_RX, WALL_RX),
			rng.randf_range(-WALL_RY, WALL_RY))
		if (p.x * p.x) / (WALL_RX * WALL_RX) + (p.y * p.y) / (WALL_RY * WALL_RY) < f * f:
			return p
	return Vector2.ZERO

func _river_x(y: float) -> float:
	return 1080.0 + sin(y * 0.0016) * 130.0

func _build_river() -> void:
	var pts := PackedVector2Array()
	var y := -WALL_RY - 200.0
	while y <= WALL_RY + 200.0:
		pts.append(Vector2(_river_x(y) - 95, y))
		y += 160.0
	y = WALL_RY + 200.0
	while y >= -WALL_RY - 200.0:
		pts.append(Vector2(_river_x(y) + 95, y))
		y -= 160.0
	var river := Polygon2D.new()
	river.polygon = pts
	river.color = Color(0.1, 0.34, 0.68, 0.94)
	river.z_index = -90
	add_child(river)
	# banks
	for side in [-1.0, 1.0]:
		var bank := Line2D.new()
		var bp := PackedVector2Array()
		var yy := -WALL_RY - 200.0
		while yy <= WALL_RY + 200.0:
			bp.append(Vector2(_river_x(yy) + side * 100, yy))
			yy += 160.0
		bank.points = bp
		bank.width = 26
		bank.default_color = Color(0.36, 0.3, 0.42)
		bank.z_index = -89
		add_child(bank)
	# moving sparkle entities on the water
	for i in 70:
		var sp := Polygon2D.new()
		sp.polygon = PackedVector2Array([Vector2(-14, 0), Vector2(0, -4),
			Vector2(14, 0), Vector2(0, 4)])
		var sy := rng.randf_range(-WALL_RY, WALL_RY)
		sp.position = Vector2(_river_x(sy) + rng.randf_range(-70, 70), sy)
		sp.color = Color(0.75, 0.92, 1, 0.8)
		sp.z_index = -88
		add_child(sp)
		sparkles.append([sp, rng.randf_range(0.5, 1.4)])
	# river collision, open only at the two bridges
	var body := StaticBody2D.new()
	add_child(body)
	for seg in [[-WALL_RY - 200.0, -430.0], [-90.0, 250.0], [590.0, WALL_RY + 200.0]]:
		var mid: float = (seg[0] + seg[1]) / 2.0
		_solid(body, Rect2(_river_x(mid) - 92, seg[0], 184, seg[1] - seg[0]))
	# bridges: separate entities over the river, road runs across them
	for by in [-260.0, 420.0]:
		var br := Sprite2D.new()
		br.texture = _tex("bridge")
		br.position = Vector2(_river_x(by), by)
		br.scale = Vector2(1.5, 1.5)
		br.z_index = -80
		add_child(br)

func _road(points: Array, width := 120.0) -> void:
	var line := Line2D.new()
	var pts := PackedVector2Array()
	for p in points:
		pts.append(p)
	line.points = pts
	line.width = width
	line.default_color = Color(0.27, 0.24, 0.37)
	line.joint_mode = Line2D.LINE_JOINT_ROUND
	line.begin_cap_mode = Line2D.LINE_CAP_ROUND
	line.end_cap_mode = Line2D.LINE_CAP_ROUND
	line.z_index = -85
	add_child(line)
	var inner := Line2D.new()
	inner.points = pts
	inner.width = width * 0.82
	inner.default_color = Color(0.78, 0.74, 0.88)
	inner.joint_mode = Line2D.LINE_JOINT_ROUND
	inner.begin_cap_mode = Line2D.LINE_CAP_ROUND
	inner.end_cap_mode = Line2D.LINE_CAP_ROUND
	inner.z_index = -84
	inner.texture = _tex("cobble")
	inner.texture_mode = Line2D.LINE_TEXTURE_TILE
	inner.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	add_child(inner)
	# cobble stones along the road, each a separate small entity
	for i in range(pts.size() - 1):
		var a: Vector2 = pts[i]
		var b: Vector2 = pts[i + 1]
		var n := int(a.distance_to(b) / 46.0)
		for k in n:
			var st := Polygon2D.new()
			var c := a.lerp(b, float(k) / maxf(1.0, n)) + Vector2(
				rng.randf_range(-width * 0.3, width * 0.3),
				rng.randf_range(-width * 0.3, width * 0.3))
			st.polygon = PackedVector2Array([Vector2(-13, 0), Vector2(0, -8),
				Vector2(13, 0), Vector2(0, 8)])
			st.position = c
			st.color = Color(0.58, 0.52, 0.7, 0.75)
			st.z_index = -83
			add_child(st)

func _door_pos(b: Array) -> Vector2:
	var tex := _tex(str(b[3]))
	var h: float = float(b[5]) * tex.get_height() / tex.get_width()
	return (b[4] as Vector2) + Vector2(0, h * 0.5)

func _build_roads() -> void:
	var plaza := Vector2(0, -60)
	# main roads gate to gate through the plaza, on the ground, continuous
	_road([Vector2(0, -WALL_RY - 260), Vector2(0, -700), plaza,
		Vector2(0, 700), Vector2(0, WALL_RY + 260)], 150)
	_road([Vector2(-WALL_RX - 260, 0), Vector2(-1100, 0), plaza,
		Vector2(_river_x(-260) - 260, -260), Vector2(_river_x(-260), -260),
		Vector2(_river_x(-260) + 300, -260), Vector2(WALL_RX + 260, 0)], 140)
	_road([Vector2(300, 730), Vector2(650, 560), Vector2(_river_x(420), 420),
		Vector2(1280, 650)], 110)
	# plaza ring
	var ring := PackedVector2Array()
	for k in 25:
		var a := TAU * k / 24.0
		ring.append(plaza + Vector2(cos(a) * 330, sin(a) * 240))
	var rl := Line2D.new()
	rl.points = ring
	rl.width = 130
	rl.default_color = Color(0.4, 0.36, 0.52)
	rl.z_index = -84
	add_child(rl)
	# a complete separate road to every building front door
	for b in BUILDINGS:
		var door := _door_pos(b) + Vector2(0, 40)
		var mid := Vector2(door.x * 0.55, plaza.y + (door.y - plaza.y) * 0.45)
		_road([plaza, mid, Vector2(door.x, mid.y), door], 105)

# ---------- circular wall, turrets, roofed gates in the wall ----------
func _build_wall() -> void:
	var body := StaticBody2D.new()
	add_child(body)
	var steps := 140
	for i in steps:
		var a0 := TAU * i / steps
		var a1 := TAU * (i + 1) / steps
		var p0 := Vector2(cos(a0) * WALL_RX, sin(a0) * WALL_RY)
		var p1 := Vector2(cos(a1) * WALL_RX, sin(a1) * WALL_RY)
		# leave the gate openings in the wall itself
		var near_gate := false
		for g in GATES:
			if p0.distance_to(g[2]) < 190.0:
				near_gate = true
		var seg := Line2D.new()
		seg.points = PackedVector2Array([p0, p1])
		seg.width = 138
		seg.default_color = Color(0.21, 0.18, 0.32)
		seg.z_index = -70
		add_child(seg)
		var top := Line2D.new()
		top.points = PackedVector2Array([p0 + Vector2(0, -34), p1 + Vector2(0, -34)])
		top.width = 44
		top.default_color = Color(0.4, 0.34, 0.54)
		top.z_index = -69
		add_child(top)
		if not near_gate:
			var mid := (p0 + p1) / 2.0
			var cs := CollisionShape2D.new()
			var rect := RectangleShape2D.new()
			rect.size = Vector2(p0.distance_to(p1) + 30, 86)
			cs.shape = rect
			cs.position = mid
			cs.rotation = (p1 - p0).angle()
			body.add_child(cs)
	# turrets around the wall, each separate, with a waving flag
	for i in 16:
		var a := TAU * i / 16.0 + 0.19
		var p := Vector2(cos(a) * WALL_RX, sin(a) * WALL_RY)
		var skip := false
		for g in GATES:
			if p.distance_to(g[2]) < 300.0:
				skip = true
		if skip:
			continue
		var t := Sprite2D.new()
		t.texture = _tex("turret")
		t.position = p + Vector2(0, -60)
		t.scale = Vector2(1.8, 1.8)
		add_child(t)
		_flag(p + Vector2(0, -190), Color(0.62, 0.3, 0.95))
		_glow(p + Vector2(0, -120), 90.0, Color(1, 0.62, 0.3, 0.35))
	# roofed gates exactly in the wall, road runs out through the opening
	for g in GATES:
		var gp: Vector2 = g[2]
		var gate := Sprite2D.new()
		gate.texture = _tex("gate")
		gate.position = gp + Vector2(0, -70)
		gate.scale = Vector2(1.7, 1.7)
		if absf(gp.x) > absf(gp.y):
			gate.rotation = PI / 2.0 if gp.x > 0 else -PI / 2.0
		add_child(gate)
		_label(g[1], gp + Vector2(0, -215), 30)
		_glow(gp + Vector2(0, -60), 150.0, Color(1, 0.66, 0.34, 0.4))
		_flag(gp + Vector2(-120, -230), Color(0.3, 0.7, 1))
		_flag(gp + Vector2(120, -230), Color(0.95, 0.4, 0.7))

func _flag(pos: Vector2, color: Color) -> void:
	var pole := Line2D.new()
	pole.points = PackedVector2Array([pos, pos + Vector2(0, -74)])
	pole.width = 5
	pole.default_color = Color(0.2, 0.16, 0.26)
	add_child(pole)
	var f := Polygon2D.new()
	f.polygon = PackedVector2Array([Vector2(0, 0), Vector2(56, 13), Vector2(0, 27)])
	f.position = pos + Vector2(0, -74)
	f.color = color
	add_child(f)
	flags.append([f, rng.randf() * TAU])

func _glow(pos: Vector2, radius: float, color: Color) -> void:
	var g := Polygon2D.new()
	var pts := PackedVector2Array()
	for k in 18:
		var a := TAU * k / 18.0
		pts.append(Vector2(cos(a) * radius, sin(a) * radius * 0.72))
	g.polygon = pts
	g.position = pos
	color.a *= 0.45
	g.color = color
	g.z_index = -60
	add_child(g)
	glows.append([g, rng.randf() * TAU, color])

func _solid(body: StaticBody2D, rect: Rect2) -> void:
	var cs := CollisionShape2D.new()
	var shape := RectangleShape2D.new()
	shape.size = rect.size
	cs.shape = shape
	cs.position = rect.get_center()
	body.add_child(cs)

func _shadow(pos: Vector2, w: float) -> void:
	var s := Polygon2D.new()
	var pts := PackedVector2Array()
	for k in 20:
		var a := TAU * k / 20.0
		pts.append(Vector2(cos(a) * w * 0.5, sin(a) * w * 0.16))
	s.polygon = pts
	s.position = pos
	s.color = Color(0.05, 0.03, 0.1, 0.42)
	s.z_index = -65
	add_child(s)

func _label(text: String, pos: Vector2, size := 26) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", FONT)
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", Color(1, 0.94, 0.78))
	l.add_theme_color_override("font_shadow_color", Color(0.05, 0.03, 0.1))
	l.add_theme_constant_override("shadow_offset_x", 2)
	l.add_theme_constant_override("shadow_offset_y", 2)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.position = pos - Vector2(160, size * 0.6)
	l.size = Vector2(320, size * 1.4)
	l.z_index = 60
	add_child(l)
	return l

# ---------- buildings: separate entities, clear front door that opens ----------
func _build_building(b: Array) -> void:
	var pos: Vector2 = b[4]
	var w: float = b[5]
	var tex := _tex(str(b[3]))
	var h: float = w * tex.get_height() / tex.get_width()
	_shadow(pos + Vector2(0, h * 0.48), w * 1.05)
	var node := Node2D.new()
	node.position = pos
	add_child(node)
	var spr := Sprite2D.new()
	spr.texture = tex
	spr.scale = Vector2(w / tex.get_width(), w / tex.get_width())
	node.add_child(spr)
	# front door entity: frame, two leaves that open and close, warm light
	var door_y := h * 0.5
	var frame := Polygon2D.new()
	frame.polygon = PackedVector2Array([Vector2(-34, 0), Vector2(34, 0),
		Vector2(34, -88), Vector2(0, -112), Vector2(-34, -88)])
	frame.position = Vector2(0, door_y)
	frame.color = Color(0.16, 0.1, 0.2)
	node.add_child(frame)
	var light := Polygon2D.new()
	light.polygon = PackedVector2Array([Vector2(-27, -2), Vector2(27, -2),
		Vector2(27, -84), Vector2(0, -104), Vector2(-27, -84)])
	light.position = Vector2(0, door_y)
	light.color = Color(1, 0.72, 0.36, 0.95)
	node.add_child(light)
	var leaves: Array = []
	for side in [-1.0, 1.0]:
		var leaf := Polygon2D.new()
		leaf.polygon = PackedVector2Array([Vector2(0, 0), Vector2(side * 27, 0),
			Vector2(side * 27, -84), Vector2(0, -102)])
		leaf.position = Vector2(0, door_y)
		leaf.color = Color(0.42, 0.25, 0.14)
		node.add_child(leaf)
		leaves.append(leaf)
	for px in [-18.0, 0.0, 18.0]:
		var plank := Line2D.new()
		plank.points = PackedVector2Array([Vector2(px, -4), Vector2(px, -86)])
		plank.width = 3
		plank.default_color = Color(0.24, 0.13, 0.07)
		plank.position = Vector2(0, door_y)
		node.add_child(plank)
	for kx in [-9.0, 9.0]:
		var knob := Polygon2D.new()
		knob.polygon = PackedVector2Array([Vector2(-5, 0), Vector2(0, -5),
			Vector2(5, 0), Vector2(0, 5)])
		knob.position = Vector2(kx, door_y - 44)
		knob.color = Color(0.95, 0.78, 0.35)
		node.add_child(knob)
	var step := Polygon2D.new()
	step.polygon = PackedVector2Array([Vector2(-62, 0), Vector2(62, 0),
		Vector2(46, 20), Vector2(-46, 20)])
	step.position = Vector2(0, door_y)
	step.color = Color(0.55, 0.48, 0.66)
	node.add_child(step)
	_label(str(b[1]), pos + Vector2(0, -h * 0.52 - 26), 30)
	_glow(pos + Vector2(0, door_y - 60), 120.0, Color(1, 0.7, 0.38, 0.3))
	doors.append({"id": b[0], "pos": pos + Vector2(0, door_y + 26),
		"leaves": leaves, "open": 0.0, "name": b[1]})
	# exact collision on the visible body, door lane stays open
	var body := StaticBody2D.new()
	add_child(body)
	var bw := w * 0.74
	var bh := h * 0.4
	var by := pos.y + h * 0.5 - bh
	_solid(body, Rect2(pos.x - bw / 2, by, bw / 2 - 52, bh))
	_solid(body, Rect2(pos.x + 52, by, bw / 2 - 52, bh))
	_solid(body, Rect2(pos.x - bw / 2, pos.y - h * 0.1, bw, h * 0.28))
	# chimney smoke for the smith and inn
	if b[0] in ["smith", "inn"]:
		for i in 7:
			var sm := Polygon2D.new()
			var pts := PackedVector2Array()
			for k in 12:
				var a := TAU * k / 12.0
				pts.append(Vector2(cos(a) * 22, sin(a) * 16))
			sm.polygon = pts
			sm.position = pos + Vector2(w * 0.24, -h * 0.52)
			sm.color = Color(0.85, 0.82, 0.95, 0.4)
			add_child(sm)
			smokes.append([sm, float(i) / 7.0, sm.position])

func _build_decor(d: Array) -> void:
	var pos: Vector2 = d[1]
	var w: float = d[2]
	var tex := _tex(str(d[0]))
	var h: float = w * tex.get_height() / tex.get_width()
	_shadow(pos + Vector2(0, h * 0.48), w)
	var spr := Sprite2D.new()
	spr.texture = tex
	spr.position = pos
	spr.scale = Vector2(w / tex.get_width(), w / tex.get_width())
	add_child(spr)
	var body := StaticBody2D.new()
	add_child(body)
	_solid(body, Rect2(pos.x - w * 0.34, pos.y + h * 0.08, w * 0.68, h * 0.4))

func _build_fountain() -> void:
	var pos := Vector2(0, -60)
	_shadow(pos + Vector2(0, 120), 380)
	var spr := Sprite2D.new()
	spr.texture = _tex("fountain")
	spr.position = pos
	spr.scale = Vector2(2.1, 2.1)
	add_child(spr)
	_label("فوارهٔ خاکستر", pos + Vector2(0, -230), 28)
	_glow(pos + Vector2(0, -40), 230.0, Color(0.45, 0.8, 1, 0.32))
	var body := StaticBody2D.new()
	add_child(body)
	var cs := CollisionShape2D.new()
	var circle := CircleShape2D.new()
	circle.radius = 128
	cs.shape = circle
	cs.position = pos + Vector2(0, 66)
	body.add_child(cs)
	# living spray: separate droplets rising and falling
	for i in 46:
		var drop := Polygon2D.new()
		drop.polygon = PackedVector2Array([Vector2(-4, 0), Vector2(0, -9),
			Vector2(4, 0), Vector2(0, 7)])
		drop.color = Color(0.72, 0.92, 1, 0.9)
		add_child(drop)
		petals.append({"node": drop, "kind": "spray",
			"phase": rng.randf(), "ang": rng.randf() * TAU,
			"base": pos + Vector2(0, -120)})

# ---------- nature and props: every one separate and moving ----------
func _blocked(p: Vector2) -> bool:
	for b in BUILDINGS:
		if p.distance_to(b[4]) < float(b[5]) * 0.72:
			return true
	if absf(p.x - _river_x(p.y)) < 170.0:
		return true
	if p.distance_to(Vector2(0, -60)) < 300.0:
		return true
	if absf(p.x) < 130.0 or absf(p.y) < 120.0:
		return true
	return false

func _build_nature() -> void:
	var body := StaticBody2D.new()
	add_child(body)
	# trees sway in the wind
	var placed := 0
	var guard := 0
	while placed < 110 and guard < 900:
		guard += 1
		var p := _rand_in_wall(0.94)
		if _blocked(p):
			continue
		placed += 1
		var pink := rng.randf() < 0.3
		var tex := _tex("pinktree" if pink else "tree")
		_shadow(p + Vector2(0, 66), 150)
		var t := Sprite2D.new()
		t.texture = tex
		t.position = p
		var s := rng.randf_range(0.75, 1.05)
		t.scale = Vector2(s, s)
		t.offset = Vector2(0, -40)
		add_child(t)
		sway.append([t, rng.randf() * TAU, 0.035])
		var cs := CollisionShape2D.new()
		var circle := CircleShape2D.new()
		circle.radius = 26
		cs.shape = circle
		cs.position = p + Vector2(0, 58)
		body.add_child(cs)
	# strange glowing flowers and grass tufts moving with the wind
	for i in 260:
		var p := _rand_in_wall(0.96)
		if _blocked(p):
			continue
		var f := Sprite2D.new()
		f.texture = _tex("flowers")
		f.position = p
		var s := rng.randf_range(0.24, 0.42)
		f.scale = Vector2(s, s)
		f.offset = Vector2(0, -26)
		f.z_index = -55
		add_child(f)
		sway.append([f, rng.randf() * TAU, 0.09])
	for i in 320:
		var p := _rand_in_wall(0.97)
		var g := Polygon2D.new()
		var pts := PackedVector2Array()
		for k in 5:
			var x := -22.0 + k * 11.0
			pts.append(Vector2(x, 0))
			pts.append(Vector2(x + 5, -rng.randf_range(26, 48)))
		g.polygon = pts
		g.position = p
		g.color = Color(0.55, 0.36, 0.85, 0.9)
		g.z_index = -54
		add_child(g)
		sway.append([g, rng.randf() * TAU, 0.12])
	# lamps with flickering flame glow along roads and plaza
	var lamp_spots: Array = []
	for k in 10:
		var a := TAU * k / 10.0
		lamp_spots.append(Vector2(cos(a) * 430, -60 + sin(a) * 320))
	for b in BUILDINGS:
		lamp_spots.append(_door_pos(b) + Vector2(-120, 70))
		lamp_spots.append(_door_pos(b) + Vector2(120, 70))
	for p in lamp_spots:
		var lamp := Sprite2D.new()
		lamp.texture = _tex("lamp")
		lamp.position = p
		lamp.scale = Vector2(0.85, 0.85)
		add_child(lamp)
		_glow(p + Vector2(0, -52), 105.0, Color(1, 0.64, 0.3, 0.42))
		var cs := CollisionShape2D.new()
		var circle := CircleShape2D.new()
		circle.radius = 18
		cs.shape = circle
		cs.position = p + Vector2(0, 42)
		body.add_child(cs)
	# barrels, crates and crystals as separate props
	for i in 46:
		var p := _rand_in_wall(0.93)
		if _blocked(p):
			continue
		var prop := Sprite2D.new()
		prop.texture = _tex("crystal" if i % 3 == 0 else "barrel")
		prop.position = p
		var s := rng.randf_range(0.7, 1.05)
		prop.scale = Vector2(s, s)
		add_child(prop)
		if i % 3 == 0:
			_glow(p + Vector2(0, -30), 80.0, Color(0.72, 0.42, 1, 0.4))
			sway.append([prop, rng.randf() * TAU, 0.02])
	# drifting petals and fireflies over the whole city
	for i in 80:
		var petal := Polygon2D.new()
		petal.polygon = PackedVector2Array([Vector2(-7, 0), Vector2(0, -4),
			Vector2(7, 0), Vector2(0, 4)])
		petal.color = Color(1, 0.72, 0.9, 0.85) if i % 2 == 0 else Color(0.8, 0.95, 1, 0.85)
		petal.position = _rand_in_wall(0.95)
		petal.z_index = 40
		add_child(petal)
		petals.append({"node": petal, "kind": "drift",
			"phase": rng.randf() * TAU, "speed": rng.randf_range(18, 44)})

# ---------- hero, NPCs, HUD ----------
func _build_hero() -> void:
	hero = CharacterBody2D.new()
	hero.position = Vector2(0, 460)
	hero.z_index = 30
	add_child(hero)
	_shadow(Vector2.ZERO, 92)
	hero_sprite = Sprite2D.new()
	hero_sprite.texture = load("res://assets/sprites/hero.png")
	hero_sprite.scale = Vector2(0.36, 0.36)
	hero_sprite.offset = Vector2(0, -92)
	hero.add_child(hero_sprite)
	var cs := CollisionShape2D.new()
	var circle := CircleShape2D.new()
	circle.radius = 26
	cs.shape = circle
	cs.position = Vector2(0, 8)
	hero.add_child(cs)
	camera = Camera2D.new()
	camera.zoom = Vector2(0.64, 0.64)
	camera.position_smoothing_enabled = true
	camera.position_smoothing_speed = 7.0
	hero.add_child(camera)
	camera.make_current()
	hero_label = _label("قهرمان", Vector2.ZERO, 27)
	hero_label.z_index = 70

func _build_npcs() -> void:
	var sprites := {"smith": "bram", "ench": "amon", "alch": "liora",
		"inn": "ella", "guild": "toren", "market": "ren", "temple": "sena",
		"clinic": "nara", "stable": "mira", "pvp": "arena_master",
		"guard": "arden"}
	for b in BUILDINGS:
		var home := _door_pos(b) + Vector2(150, 96)
		var node := Node2D.new()
		node.position = home
		node.z_index = 25
		add_child(node)
		_shadow(Vector2(0, 6), 84)
		var spr := Sprite2D.new()
		var path := "res://assets/sprites/" + str(sprites.get(b[0], "hero")) + ".png"
		spr.texture = load(path) if ResourceLoader.exists(path) else load("res://assets/sprites/hero.png")
		spr.scale = Vector2(0.32, 0.32)
		spr.offset = Vector2(0, -86)
		node.add_child(spr)
		var lab := _label(str(b[2]), Vector2.ZERO, 25)
		npcs.append({"node": node, "spr": spr, "label": lab, "home": home,
			"phase": rng.randf() * TAU, "range": rng.randf_range(60, 130)})

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var panel := Panel.new()
	panel.position = Vector2(14, 12)
	panel.size = Vector2(430, 86)
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.06, 0.04, 0.13, 0.82)
	sb.set_corner_radius_all(18)
	sb.border_color = Color(0.85, 0.66, 0.3)
	sb.set_border_width_all(2)
	panel.add_theme_stylebox_override("panel", sb)
	layer.add_child(panel)
	place_label = Label.new()
	place_label.text = "شهر خاکستر · " + VERSION
	place_label.add_theme_font_override("font", FONT)
	place_label.add_theme_font_size_override("font_size", 27)
	place_label.add_theme_color_override("font_color", Color(1, 0.94, 0.78))
	place_label.position = Vector2(26, 18)
	layer.add_child(place_label)
	status_label = Label.new()
	status_label.add_theme_font_override("font", FONT)
	status_label.add_theme_font_size_override("font_size", 21)
	status_label.add_theme_color_override("font_color", Color(0.85, 0.92, 1))
	status_label.position = Vector2(26, 56)
	layer.add_child(status_label)
	joy_knob = ColorRect.new()
	joy_knob.color = Color(1, 0.85, 0.45, 0.75)
	joy_knob.size = Vector2(54, 54)
	joy_knob.visible = false
	layer.add_child(joy_knob)
	var interact := Button.new()
	interact.text = "ورود"
	interact.add_theme_font_override("font", FONT)
	interact.add_theme_font_size_override("font_size", 30)
	interact.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	interact.position = Vector2(-196, -196)
	interact.size = Vector2(168, 92)
	interact.pressed.connect(_try_interact)
	layer.add_child(interact)

func _set_status(msg: String) -> void:
	if status_label:
		status_label.text = msg

func _on_hero_loaded(ok: bool, msg: String) -> void:
	_set_status(msg)
	if not ok:
		return
	var h: Dictionary = bridge.hero
	hero_label.text = str(h.get("name", "قهرمان")) + " · سطح " + str(h.get("level", 1))
	var city: Dictionary = bridge.save_data.get("ashCityV150", {}) \
		if bridge.save_data.get("ashCityV150") is Dictionary else {}
	if city.has("godotCityX") and str(city.get("godotPlace", "city")) == "city":
		var p := Vector2(float(city["godotCityX"]), float(city["godotCityY"]))
		if p.length() < 2400.0:
			hero.position = p

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		var vp := get_viewport_rect().size
		if event.pressed and event.position.x < vp.x * 0.55 and joy_touch == -1:
			joy_touch = event.index
			joy_base = event.position
			joy_knob.visible = true
			joy_knob.position = joy_base - Vector2(27, 27)
		elif not event.pressed and event.index == joy_touch:
			joy_touch = -1
			joy_vector = Vector2.ZERO
			joy_knob.visible = false
	elif event is InputEventScreenDrag and event.index == joy_touch:
		var d: Vector2 = event.position - joy_base
		joy_vector = d / 90.0 if d.length() > 12.0 else Vector2.ZERO
		if joy_vector.length() > 1.0:
			joy_vector = joy_vector.normalized()
		joy_knob.position = joy_base + joy_vector * 64.0 - Vector2(27, 27)
	elif event is InputEventKey and event.pressed and event.keycode in [KEY_E, KEY_ENTER, KEY_SPACE]:
		_try_interact()

func _try_interact() -> void:
	for d in doors:
		if hero.position.distance_to(d["pos"]) < 150.0:
			_transition("in", 704.0, 1490.0, str(d["id"]))
			return
	_set_status("به درِ یک ساختمان نزدیک شو")

func _transition(scene_id: String, px: float, py: float, building_id: String) -> void:
	if transitioning:
		return
	transitioning = true
	_set_status("در حال رفتن…")
	if bridge and not bridge.hero.is_empty():
		await bridge.write_save(hero.position, scene_id, scene_id, px, py, building_id)
	if OS.has_feature("web"):
		var payload := JSON.stringify({"type": "etranom-godot-travel",
			"scene": scene_id, "px": px, "py": py, "building": building_id})
		JavaScriptBridge.eval(
			"if(window.parent&&window.parent!==window){window.parent.postMessage("
			+ payload + ",location.origin)}else{location.href='/game.html?v=1565'}")
	transitioning = false

func _check_gates() -> void:
	for g in GATES:
		var gp: Vector2 = g[2]
		var out := gp.normalized()
		if hero.position.distance_to(gp + out * 130.0) < 120.0:
			_transition(str(g[0]), float(g[3]), float(g[4]), "")
			return

func _physics_process(delta: float) -> void:
	var input := joy_vector
	var keys := Vector2(
		float(Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT))
		- float(Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT)),
		float(Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN))
		- float(Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP)))
	if keys.length() > 0.0:
		input = keys.normalized()
	hero.velocity = input * 430.0
	hero.move_and_slide()
	# never leave the circular wall except through a gate opening
	var e := (hero.position.x * hero.position.x) / (WALL_RX * WALL_RX) \
		+ (hero.position.y * hero.position.y) / (WALL_RY * WALL_RY)
	if e > 1.0:
		var near_gate := false
		for g in GATES:
			if hero.position.distance_to(g[2]) < 240.0:
				near_gate = true
		if not near_gate:
			hero.position /= sqrt(e)
	if input.length() > 0.05:
		walk_phase += delta * 11.0
		dirty = true
		hero_sprite.flip_h = input.x < -0.05
	hero_sprite.position.y = -absf(sin(walk_phase)) * 9.0 if input.length() > 0.05 else 0.0
	hero_sprite.rotation = sin(walk_phase) * 0.045 if input.length() > 0.05 else 0.0
	hero_label.position = hero.position + Vector2(-160, -128)
	_check_gates()
	save_timer += delta
	if dirty and save_timer > 6.0 and bridge and not bridge.hero.is_empty():
		save_timer = 0.0
		bridge.write_save(hero.position, "city", "city", 1024.0, 1270.0, "")

func _process(delta: float) -> void:
	time += delta
	for s in sway:
		(s[0] as Node2D).rotation = sin(time * 1.7 + float(s[1])) * float(s[2])
	for g in glows:
		var node := g[0] as Polygon2D
		var c: Color = g[2]
		c.a = c.a * (0.82 + 0.3 * sin(time * 7.0 + float(g[1])))
		node.color = c
	for f in flags:
		var node := f[0] as Polygon2D
		node.scale.x = 0.78 + 0.3 * sin(time * 5.2 + float(f[1]))
		node.rotation = sin(time * 5.2 + float(f[1])) * 0.08
	for sp in sparkles:
		var node := sp[0] as Polygon2D
		node.position.y += float(sp[1]) * 46.0 * delta
		node.position.x = _river_x(node.position.y) + sin(time * 2.0 + node.position.y * 0.01) * 52.0
		if node.position.y > WALL_RY + 160.0:
			node.position.y = -WALL_RY - 160.0
	for sm in smokes:
		var node := sm[0] as Polygon2D
		var ph: float = fmod(time * 0.16 + float(sm[1]), 1.0)
		node.position = (sm[2] as Vector2) + Vector2(ph * 90.0, -ph * 230.0)
		var sc := 0.6 + ph * 1.7
		node.scale = Vector2(sc, sc)
		node.modulate.a = 0.42 * (1.0 - ph)
	for p in petals:
		var node := p["node"] as Polygon2D
		if p["kind"] == "spray":
			var ph: float = fmod(time * 0.85 + float(p["phase"]), 1.0)
			var ang: float = p["ang"]
			node.position = (p["base"] as Vector2) + Vector2(
				cos(ang) * ph * 118.0, -sin(ph * PI) * 150.0 + ph * 128.0)
			node.modulate.a = 0.95 * (1.0 - ph * 0.55)
		else:
			node.position += Vector2(float(p["speed"]), sin(time * 2.2 + float(p["phase"])) * 26.0) * delta
			node.rotation += delta * 2.4
			if node.position.x > WALL_RX:
				node.position.x = -WALL_RX
	# doors open as the hero approaches, close behind him
	for d in doors:
		var target := 1.0 if hero.position.distance_to(d["pos"]) < 190.0 else 0.0
		d["open"] = lerpf(float(d["open"]), target, delta * 6.0)
		var leaves: Array = d["leaves"]
		(leaves[0] as Polygon2D).scale.x = 1.0 - float(d["open"]) * 0.86
		(leaves[1] as Polygon2D).scale.x = 1.0 - float(d["open"]) * 0.86
	# NPCs alive beside their own building: walk, bob, turn
	for n in npcs:
		var node := n["node"] as Node2D
		var ph: float = time * 0.42 + float(n["phase"])
		node.position = (n["home"] as Vector2) + Vector2(sin(ph) * float(n["range"]),
			cos(ph * 1.7) * 22.0)
		var spr := n["spr"] as Sprite2D
		spr.position.y = -absf(sin(time * 6.0 + float(n["phase"]))) * 6.0
		spr.flip_h = cos(ph) < 0.0
		(n["label"] as Label).position = node.position + Vector2(-160, -118)
