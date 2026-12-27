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

const VERSION := "v1569"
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
const DECOR := []
# exact entrance geometry cut from the approved design piece of each building:
# centre-x, top, bottom, inner leaf width (fractions of the building sprite)
const DOOR_GEO := {
	"smith": [0.20, 0.54, 0.84, 0.15], "ench": [0.50, 0.68, 1.00, 0.30],
	"alch": [0.48, 0.56, 0.90, 0.25], "inn": [0.49, 0.46, 0.76, 0.20],
	"guild": [0.52, 0.56, 0.86, 0.17], "market": [0.48, 0.52, 0.92, 0.30],
	"temple": [0.315, 0.56, 0.86, 0.14], "clinic": [0.43, 0.52, 0.92, 0.27],
	"stable": [0.68, 0.46, 0.82, 0.26], "pvp": [0.24, 0.52, 0.90, 0.17],
	"guard": [0.50, 0.60, 0.98, 0.22],
}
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
var joy_knob: Polygon2D
var joy_base_node: Polygon2D
var minimap: Node2D
var fps_label: Label
var fps_timer := 0.0
var mini_timer := 1.0
var anim_tick := 0
var mouse_drag := false
var doors: Array = []
var npcs: Array = []
var sway: Array = []
var glows: Array = []
var petals: Array = []
var sparkles: Array = []
var smokes: Array = []
var flags: Array = []
var transitioning := false
var piece_count := 0
const ENTRY_POS := Vector2(520, -30)
var save_timer := 0.0
var ready_timer := 0.0
var ready_sent := 0
var mini_click_at := -10.0
var dirty := false
var rng := RandomNumberGenerator.new()

func _tex(n: String) -> Texture2D:
	return load("res://assets/city1592/" + n + ".png")

func _piece(parent: Node, tex_name: String, pos: Vector2, sc: float, z: int) -> Sprite2D:
	# One designed piece of the exact approved picture, its own node/depth.
	var sp := Sprite2D.new()
	sp.texture = load("res://assets/city1592/pieces/" + tex_name + ".webp")
	sp.position = pos
	sp.scale = Vector2(sc, sc)
	sp.z_index = z
	parent.add_child(sp)
	piece_count += 1
	return sp

func _separate_ground_layer() -> void:
	# FPS root: thousands of static ground/road/wall/detail nodes were in the
	# root Y-sort and re-sorted every frame. They keep every pixel and detail
	# on a follow-viewport ground layer; only buildings, trees, props, NPCs
	# and the hero stay in the depth-sorted world.
	var layer := CanvasLayer.new()
	layer.layer = -1
	layer.follow_viewport_enabled = true
	add_child(layer)
	for child in get_children():
		if child is CanvasItem and child != layer and (child as CanvasItem).z_index < 0:
			remove_child(child)
			layer.add_child(child)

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
	_separate_ground_layer()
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
		print("AUDIT buildings=", BUILDINGS.size(), " pieces=", piece_count, " doors=", doors.size(),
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
	if OS.has_feature("web"):
		JavaScriptBridge.eval("if(window.parent&&window.parent!==window){window.parent.postMessage({type:'etranom-godot-ready',version:'" + VERSION + "'},location.origin)}")

# ---------- land, river, roads: separate entities, land only bigger ----------
func _build_land() -> void:
	# One continuous seamless ground (exact-design purple meadow texture),
	# world-space UV so there are no tile seams or separate picture patches.
	var ground := Polygon2D.new()
	ground.polygon = PackedVector2Array([Vector2(-2900, -2200), Vector2(2900, -2200),
		Vector2(2900, 2200), Vector2(-2900, 2200)])
	ground.uv = PackedVector2Array([Vector2(-3625, -2750), Vector2(3625, -2750),
		Vector2(3625, 2750), Vector2(-3625, 2750)])
	ground.texture = _tex("ground_seamless")
	ground.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	ground.modulate = Color(0.88, 0.84, 1.0)
	ground.z_index = -100
	add_child(ground)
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
	# Water exactly as the approved design: deep blue, bright wave sparkle,
	# foam, reflection and flow, with stone banks and plants at the edge.
	var pts := PackedVector2Array()
	var uvs := PackedVector2Array()
	var y := -WALL_RY - 260.0
	while y <= WALL_RY + 260.0:
		pts.append(Vector2(_river_x(y) - 98, y)); uvs.append(Vector2(0, y * 0.42)); y += 120.0
	y = WALL_RY + 260.0
	while y >= -WALL_RY - 260.0:
		pts.append(Vector2(_river_x(y) + 98, y)); uvs.append(Vector2(196, y * 0.42)); y -= 120.0
	var river := Polygon2D.new()
	river.polygon = pts
	river.uv = uvs
	river.texture = _tex("water_seamless")
	river.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	river.modulate = Color(1.05, 1.05, 1.12)
	river.z_index = -90
	add_child(river)
	# layered banks: wet dark edge, stone edge, moss/plant edge melted to grass
	for side in [-1.0, 1.0]:
		for layer in [[118.0, 34.0, Color(0.13, 0.2, 0.3, 0.55)], [104.0, 22.0, Color(0.34, 0.3, 0.44, 0.9)], [122.0, 13.0, Color(0.2, 0.45, 0.3, 0.5)]]:
			var bank := Line2D.new()
			var bp := PackedVector2Array()
			var yy := -WALL_RY - 240.0
			while yy <= WALL_RY + 240.0:
				bp.append(Vector2(_river_x(yy) + side * layer[0], yy)); yy += 120.0
			bank.points = bp; bank.width = layer[1]; bank.default_color = layer[2]
			bank.joint_mode = Line2D.LINE_JOINT_ROUND; bank.z_index = -89
			add_child(bank)
	# foam + wave sparkle + reflection streaks flowing downstream
	for i in 130:
		var sp := Polygon2D.new()
		var w := rng.randf_range(12, 34)
		sp.polygon = PackedVector2Array([Vector2(-w, 0), Vector2(-w * 0.3, -3.5),
			Vector2(w * 0.4, -2), Vector2(w, 0), Vector2(w * 0.3, 3.5), Vector2(-w * 0.4, 2)])
		var sy := rng.randf_range(-WALL_RY, WALL_RY)
		sp.position = Vector2(_river_x(sy) + rng.randf_range(-74, 74), sy)
		sp.color = Color(0.82, 0.95, 1, rng.randf_range(0.45, 0.95))
		sp.z_index = -88
		add_child(sp)
		sparkles.append([sp, rng.randf_range(0.7, 1.7)])
	# bank stones and waterside plants, each separate, swaying
	for i in 90:
		var sy := rng.randf_range(-WALL_RY, WALL_RY)
		var side := -1.0 if i % 2 == 0 else 1.0
		var pos := Vector2(_river_x(sy) + side * rng.randf_range(104, 138), sy)
		if i % 3 == 0:
			var stone := Polygon2D.new()
			stone.polygon = PackedVector2Array([Vector2(-16, 4), Vector2(-8, -9), Vector2(7, -12), Vector2(17, 2), Vector2(6, 9), Vector2(-8, 9)])
			stone.position = pos; stone.color = Color(0.42, 0.38, 0.52); stone.z_index = -70
			add_child(stone)
		else:
			var plant := Sprite2D.new()
			plant.texture = _tex("flowers_blend"); plant.position = pos
			var sc := rng.randf_range(0.22, 0.36); plant.scale = Vector2(sc, sc)
			plant.offset = Vector2(0, -26); plant.z_index = -68
			add_child(plant); sway.append([plant, rng.randf() * TAU, 0.1])
	var body := StaticBody2D.new()
	add_child(body)
	for seg in [[-WALL_RY - 260.0, -430.0], [-90.0, 250.0], [590.0, WALL_RY + 260.0]]:
		var mid: float = (seg[0] + seg[1]) / 2.0
		_solid(body, Rect2(_river_x(mid) - 92, seg[0], 184, seg[1] - seg[0]))
	for by in [-260.0, 420.0]:
		var br := Node2D.new()
		br.position = Vector2(_river_x(by), by)
		br.z_index = -80
		add_child(br)
		_piece(br, "bridge_blend_arch", Vector2.ZERO, 1.55, 0)
		_piece(br, "bridge_blend_deck", Vector2.ZERO, 1.55, 1)
		_piece(br, "bridge_blend_rail", Vector2.ZERO, 1.55, 2)

func _smooth(points: Array) -> PackedVector2Array:
	# Catmull-Rom smoothing so roads curve naturally, never angular strips.
	var pts: Array = []
	for p in points: pts.append(p)
	if pts.size() < 3:
		var out := PackedVector2Array()
		for p in pts: out.append(p)
		return out
	var ext: Array = [pts[0] * 2.0 - pts[1]] + pts + [pts[-1] * 2.0 - pts[-2]]
	var out := PackedVector2Array()
	for i in range(1, ext.size() - 2):
		var p0: Vector2 = ext[i - 1]; var p1: Vector2 = ext[i]
		var p2: Vector2 = ext[i + 1]; var p3: Vector2 = ext[i + 2]
		var steps := maxi(6, int(p1.distance_to(p2) / 42.0))
		for k in steps:
			var t := float(k) / steps; var t2 := t * t; var t3 := t2 * t
			out.append(0.5 * ((2.0 * p1) + (-p0 + p2) * t + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2 + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3))
	out.append(pts[-1])
	return out

func _road(points: Array, width := 120.0) -> void:
	# Natural continuous cobblestone road melted into the grass: soft dark
	# earth shoulder, moss edge, exact-design cobble texture, worn centre.
	var pts := _smooth(points)
	var layers := [
		[width * 1.34, Color(0.16, 0.12, 0.24, 0.42), -87, false],
		[width * 1.18, Color(0.24, 0.34, 0.28, 0.5), -86, false],
		[width, Color(0.72, 0.68, 0.86, 1.0), -85, true],
		[width * 0.62, Color(0.92, 0.88, 1.0, 0.34), -84, true],
	]
	for layer in layers:
		var line := Line2D.new()
		line.points = pts
		line.width = layer[0]
		line.default_color = layer[1]
		line.joint_mode = Line2D.LINE_JOINT_ROUND
		line.begin_cap_mode = Line2D.LINE_CAP_ROUND
		line.end_cap_mode = Line2D.LINE_CAP_ROUND
		line.z_index = layer[2]
		if layer[3]:
			line.texture = _tex("cobble_seamless")
			line.texture_mode = Line2D.LINE_TEXTURE_TILE
			line.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
		add_child(line)
	# grass tufts and tiny stones overlapping the road edges so the road
	# grows out of the meadow instead of sitting on it as a separate strip
	for i in range(0, pts.size() - 1, 3):
		var a: Vector2 = pts[i]; var b: Vector2 = pts[i + 1]
		var dir := (b - a).normalized(); var nor := Vector2(-dir.y, dir.x)
		for side in [-1.0, 1.0]:
			if rng.randf() < 0.42: continue
			var tuft := Polygon2D.new()
			var tp := PackedVector2Array()
			for k in 5:
				var x := -18.0 + k * 9.0
				tp.append(Vector2(x, 0)); tp.append(Vector2(x + 4, -rng.randf_range(18, 38)))
			tuft.polygon = tp
			tuft.position = a + nor * side * width * rng.randf_range(0.42, 0.58)
			tuft.color = Color(0.5, 0.34, 0.82, 0.9)
			tuft.z_index = -60
			add_child(tuft)
			sway.append([tuft, rng.randf() * TAU, 0.12])

func _door_pos(b: Array) -> Vector2:
	var tex := _tex(str(b[3]))
	var h: float = float(b[5]) * tex.get_height() / tex.get_width()
	var geo: Array = DOOR_GEO.get(str(b[0]), [0.5, 0.55, 0.9, 0.2])
	return (b[4] as Vector2) + Vector2((float(geo[0]) - 0.5) * float(b[5]),
		(float(geo[2]) - 0.5) * h)

func _build_roads() -> void:
	var plaza := Vector2(0, -60)
	_road([Vector2(0, -WALL_RY - 300), Vector2(0, -760), plaza,
		Vector2(0, 720), Vector2(0, WALL_RY + 300)], 122)
	_road([Vector2(-WALL_RX - 300, 0), Vector2(-1150, 0), plaza,
		Vector2(_river_x(-260) - 320, -260), Vector2(_river_x(-260), -260),
		Vector2(_river_x(-260) + 340, -260), Vector2(WALL_RX + 300, 0)], 114)
	_road([Vector2(280, 760), Vector2(680, 580), Vector2(_river_x(420), 420),
		Vector2(1280, 700)], 94)
	# plaza: textured cobble disc melted into the meadow, not a flat ring
	var disc := Polygon2D.new()
	var dp := PackedVector2Array(); var duv := PackedVector2Array()
	for k in 36:
		var a := TAU * k / 36.0
		var pt := plaza + Vector2(cos(a) * 390, sin(a) * 285)
		dp.append(pt); duv.append(pt * 1.35)
	disc.polygon = dp; disc.uv = duv
	disc.texture = _tex("cobble_seamless")
	disc.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	disc.modulate = Color(0.78, 0.74, 0.92)
	disc.z_index = -84
	add_child(disc)
	var rim := Line2D.new()
	var rp := PackedVector2Array()
	for k in 37:
		var a := TAU * k / 36.0
		rp.append(plaza + Vector2(cos(a) * 390, sin(a) * 285))
	rim.points = rp; rim.width = 34; rim.default_color = Color(0.3, 0.42, 0.34, 0.45)
	rim.joint_mode = Line2D.LINE_JOINT_ROUND; rim.z_index = -83
	add_child(rim)
	# a complete natural road to every exact front door
	for b in BUILDINGS:
		var door := _door_pos(b) + Vector2(0, 46)
		var mid := Vector2(door.x * 0.52, plaza.y + (door.y - plaza.y) * 0.42)
		_road([plaza, mid, Vector2(door.x, mid.y + (door.y - mid.y) * 0.35), door], 86)

# ---------- circular wall, turrets, roofed gates in the wall ----------
func _build_wall() -> void:
	var body := StaticBody2D.new()
	add_child(body)
	var steps := 180
	var runs: Array = []
	var run := PackedVector2Array()
	for i in steps + 1:
		var a := TAU * (i % steps) / steps
		var pt := Vector2(cos(a) * WALL_RX, sin(a) * WALL_RY)
		var near_gate := false
		for g in GATES:
			if pt.distance_to(g[2]) < 190.0:
				near_gate = true
		if near_gate:
			if run.size() > 1: runs.append(run)
			run = PackedVector2Array()
		else:
			run.append(pt)
	if run.size() > 1: runs.append(run)
	for pts in runs:
		var seg := Line2D.new()
		seg.points = pts; seg.width = 142
		seg.default_color = Color(0.62, 0.58, 0.78)
		seg.texture = _tex("stone_seamless")
		seg.texture_mode = Line2D.LINE_TEXTURE_TILE
		seg.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
		seg.joint_mode = Line2D.LINE_JOINT_ROUND
		seg.z_index = -70
		add_child(seg)
		var top := Line2D.new()
		var tp := PackedVector2Array()
		for pt in pts: tp.append(pt + Vector2(0, -34))
		top.points = tp; top.width = 26
		top.default_color = Color(0.5, 0.44, 0.66, 0.9)
		top.joint_mode = Line2D.LINE_JOINT_ROUND; top.z_index = -69
		add_child(top)
	for i in range(0, steps, 3):
		var a0 := TAU * i / steps
		var a1 := TAU * (i + 3) / steps
		var p0 := Vector2(cos(a0) * WALL_RX, sin(a0) * WALL_RY)
		var p1 := Vector2(cos(a1) * WALL_RX, sin(a1) * WALL_RY)
		var near_gate := false
		for g in GATES:
			if p0.distance_to(g[2]) < 210.0 or p1.distance_to(g[2]) < 210.0:
				near_gate = true
		if not near_gate:
			var cs := CollisionShape2D.new()
			var rect := RectangleShape2D.new()
			rect.size = Vector2(p0.distance_to(p1) + 30, 86)
			cs.shape = rect
			cs.position = (p0 + p1) / 2.0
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
		t.texture = _tex("turret_blend")
		t.position = p + Vector2(0, -60)
		t.scale = Vector2(1.8, 1.8)
		add_child(t)
		_flag(p + Vector2(0, -190), Color(0.62, 0.3, 0.95))
		_glow(p + Vector2(0, -120), 90.0, Color(1, 0.62, 0.3, 0.35))
	# roofed gates exactly in the wall, road runs out through the opening
	for g in GATES:
		var gp: Vector2 = g[2]
		var gate := Node2D.new()
		gate.position = gp + Vector2(0, -70)
		if absf(gp.x) > absf(gp.y):
			gate.rotation = PI / 2.0 if gp.x > 0 else -PI / 2.0
		add_child(gate)
		_piece(gate, "gate_blend_left", Vector2.ZERO, 1.7, 0)
		_piece(gate, "gate_blend_right", Vector2.ZERO, 1.7, 0)
		_piece(gate, "gate_blend_arch", Vector2.ZERO, 1.7, 1)
		_piece(gate, "gate_blend_roof", Vector2.ZERO, 1.7, 2)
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
	color.a *= 0.16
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
	s.color = Color(0.05, 0.03, 0.1, 0.26)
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

# ---------- buildings: separate entities, exact design door ----------
func _build_building(b: Array) -> void:
	var pos: Vector2 = b[4]
	var w: float = b[5]
	var tex := _tex(str(b[3]) + "_blend")
	var h: float = w * tex.get_height() / tex.get_width()
	var geo: Array = DOOR_GEO.get(str(b[0]), [0.5, 0.55, 0.9, 0.2])
	var door_cx := (float(geo[0]) - 0.5) * w
	var door_top := (float(geo[1]) - 0.5) * h
	var door_bot := (float(geo[2]) - 0.5) * h
	var door_w := float(geo[3]) * w
	# cobble apron melted into the meadow under the building base
	var apron := Polygon2D.new()
	var ap := PackedVector2Array(); var auv := PackedVector2Array()
	for k in 24:
		var a := TAU * k / 24.0
		var pt := Vector2(cos(a) * w * 0.58, sin(a) * h * 0.2)
		ap.append(pt); auv.append((pos + pt) * 1.35)
	apron.polygon = ap; apron.uv = auv
	apron.texture = _tex("cobble_seamless")
	apron.texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	apron.modulate = Color(0.66, 0.62, 0.82, 0.2)
	apron.position = pos + Vector2(0, h * 0.44)
	apron.z_index = -66
	add_child(apron)
	_shadow(pos + Vector2(0, h * 0.48), w * 1.02)
	var node := Node2D.new()
	node.position = pos
	add_child(node)
	# Built piece by piece from the exact approved design, never one pasted
	# building picture: wings, body, base, roof, tower/dome and glowing
	# windows are separate designed pieces with their own depth; assembled
	# at the exact design offsets so the result is exactly Eron's picture.
	var psc := w / tex.get_width()
	var bname := str(b[3]) + "_blend_"
	_piece(node, bname + "wing_l", Vector2.ZERO, psc, 0)
	_piece(node, bname + "wing_r", Vector2.ZERO, psc, 0)
	_piece(node, bname + "body", Vector2.ZERO, psc, 1)
	_piece(node, bname + "base", Vector2.ZERO, psc, 2)
	_piece(node, bname + "roof", Vector2.ZERO, psc, 3)
	_piece(node, bname + "tower", Vector2.ZERO, psc, 4)
	var win := _piece(node, bname + "windows", Vector2.ZERO, psc, 5)
	glows.append([win, rng.randf() * TAU, Color(1, 1, 1, 0.55)])
	# separate designed details: sign plaque, front steps, chimney, awning
	var sign := Polygon2D.new()
	sign.polygon = PackedVector2Array([Vector2(-42, -11), Vector2(42, -11), Vector2(36, 11), Vector2(-36, 11)])
	sign.position = Vector2(door_cx, door_top - 26)
	sign.color = Color(0.16, 0.1, 0.3, 0.72)
	sign.z_index = 6
	node.add_child(sign); piece_count += 1
	flags.append([sign, rng.randf() * TAU])
	for si in 3:
		var step := Polygon2D.new()
		var sw := door_w * (0.72 + si * 0.22)
		step.polygon = PackedVector2Array([Vector2(-sw / 2, 0), Vector2(sw / 2, 0), Vector2(sw / 2 - 10, 13), Vector2(-sw / 2 + 10, 13)])
		step.position = Vector2(door_cx, door_bot + 4 + si * 13)
		step.color = Color(0.55, 0.5, 0.72).lightened(si * 0.08)
		step.z_index = 2
		node.add_child(step); piece_count += 1
	if b[0] in ["smith", "inn", "stable", "clinic"]:
		var chim := Polygon2D.new()
		chim.polygon = PackedVector2Array([Vector2(-17, 0), Vector2(17, 0), Vector2(13, -64), Vector2(-13, -64)])
		chim.position = Vector2(w * 0.24, -h * 0.42)
		chim.color = Color(0.42, 0.36, 0.55)
		chim.z_index = 5
		node.add_child(chim); piece_count += 1
	if b[0] in ["market", "inn"]:
		for ai in 6:
			var awn := Polygon2D.new()
			var ax := door_cx - door_w * 0.75 + ai * door_w * 0.25
			awn.polygon = PackedVector2Array([Vector2(0, 0), Vector2(door_w * 0.25, 0), Vector2(door_w * 0.19, 34), Vector2(door_w * 0.06, 34)])
			awn.position = Vector2(ax, door_top - 20)
			awn.color = Color(0.25, 0.55, 0.95) if ai % 2 == 0 else Color(0.95, 0.94, 1)
			awn.z_index = 6
			node.add_child(awn); piece_count += 1
			flags.append([awn, rng.randf() * TAU])
	# Exact entrance cut from the approved design piece of THIS building:
	# same frame, hinges, handles, steps, colours. No made-up door.
	var entrance := Sprite2D.new()
	entrance.texture = _tex("doors/" + str(b[0]) + "_entrance")
	var escale := (door_w * 1.9) / entrance.texture.get_width()
	entrance.scale = Vector2(escale, escale)
	entrance.position = Vector2(door_cx, (door_top + door_bot) / 2.0)
	node.add_child(entrance)
	# warm interior revealed behind the exact leaves as they open
	var interior := Polygon2D.new()
	interior.polygon = PackedVector2Array([
		Vector2(-door_w * 0.46, 0), Vector2(door_w * 0.46, 0),
		Vector2(door_w * 0.46, -(door_bot - door_top) * 0.82),
		Vector2(0, -(door_bot - door_top)), Vector2(-door_w * 0.46, -(door_bot - door_top) * 0.82)])
	interior.position = Vector2(door_cx, door_bot)
	interior.color = Color(1.0, 0.68, 0.32, 0.96)
	node.add_child(interior)
	# exact leaves, hinged at their real outer edges, opening naturally
	var leaves: Array = []
	for side in [-1.0, 1.0]:
		var leaf := Sprite2D.new()
		leaf.texture = _tex("doors/" + str(b[0]) + ("_leaf_l" if side < 0 else "_leaf_r"))
		var lscale := (door_w * 0.5) / leaf.texture.get_width()
		leaf.scale = Vector2(lscale, lscale)
		leaf.centered = false
		leaf.offset = Vector2(-leaf.texture.get_width() if side > 0 else 0, -leaf.texture.get_height())
		leaf.position = Vector2(door_cx + side * door_w * 0.5, door_bot)
		node.add_child(leaf)
		leaves.append(leaf)
	_label(str(b[1]), pos + Vector2(0, -h * 0.52 - 26), 30)
	_glow(pos + Vector2(door_cx, door_bot - 60), 115.0, Color(1, 0.7, 0.38, 0.28))
	doors.append({"id": b[0], "pos": pos + Vector2(door_cx, door_bot + 30),
		"leaves": leaves, "interior": interior, "open": 0.0, "name": b[1]})
	# foreground grass/flowers overlapping the base: building grows from ground
	for i in 14:
		var tuft := Sprite2D.new()
		tuft.texture = _tex("flowers_blend")
		tuft.position = pos + Vector2(rng.randf_range(-w * 0.48, w * 0.48), h * rng.randf_range(0.42, 0.52))
		var sc := rng.randf_range(0.2, 0.34); tuft.scale = Vector2(sc, sc)
		tuft.offset = Vector2(0, -26); tuft.z_index = 18
		add_child(tuft); sway.append([tuft, rng.randf() * TAU, 0.09])
	# exact collision on the visible body, exact door lane stays open
	var body := StaticBody2D.new()
	add_child(body)
	var bw := w * 0.74
	var bh := h * 0.4
	var by := pos.y + h * 0.5 - bh
	var lane_l := pos.x + door_cx - door_w * 0.62
	var lane_r := pos.x + door_cx + door_w * 0.62
	if lane_l > pos.x - bw / 2:
		_solid(body, Rect2(pos.x - bw / 2, by, lane_l - (pos.x - bw / 2), bh))
	if lane_r < pos.x + bw / 2:
		_solid(body, Rect2(lane_r, by, pos.x + bw / 2 - lane_r, bh))
	_solid(body, Rect2(pos.x - bw / 2, pos.y - h * 0.1, bw, h * 0.28))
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
	var fnode := Node2D.new()
	fnode.position = pos
	add_child(fnode)
	_piece(fnode, "fountain_blend_left", Vector2.ZERO, 2.1, 0)
	_piece(fnode, "fountain_blend_right", Vector2.ZERO, 2.1, 0)
	_piece(fnode, "fountain_blend_basin", Vector2.ZERO, 2.1, 1)
	var fwater := _piece(fnode, "fountain_blend_water", Vector2.ZERO, 2.1, 2)
	glows.append([fwater, 0.0, Color(1, 1, 1, 0.5)])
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
		var tex := _tex("pinktree_blend" if pink else "tree_blend")
		_shadow(p + Vector2(0, 66), 150)
		var t := Node2D.new()
		t.position = p
		add_child(t)
		var s := rng.randf_range(0.75, 1.05)
		var tname := ("pinktree" if pink else "tree") + "_blend_"
		var trunk := _piece(t, tname + "trunk", Vector2(0, -40 * s), s, 0)
		var canopy := _piece(t, tname + "canopy", Vector2(0, -40 * s), s, 1)
		sway.append([canopy, rng.randf() * TAU, 0.035])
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
		f.texture = _tex("flowers_blend")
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
		var lamp := Node2D.new()
		lamp.position = p
		add_child(lamp)
		_piece(lamp, "lamp_blend_post", Vector2.ZERO, 0.85, 0)
		var flame := _piece(lamp, "lamp_blend_flame", Vector2.ZERO, 0.85, 1)
		sway.append([flame, rng.randf() * TAU, 0.06])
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
		prop.texture = _tex("crystal_blend" if i % 3 == 0 else "barrel_blend")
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
	hero.position = ENTRY_POS # entry on the open road: fountain plaza left, river water right, exactly as design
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
	camera.zoom = Vector2(0.58, 0.58)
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
		var home := _door_pos(b) + Vector2(200, 165) # open floor south-east of the door, never on the arch/capital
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
			"phase": rng.randf() * TAU, "range": rng.randf_range(36, 60)})

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var panel := Panel.new()
	panel.position = Vector2(14, 12)
	panel.size = Vector2(430, 122)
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
	fps_label = Label.new()
	fps_label.text = "FPS — · " + VERSION
	fps_label.add_theme_font_override("font", FONT)
	fps_label.add_theme_font_size_override("font_size", 20)
	fps_label.add_theme_color_override("font_color", Color(1, 0.94, 0.78))
	fps_label.position = Vector2(26, 86)
	layer.add_child(fps_label)
	# always-visible joystick (bottom-left) so movement is obvious and works
	joy_base_node = Polygon2D.new()
	var jpts := PackedVector2Array()
	for k in 28:
		var a := TAU * k / 28.0
		jpts.append(Vector2(cos(a) * 74, sin(a) * 74))
	joy_base_node.polygon = jpts
	joy_base_node.color = Color(0.08, 0.06, 0.16, 0.55)
	layer.add_child(joy_base_node)
	minimap = preload("res://scripts/minimap.gd").new()
	minimap.buildings = BUILDINGS
	minimap.gates = GATES
	minimap.font = FONT
	layer.add_child(minimap)
	joy_knob = Polygon2D.new()
	var kpts := PackedVector2Array()
	for k in 24:
		var a := TAU * k / 24.0
		kpts.append(Vector2(cos(a) * 30, sin(a) * 30))
	joy_knob.polygon = kpts
	joy_knob.color = Color(1, 0.85, 0.45, 0.8)
	joy_knob.visible = true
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
		hero.position = p if _open_floor(p) else ENTRY_POS

func _open_floor(p: Vector2) -> bool:
	# Saved hero must land on open road/plaza floor, never on a door arch,
	# capital, building body, fountain basin, river or wall.
	var e := (p.x * p.x) / (WALL_RX * WALL_RX) + (p.y * p.y) / (WALL_RY * WALL_RY)
	if e > 0.86: return false
	if p.distance_to(Vector2(0, -60)) < 210.0: return false
	if absf(p.x - _river_x(p.y)) < 165.0 and absf(p.y + 260.0) > 95.0 and absf(p.y - 420.0) > 95.0: return false
	for b in BUILDINGS:
		var tex := _tex(str(b[3]) + "_blend")
		var bh: float = float(b[5]) * tex.get_height() / tex.get_width()
		var bp: Vector2 = b[4]
		if absf(p.x - bp.x) < float(b[5]) * 0.48 and p.y > bp.y - bh * 0.58 and p.y < bp.y + bh * 0.66:
			return false
	for g in GATES:
		if p.distance_to(g[2]) < 230.0: return false
	return true

func _joy_begin(pos: Vector2) -> void:
	joy_base = pos
	joy_knob.visible = true
	joy_knob.position = joy_base

func _joy_drag(pos: Vector2) -> void:
	var d: Vector2 = pos - joy_base
	joy_vector = d / 72.0 if d.length() > 6.0 else Vector2.ZERO
	if joy_vector.length() > 1.0:
		joy_vector = joy_vector.normalized()
	joy_knob.position = joy_base + joy_vector * 58.0

func _joy_end() -> void:
	joy_touch = -1
	mouse_drag = false
	joy_vector = Vector2.ZERO
	var vp := get_viewport_rect().size
	joy_base = Vector2(118, vp.y - 118)
	joy_knob.position = joy_base

func _input(event: InputEvent) -> void:
	var vp := get_viewport_rect().size
	var press_pos := Vector2(-9999, -9999)
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		press_pos = event.position
	elif event is InputEventScreenTouch and event.pressed:
		press_pos = event.position
	if minimap and press_pos.x > -9000.0 and time - mini_click_at > 0.45:
		var msize := Vector2(356, 438) * minimap.scale.x
		if Rect2(minimap.position, msize).has_point(press_pos):
			mini_click_at = time
			minimap.expanded = not minimap.expanded
			minimap.scale = Vector2.ONE * (1.72 if minimap.expanded else 1.0)
			minimap.queue_redraw()
			get_viewport().set_input_as_handled()
			return
	if event is InputEventScreenTouch:
		if event.pressed and event.position.x < vp.x * 0.62 and event.position.y > vp.y * 0.3 and joy_touch == -1:
			joy_touch = event.index
			_joy_begin(event.position)
		elif not event.pressed and event.index == joy_touch:
			_joy_end()
	elif event is InputEventScreenDrag and event.index == joy_touch:
		_joy_drag(event.position)
	elif event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed and event.position.x < vp.x * 0.62 and event.position.y > vp.y * 0.3:
			mouse_drag = true
			_joy_begin(event.position)
		elif not event.pressed and mouse_drag:
			_joy_end()
	elif event is InputEventMouseMotion and mouse_drag:
		_joy_drag(event.position)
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
			+ payload + ",location.origin)}else{location.href='/game.html?v=1569'}")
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
	hero.velocity = input * 520.0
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
	if OS.has_feature("web") and ready_sent < 40:
		ready_timer += delta
		if ready_timer >= 0.75:
			ready_timer = 0.0
			ready_sent += 1
			JavaScriptBridge.eval("if(window.parent&&window.parent!==window){window.parent.postMessage({type:'etranom-godot-ready',version:'" + VERSION + "'},location.origin)}")
	var vp := get_viewport_rect().size
	fps_timer += delta
	if fps_timer >= 0.5 and fps_label:
		fps_timer = 0.0
		fps_label.text = "FPS " + str(Engine.get_frames_per_second()) + " · " + VERSION
	mini_timer += delta
	if minimap and mini_timer >= 0.5:
		mini_timer = 0.0
		minimap.position = Vector2(vp.x - 356.0 * minimap.scale.x - 16, 16)
		minimap.hero_pos = hero.position
		minimap.queue_redraw()
	if joy_touch == -1 and not mouse_drag:
		joy_base = Vector2(118, vp.y - 118)
		joy_knob.position = joy_base
	if joy_base_node:
		joy_base_node.position = joy_base
	anim_tick += 1
	var view_r := vp.length() / camera.zoom.x * 0.72
	for i in sway.size():
		if (i + anim_tick) % 3 != 0:
			continue
		var node := sway[i][0] as Node2D
		if sway[i].size() < 4:
			sway[i].append(node.global_position)
		var near_view := (sway[i][3] as Vector2).distance_squared_to(hero.position) <= view_r * view_r
		if node.visible != near_view:
			node.visible = near_view
		if not near_view:
			continue
		node.rotation = sin(time * 1.7 + float(sway[i][1])) * float(sway[i][2])
	for gi in glows.size():
		if (gi + anim_tick) % 3 != 0: continue
		var g = glows[gi]
		var node := g[0] as CanvasItem
		var c: Color = g[2]
		c.a = c.a * (0.82 + 0.3 * sin(time * 7.0 + float(g[1])))
		if node is Polygon2D: (node as Polygon2D).color = c
		else: node.modulate.a = clampf(c.a * 1.7, 0.25, 1.0)
	for fi in flags.size():
		if (fi + anim_tick) % 3 != 0: continue
		var f = flags[fi]
		var node := f[0] as Polygon2D
		node.scale.x = 0.78 + 0.3 * sin(time * 5.2 + float(f[1]))
		node.rotation = sin(time * 5.2 + float(f[1])) * 0.08
	for spi in sparkles.size():
		if (spi + anim_tick) % 3 != 0: continue
		var sp = sparkles[spi]
		var node := sp[0] as Polygon2D
		node.position.y += float(sp[1]) * 92.0 * delta
		node.position.x = _river_x(node.position.y) + sin(time * 2.0 + node.position.y * 0.01) * 52.0
		if node.position.y > WALL_RY + 160.0:
			node.position.y = -WALL_RY - 160.0
	for smi in smokes.size():
		if (smi + anim_tick) % 3 != 0: continue
		var sm = smokes[smi]
		var node := sm[0] as Polygon2D
		var ph: float = fmod(time * 0.16 + float(sm[1]), 1.0)
		node.position = (sm[2] as Vector2) + Vector2(ph * 90.0, -ph * 230.0)
		var sc := 0.6 + ph * 1.7
		node.scale = Vector2(sc, sc)
		node.modulate.a = 0.42 * (1.0 - ph)
	for pi in petals.size():
		if (pi + anim_tick) % 3 != 0: continue
		var p = petals[pi]
		var node := p["node"] as Polygon2D
		if p["kind"] == "spray":
			var ph: float = fmod(time * 0.85 + float(p["phase"]), 1.0)
			var ang: float = p["ang"]
			node.position = (p["base"] as Vector2) + Vector2(
				cos(ang) * ph * 118.0, -sin(ph * PI) * 150.0 + ph * 128.0)
			node.modulate.a = 0.95 * (1.0 - ph * 0.55)
		else:
			node.position += Vector2(float(p["speed"]), sin(time * 2.2 + float(p["phase"])) * 26.0) * delta * 2.0
			node.rotation += delta * 4.8
			if node.position.x > WALL_RX:
				node.position.x = -WALL_RX
	# doors open as the hero approaches, close behind him
	for d in doors:
		var target := 1.0 if hero.position.distance_to(d["pos"]) < 190.0 else 0.0
		d["open"] = lerpf(float(d["open"]), target, delta * 6.0)
		var leaves: Array = d["leaves"]
		var o := float(d["open"]); var ease := o * o * (3.0 - 2.0 * o)
		for li in leaves.size():
			var leaf := leaves[li] as Sprite2D
			var base := absf(leaf.scale.y)
			leaf.scale.x = base * (1.0 - ease * 0.88)
			leaf.skew = (0.16 if li == 0 else -0.16) * ease
		(d["interior"] as Polygon2D).modulate.a = 0.25 + ease * 0.75
	# NPCs alive beside their own building: walk, bob, turn
	for n in npcs:
		var node := n["node"] as Node2D
		var ph: float = time * 0.42 + float(n["phase"])
		node.position = (n["home"] as Vector2) + Vector2(sin(ph) * float(n["range"]),
			cos(ph * 1.7) * 13.0)
		var spr := n["spr"] as Sprite2D
		spr.position.y = -absf(sin(time * 6.0 + float(n["phase"]))) * 6.0
		spr.flip_h = cos(ph) < 0.0
		(n["label"] as Label).position = node.position + Vector2(-160, -118)
