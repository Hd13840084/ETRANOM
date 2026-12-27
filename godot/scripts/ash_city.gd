extends Node2D
## ETRANOM — Ash City in Godot, approved design applied (2026-12-27).
## Every visible thing is a separate entity with its own exact sprite piece:
## tile ground, 11 buildings (roof/body/entrance in one designed piece,
## exact collision, open entrance lane, y-sort depth), fountain, trees,
## lamps, crates, barrels, stalls, braziers, benches, hero and 11 NPCs
## Separate redesign preview only: no login, no account, no main-game
## loader or button. Hero/NPC work is left for its own stage; a camera
## marker moves through the environment.

const TILE := 64
const WORLD := Rect2(-1388, -1361, 2776, 2722)
const ORIG_SCALE := 2.0
const ORIG_W := 1388.0
const ORIG_H := 1361.0
var FONT := preload("res://assets/font-fa.ttf")
const ICON_FONT := preload("res://assets/font-icon.ttf")
const GROUND_SHADER := preload("res://shaders/ash_ground.gdshader")

# Exact original-game pieces: id, Persian name, box in the original
# 1388x1361 city plate (same table as the main game), entrance fraction.
const BUILDINGS := [
	["guild", "تالار صنف", Rect2(315, 175, 260, 215), 0.50],
	["pvp", "تالار نبرد", Rect2(880, 170, 255, 220), 0.50],
	["smith", "آهنگری", Rect2(175, 330, 215, 175), 0.50],
	["inn", "مهمانخانه", Rect2(205, 500, 200, 195), 0.50],
	["alch", "کیمیاگری", Rect2(785, 405, 205, 210), 0.50],
	["ench", "برج افسون", Rect2(985, 355, 103, 260), 0.50],
	["temple", "معبد آتش", Rect2(930, 555, 158, 170), 0.50],
	["clinic", "درمانگاه", Rect2(360, 730, 215, 200), 0.50],
	["stable", "اصطبل", Rect2(205, 870, 230, 175), 0.50],
	["guard", "نگهبانی", Rect2(740, 870, 165, 180), 0.50],
	["market", "بازار رن", Rect2(835, 675, 205, 225), 0.50],
]
const ORIG_PIECES := [
	["fountain", Rect2(570, 540, 250, 210)],
]
const CLASSES := ["gunner", "warrior", "ranger", "wizard", "assassin",
	"paladin", "priest", "shaman", "summoner", "monk"]
const CLASS_FA := ["تفنگ‌دار", "جنگجو", "کماندار", "جادوگر", "قاتل",
	"پالادین", "کشیش", "شمن", "احضارگر", "راهب"]

var hero: CharacterBody2D
var hero_sprite: Sprite2D
var hero_label: Label
var walk_phase := 0.0
var joy_vector := Vector2.ZERO
var joy_knob: Button
var joy_touch_id := -1
var npcs: Array = []
var time := 0.0
var hud_root: Control
var orbs: Array = []
var status_label: Label
var status_panel: Panel
var minimap_center := Vector2.ZERO
var minimap_radius := 0.0
var minimap_hero: Button
var bridge: Node
var hud_layer: CanvasLayer
var login_panel: PanelContainer
var email_edit: LineEdit
var pass_edit: LineEdit
var name_edit: LineEdit
var class_pick: OptionButton
var save_timer := 0.0
var dirty_pos := false
var building_sprites: Array = []
var transitioning := false
var entered_city := false

func _tex(name: String) -> Texture2D:
	return load("res://assets/sprites/" + name + ".png")

func _ready() -> void:
	y_sort_enabled = true
	# font-fa (Noto Sans Arabic) has no Latin glyphs: hero names like
	# "Eron" rendered as empty squares. DejaVu fallback covers Latin.
	(FONT as FontFile).fallbacks = [ICON_FONT]
	# ETRANOM dark-fantasy identity over the Astria layout: dusky ash sky,
	# deep blue roofs, warm fire/window light against the dark.
	var mood := CanvasModulate.new()
	mood.color = Color(0.72, 0.74, 0.82)
	add_child(mood)
	_build_ground()
	for b in BUILDINGS:
		_build_building(b)
	for pc in ORIG_PIECES:
		_build_original_piece(pc)
	_build_pixel_detail()
	_build_living()
	_build_hero()
	_build_hud()
	get_viewport().size_changed.connect(_layout_hud)
	_layout_hud()
	bridge = preload("res://scripts/supabase_bridge.gd").new()
	bridge.name = "SupabaseBridge"
	add_child(bridge)
	bridge.auth_done.connect(_on_auth_done)
	bridge.hero_loaded.connect(_on_hero_loaded)
	bridge.save_done.connect(func(ok: bool, msg: String) -> void:
		if ok:
			dirty_pos = false
		_set_status(msg))
	_build_city_npcs()
	_build_login(hud_layer)
	_refresh_orbs()
	_set_status("شهر خاکستر، نسخهٔ ۱۵۵۷")
	if OS.has_environment("ETRANOM_MOVE_TEST"):
		var start_pos := hero.position
		joy_vector = Vector2.RIGHT
		await get_tree().create_timer(1.0).timeout
		print("MOVE_TEST start=", start_pos, " end=", hero.position,
			" dist=", hero.position.distance_to(start_pos))
		get_tree().quit()
		return
	if OS.has_environment("ETRANOM_BENCH"):
		var ready_ms := Time.get_ticks_msec()
		await get_tree().create_timer(5.0).timeout
		print("BENCH fps=", Engine.get_frames_per_second(),
			" ready_ms=", ready_ms, " nodes=", get_tree().get_node_count())
		get_tree().quit()
		return
	if OS.has_environment("ETRANOM_SHOT_POS"):
		var parts := OS.get_environment("ETRANOM_SHOT_POS").split(",")
		if parts.size() == 2:
			hero.position = Vector2(float(parts[0]), float(parts[1]))
	if OS.has_environment("ETRANOM_SHOT"):
		hero_label.text = "Eron • سطح ۱"
		_set_status("ذخیره شد")
		await get_tree().create_timer(1.2).timeout
		var img := get_viewport().get_texture().get_image()
		img.save_png(OS.get_environment("ETRANOM_SHOT"))
		get_tree().quit()
		return
	# Godot on the main game (Eron 20:18): same account/save, no stuck login.
	# Entry order (Eron): unified load complete first (engine+pack+city
	# built above), then auto-login with stored session or login form,
	# then straight into the city. Never back to an old form.
	_set_status("بارگذاری یکپارچهٔ بازی کامل شد؛ در حال ورود…")
	if bridge.has_live_session() or bridge.refresh_token != "":
		bridge.load_hero()
	else:
		_show_login("با حساب بازی خودت وارد شو؛ همان قهرمان و ذخیره.")

# ---------- ground: seamless world-space pixel shader ----------
# One continuous ground surface whose pattern is computed from world
# position: no tile rectangles, no hard cobble-patch edges, no purple
# fringe. Plaza, roads, building paths and the stream feather into
# grass through worn dirt bands. Every prop/detail above it remains a
# separate entity.
func _orig_pos(box: Rect2) -> Vector2:
	# original plate coords -> world coords, exact same layout
	return Vector2((box.position.x + box.size.x / 2.0 - ORIG_W / 2.0) * ORIG_SCALE,
		(box.end.y - ORIG_H / 2.0) * ORIG_SCALE)

func _build_ground() -> void:
	# Exact original sky/ground colours: main game bg #79b84a with the
	# original building-empty ground plate, edge-stretched beyond.
	var sky := Polygon2D.new()
	sky.name = "OriginalSky"
	sky.z_index = -110
	sky.color = Color(0.16, 0.24, 0.20)
	var r := Rect2(-4200, -3200, 8400, 6400)
	sky.polygon = PackedVector2Array([r.position, Vector2(r.end.x, r.position.y), r.end, Vector2(r.position.x, r.end.y)])
	add_child(sky)
	# Crop the plate's gold frame (the visible background seam) and
	# mirror the ground outward, darkened, so no hard edge ever shows.
	var atlas := AtlasTexture.new()
	atlas.atlas = load("res://assets/original/ground.png")
	atlas.region = Rect2(30, 30, ORIG_W - 60, ORIG_H - 60)
	var gw := ORIG_W * ORIG_SCALE
	var gh := ORIG_H * ORIG_SCALE
	for tx in [-1, 0, 1]:
		for ty in [-1, 0, 1]:
			var ground := Sprite2D.new()
			ground.name = "OriginalGround"
			ground.texture = atlas
			ground.scale = Vector2(ORIG_SCALE * (1 if tx % 2 == 0 else -1),
				ORIG_SCALE * (1 if ty % 2 == 0 else -1))
			ground.position = Vector2(tx * (gw - 6), ty * (gh - 6))
			ground.z_index = -100
			ground.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
			add_child(ground)

# ---------- entrance steps: bevelled stone at every door ----------
func _build_paths() -> void:
	for b in BUILDINGS:
		var door: Vector2 = (b[2] as Vector2) + Vector2(0, 34)
		for st in 3:
			var sw := 150.0 - st * 26.0
			var sy := door.y + 44.0 - st * 15.0
			var step := Polygon2D.new()
			step.z_index = -90
			step.polygon = PackedVector2Array([Vector2(door.x - sw / 2, sy),
				Vector2(door.x + sw / 2, sy), Vector2(door.x + sw / 2 - 7, sy + 11),
				Vector2(door.x - sw / 2 + 7, sy + 11)])
			step.color = Color(0.40 + st * 0.05, 0.36 + st * 0.045, 0.31 + st * 0.04)
			add_child(step)
			var lip := Line2D.new()
			lip.z_index = -89
			lip.width = 3.0
			lip.default_color = Color(0.72, 0.64, 0.50, 0.9)
			lip.add_point(Vector2(door.x - sw / 2 + 4, sy + 1.5))
			lip.add_point(Vector2(door.x + sw / 2 - 4, sy + 1.5))
			add_child(lip)

# ---------- perimeter: city wall fences + gates on four roads ----------
func _build_perimeter() -> void:
	for x in range(-1560, 1561, 260):
		if absf(x) > 200:
			_detail_sprite("fence", Vector2(x, -1005), 270, 0, 128)
			_detail_sprite("fence", Vector2(x, 1005), 270, 0, 128)
	for y in range(-780, 781, 260):
		if absf(y) > 200:
			var fl := _detail_sprite("fence", Vector2(-1645, y), 270, 0, 128)
			fl.rotation = PI / 2
			var fr := _detail_sprite("fence", Vector2(1645, y), 270, 0, 128)
			fr.rotation = PI / 2
	_detail_sprite("gate", Vector2(0, 1010), 520, 0, 200)
	var gl := _detail_sprite("gate", Vector2(-1650, 0), 520, 0, 200)
	gl.rotation = PI / 2
	var gr := _detail_sprite("gate", Vector2(1650, 0), 520, 0, 200)
	gr.rotation = -PI / 2

func _shadow(parent: Node, w: float) -> void:
	var s := Polygon2D.new()
	s.polygon = PackedVector2Array([Vector2(-w, 0), Vector2(w, 0),
		Vector2(w * 0.78, 13), Vector2(-w * 0.78, 13)])
	s.color = Color(0, 0, 0, 0.38)
	s.z_index = -1
	parent.add_child(s)

func _label(parent: Node, text: String, pos: Vector2, size := 21) -> Label:
	var l := Label.new()
	l.text = text
	l.position = pos
	l.add_theme_font_override("font", FONT)
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", Color(0.97, 0.93, 0.85))
	l.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	l.add_theme_constant_override("shadow_offset_x", 2)
	l.add_theme_constant_override("shadow_offset_y", 2)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.clip_text = false
	var tw := FONT.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, size).x + 40.0
	l.size = Vector2(maxf(tw, 96.0), 36)
	l.position = pos - Vector2(l.size.x / 2.0, 18)
	var plaque := StyleBoxFlat.new()
	plaque.bg_color = Color(0.05, 0.04, 0.09, 0.82)
	plaque.set_corner_radius_all(12)
	plaque.border_color = Color(0.85, 0.66, 0.30, 0.9)
	plaque.set_border_width_all(2)
	plaque.set_content_margin_all(4)
	l.add_theme_stylebox_override("normal", plaque)
	parent.add_child(l)
	return l

func _sprite(parent: Node, name: String, width: float) -> Sprite2D:
	var sp := Sprite2D.new()
	sp.texture = _tex(name)
	var tex_w := float(sp.texture.get_width())
	var s := width / tex_w
	sp.scale = Vector2(s, s)
	sp.offset = Vector2(0, -float(sp.texture.get_height()) / 2.0)
	parent.add_child(sp)
	return sp

func _solid(parent: Node, rect: Rect2) -> void:
	var body := StaticBody2D.new()
	parent.add_child(body)
	var shape := CollisionShape2D.new()
	var rs := RectangleShape2D.new()
	rs.size = rect.size
	shape.shape = rs
	shape.position = rect.get_center()
	body.add_child(shape)

# ---------- buildings: designed piece, exact collision, open entrance ----------
func _build_building(b: Array) -> void:
	var box: Rect2 = b[2]
	var root := Node2D.new()
	root.name = "Building_" + str(b[0])
	root.position = _orig_pos(box)
	add_child(root)
	var sp := Sprite2D.new()
	sp.texture = load("res://assets/original/" + str(b[0]) + ".png")
	sp.scale = Vector2(ORIG_SCALE, ORIG_SCALE)
	sp.offset = Vector2(float(sp.texture.get_width()) / 2.0 - box.size.x / 2.0,
		float(sp.texture.get_height()) / 2.0 - box.size.y)
	sp.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	root.add_child(sp)
	building_sprites.append({"sprite": sp, "root": root, "box": box})
	# exact original body collision (inside piece, entrance lane open)
	var bw := box.size.x * ORIG_SCALE * 0.80
	var bh := box.size.y * ORIG_SCALE * 0.78
	var ex := (float(b[3]) - 0.5) * box.size.x * ORIG_SCALE
	_solid(root, Rect2(-bw / 2, -bh, maxf(10.0, bw / 2 + ex - 46), bh - 8))
	_solid(root, Rect2(ex + 46, -bh, maxf(10.0, bw / 2 - ex - 46), bh - 8))
	_solid(root, Rect2(ex - 46, -bh, 92, bh * 0.88))
	_shadow(root, bw * 0.46)
	var bl := _label(root, str(b[1]), Vector2(clampf(-root.position.x * 0.18, -90.0, 90.0), 26), 21)
	bl.z_index = 60

func _build_original_piece(pc: Array) -> void:
	var box: Rect2 = pc[1]
	var root := Node2D.new()
	root.name = "Original_" + str(pc[0])
	root.position = _orig_pos(box)
	add_child(root)
	var sp := Sprite2D.new()
	sp.texture = load("res://assets/original/" + str(pc[0]) + ".png")
	sp.scale = Vector2(ORIG_SCALE, ORIG_SCALE)
	sp.offset = Vector2(float(sp.texture.get_width()) / 2.0 - box.size.x / 2.0,
		float(sp.texture.get_height()) / 2.0 - box.size.y)
	sp.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	root.add_child(sp)
	if str(pc[0]) == "fountain":
		_solid(root, Rect2(-190, -70, 380, 62))
	if str(pc[0]) in ["pinktree", "greentree", "banner", "ship", "lamp"]:
		sway_nodes.append({"node": root, "base": root.position, "kind": str(pc[0]), "phase": randf() * TAU})

func _build_fountain() -> void:
	var root := Node2D.new()
	root.name = "Fountain"
	root.position = Vector2(0, 63)
	add_child(root)
	_shadow(root, 215)
	_sprite(root, "fountain", 430)
	_solid(root, Rect2(-180, -58, 360, 66))

func _build_props() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 4242
	var kinds := [["tree", 300.0, 34.0], ["lamp", 62.0, 16.0], ["crate", 92.0, 40.0],
		["barrel", 66.0, 30.0], ["stall", 250.0, 105.0], ["brazier", 104.0, 42.0],
		["bench", 150.0, 62.0], ["sign", 84.0, 14.0]]
	var placed := 0
	var guard := 0
	while placed < 52 and guard < 600:
		guard += 1
		var pos := Vector2(rng.randf_range(WORLD.position.x + 120, WORLD.end.x - 120),
			rng.randf_range(WORLD.position.y + 120, WORLD.end.y - 80))
		if pos.length() < 540.0 or absf(pos.y) < 130.0 or absf(pos.x) < 130.0:
			continue
		var blocked := false
		for b in BUILDINGS:
			if pos.distance_to(_orig_pos(b[2])) < 330.0 or pos.distance_to(_orig_pos(b[2]) + Vector2(0, 58)) < 190.0:
				blocked = true
				break
		if blocked:
			continue
		var k: Array = kinds[placed % kinds.size()]
		var root := Node2D.new()
		root.position = pos
		add_child(root)
		_shadow(root, float(k[2]) * 1.15)
		_sprite(root, str(k[0]), float(k[1]))
		_solid(root, Rect2(-float(k[2]), -26, float(k[2]) * 2, 30))
		placed += 1


# ---------- city detail: every piece its own entity ----------
func _detail_sprite(name: String, pos: Vector2, width: float, z := 0, solid_w := 0.0) -> Node2D:
	var root := Node2D.new()
	root.position = pos
	root.z_index = z
	add_child(root)
	if solid_w > 0.0:
		_shadow(root, solid_w * 1.1)
	_sprite(root, name, width)
	if solid_w > 0.0:
		_solid(root, Rect2(-solid_w, -86, solid_w * 2, 92))
	return root

func _build_detail() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 9911
	# grass, pebbles, bushes, flowers scattered off the roads
	var kinds := [["grass", 150.0], ["pebbles", 105.0], ["bush", 165.0], ["flowers", 150.0]]
	var placed := 0
	var guard := 0
	while placed < 110 and guard < 900:
		guard += 1
		var pos := Vector2(rng.randf_range(WORLD.position.x + 70, WORLD.end.x - 70),
			rng.randf_range(WORLD.position.y + 90, WORLD.end.y - 50))
		if pos.length() < 500.0 or absf(pos.y) < 125.0 or absf(pos.x) < 125.0:
			continue
		var blocked := false
		for b in BUILDINGS:
			if pos.distance_to(_orig_pos(b[2])) < 300.0:
				blocked = true
				break
		if blocked:
			continue
		var k: Array = kinds[placed % kinds.size()]
		var d := _detail_sprite(str(k[0]), pos, float(k[1]) * rng.randf_range(0.8, 1.25))
		if rng.randf() < 0.5:
			d.scale.x = -1.0
		placed += 1
	# north city gate on the north road, fences, carts, bridge over the stream
	_detail_sprite("cart", Vector2(-430, 190), 265, 0, 105)
	_detail_sprite("cart", Vector2(520, -210), 240, 0, 95)

var birds: Array = []
var sway_nodes: Array = []
var butterflies: Array = []
var lamp_lights: Array = []

func _glow_texture() -> GradientTexture2D:
	var g := Gradient.new()
	g.set_color(0, Color(1, 0.72, 0.38, 0.85))
	g.set_color(1, Color(1, 0.72, 0.38, 0.0))
	var t := GradientTexture2D.new()
	t.gradient = g
	t.fill = GradientTexture2D.FILL_RADIAL
	t.fill_from = Vector2(0.5, 0.5)
	t.fill_to = Vector2(1.0, 0.5)
	t.width = 256
	t.height = 256
	return t

func _build_living() -> void:
	# fountain water spray
	var spray := CPUParticles2D.new()
	spray.position = Vector2(2, -60)
	spray.amount = 90
	spray.lifetime = 1.15
	spray.direction = Vector2(0, -1)
	spray.spread = 26.0
	spray.initial_velocity_min = 120.0
	spray.initial_velocity_max = 190.0
	spray.gravity = Vector2(0, 330)
	spray.scale_amount_min = 2.0
	spray.scale_amount_max = 4.0
	spray.color = Color(0.55, 0.92, 0.95, 0.85)
	add_child(spray)
	# drifting ash over the whole city
	var ash := CPUParticles2D.new()
	ash.amount = 130
	ash.lifetime = 7.0
	ash.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE
	ash.emission_rect_extents = Vector2(1500, 900)
	ash.direction = Vector2(0.35, 1)
	ash.spread = 18.0
	ash.initial_velocity_min = 14.0
	ash.initial_velocity_max = 34.0
	ash.gravity = Vector2(0, 6)
	ash.scale_amount_min = 1.4
	ash.scale_amount_max = 3.0
	ash.color = Color(0.85, 0.82, 0.78, 0.5)
	ash.z_index = 6
	add_child(ash)
	# warm lamp/brazier glow
	var glow := _glow_texture()
	for pos in [Vector2(-430, 60), Vector2(430, 60), Vector2(-430, -330),
			Vector2(430, -330), Vector2(0, 560), Vector2(-980, -120), Vector2(980, -120)]:
		var light := PointLight2D.new()
		light.position = pos + Vector2(0, -95)
		light.texture = glow
		light.energy = 0.95
		light.texture_scale = 1.5
		add_child(light)
		lamp_lights.append(light)
	# pink petals + leaves drifting in the wind over the whole city
	var petals := CPUParticles2D.new()
	petals.amount = 220
	petals.lifetime = 9.0
	petals.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE
	petals.emission_rect_extents = Vector2(1350, 760)
	petals.direction = Vector2(0.8, 0.45)
	petals.spread = 32.0
	petals.initial_velocity_min = 22.0
	petals.initial_velocity_max = 58.0
	petals.gravity = Vector2(6, 14)
	petals.scale_amount_min = 2.0
	petals.scale_amount_max = 4.5
	petals.color = Color(1.0, 0.72, 0.86, 0.85)
	petals.z_index = 7
	add_child(petals)
	# chimney smoke over the smithy
	var smoke := CPUParticles2D.new()
	smoke.position = Vector2(-1010, -120)
	smoke.amount = 60
	smoke.lifetime = 4.5
	smoke.direction = Vector2(0.25, -1)
	smoke.spread = 14.0
	smoke.initial_velocity_min = 34.0
	smoke.initial_velocity_max = 62.0
	smoke.gravity = Vector2(8, -18)
	smoke.scale_amount_min = 5.0
	smoke.scale_amount_max = 11.0
	smoke.color = Color(0.92, 0.92, 0.95, 0.35)
	smoke.z_index = 8
	add_child(smoke)
	# water sparkles on river + fountain
	for wp in [Vector2(-900, 120), Vector2(900, 120), Vector2(-900, -260), Vector2(900, -260), Vector2(0, -60), Vector2(1150, 690)]:
		var spark := CPUParticles2D.new()
		spark.position = wp
		spark.amount = 36
		spark.lifetime = 1.6
		spark.emission_shape = CPUParticles2D.EMISSION_SHAPE_RECTANGLE
		spark.emission_rect_extents = Vector2(150, 70)
		spark.direction = Vector2(0.4, 0.2)
		spark.spread = 40.0
		spark.initial_velocity_min = 8.0
		spark.initial_velocity_max = 26.0
		spark.gravity = Vector2.ZERO
		spark.scale_amount_min = 1.6
		spark.scale_amount_max = 3.4
		spark.color = Color(0.75, 0.95, 1.0, 0.9)
		spark.z_index = -65
		add_child(spark)
	# butterflies over flower beds
	for i in 7:
		var bf := Node2D.new()
		bf.z_index = 9
		var c1 := Polygon2D.new()
		c1.polygon = PackedVector2Array([Vector2(0, 0), Vector2(-11, -7), Vector2(-3, 4)])
		c1.color = Color(1.0, 0.62, 0.82, 0.95)
		bf.add_child(c1)
		var c2 := Polygon2D.new()
		c2.polygon = PackedVector2Array([Vector2(0, 0), Vector2(11, -7), Vector2(3, 4)])
		c2.color = Color(0.62, 0.82, 1.0, 0.95)
		bf.add_child(c2)
		add_child(bf)
		butterflies.append({"node": bf, "wl": c1, "wr": c2, "phase": randf() * TAU, "cx": randf_range(-900.0, 900.0), "cy": randf_range(-420.0, 420.0)})
	# birds circling the plaza
	for i in 5:
		var bird := Node2D.new()
		bird.z_index = 10
		var wing_l := Polygon2D.new()
		wing_l.polygon = PackedVector2Array([Vector2(0, 0), Vector2(-17, -6), Vector2(-4, 3)])
		wing_l.color = Color(0.08, 0.08, 0.11, 0.9)
		bird.add_child(wing_l)
		var wing_r := Polygon2D.new()
		wing_r.polygon = PackedVector2Array([Vector2(0, 0), Vector2(17, -6), Vector2(4, 3)])
		wing_r.color = Color(0.08, 0.08, 0.11, 0.9)
		bird.add_child(wing_r)
		add_child(bird)
		birds.append({"node": bird, "wl": wing_l, "wr": wing_r,
			"phase": randf() * TAU, "radius": randf_range(520.0, 980.0),
			"speed": randf_range(0.05, 0.09)})

# ---------- camera marker (hero/NPC stage comes later) ----------
func _build_hero() -> void:
	hero = CharacterBody2D.new()
	hero.name = "Hero"
	hero.position = Vector2(0, 260)
	add_child(hero)
	var shape := CollisionShape2D.new()
	var cs := CircleShape2D.new()
	cs.radius = 21.0
	shape.shape = cs
	shape.position = Vector2(0, -8)
	hero.add_child(shape)
	_shadow(hero, 46)
	hero_sprite = _sprite(hero, "hero", 132)
	var h := float(hero_sprite.texture.get_height()) * hero_sprite.scale.y
	hero_label = _label(hero, "قهرمان", Vector2(0, -h - 36), 20)
	var cam := Camera2D.new()
	cam.position_smoothing_enabled = true
	cam.position_smoothing_speed = 6.0
	cam.zoom = Vector2(0.92, 0.92)
	if OS.has_environment("ETRANOM_SHOT_ZOOM"):
		var z := float(OS.get_environment("ETRANOM_SHOT_ZOOM"))
		cam.zoom = Vector2(z, z)
	hero.add_child(cam)
	cam.make_current()

# ---------- HUD: three exact phone modes, separate circular buttons ----------
func _round(parent: Control, center: Vector2, radius: float, color: Color, text: String) -> Button:
	var btn := Button.new()
	btn.position = center - Vector2(radius, radius)
	btn.size = Vector2(radius * 2, radius * 2)
	btn.text = text
	btn.add_theme_font_override("font", ICON_FONT)
	btn.add_theme_font_size_override("font_size", int(radius * 0.72))
	btn.add_theme_color_override("font_color", Color(0.98, 0.94, 0.86))
	var sb := StyleBoxFlat.new()
	sb.bg_color = color
	sb.set_corner_radius_all(int(radius))
	sb.border_color = Color(0.85, 0.66, 0.30)
	sb.set_border_width_all(3)
	sb.shadow_color = Color(0, 0, 0, 0.55)
	sb.shadow_size = 5
	btn.add_theme_stylebox_override("normal", sb)
	btn.add_theme_stylebox_override("hover", sb)
	btn.add_theme_stylebox_override("pressed", sb)
	parent.add_child(btn)
	return btn

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	hud_layer = layer
	add_child(layer)
	hud_root = Control.new()
	hud_root.set_anchors_preset(Control.PRESET_FULL_RECT)
	hud_root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(hud_root)
	status_panel = Panel.new()
	var panel_sb := StyleBoxFlat.new()
	panel_sb.bg_color = Color(0.045, 0.04, 0.075, 0.90)
	panel_sb.set_corner_radius_all(16)
	panel_sb.border_color = Color(0.85, 0.66, 0.30, 0.95)
	panel_sb.set_border_width_all(2)
	panel_sb.shadow_color = Color(0, 0, 0, 0.65)
	panel_sb.shadow_size = 6
	status_panel.add_theme_stylebox_override("panel", panel_sb)
	status_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hud_root.add_child(status_panel)
	status_label = Label.new()
	status_label.add_theme_font_override("font", FONT)
	status_label.add_theme_font_size_override("font_size", 20)
	status_label.add_theme_color_override("font_color", Color(1, 0.96, 0.86))
	status_label.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	status_label.add_theme_constant_override("shadow_offset_x", 2)
	status_label.add_theme_constant_override("shadow_offset_y", 2)
	status_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	hud_root.add_child(status_label)

func _hud_mode(vp: Vector2) -> String:
	if vp.y > vp.x:
		return "portrait"
	if OS.has_feature("web"):
		var fs = JavaScriptBridge.eval("!!document.fullscreenElement")
		if fs == true:
			return "landfull"
	return "landbar"

func _layout_hud() -> void:
	if hud_root == null:
		return
	for child in hud_root.get_children():
		if child != status_label and child != status_panel:
			child.queue_free()
	orbs.clear()
	var vp := get_viewport_rect().size
	var mode := _hud_mode(vp)
	var u := clampf(minf(vp.x, vp.y) * 0.060, 26.0, 36.0)
	if mode == "portrait":
		u = clampf(vp.x * 0.080, 28.0, 38.0)
	# orbs top-left, values from the real hero
	var orb_colors := [Color(0.78, 0.16, 0.16, 0.94), Color(0.16, 0.42, 0.82, 0.94),
		Color(0.18, 0.66, 0.30, 0.94)]
	var orb_names := ["جان", "انرژی", "استقامت"]
	for i in 3:
		var orb := _round(hud_root, Vector2(u + 10 + i * (u * 2 + 8), u + 10), u * 0.82,
			orb_colors[i], orb_names[i])
		orb.add_theme_font_override("font", FONT)
		orb.add_theme_font_size_override("font_size", maxi(11, int(u * 0.28)))
		orb.clip_text = false
		orbs.append(orb)
	_refresh_orbs()
	# minimap top-right: real city map, building dots + fountain + hero
	minimap_center = Vector2(vp.x - u * 1.55, u * 1.55)
	minimap_radius = u * 1.18
	_round(hud_root, minimap_center, minimap_radius,
		Color(0.08, 0.16, 0.11, 0.94), "")
	for b in BUILDINGS:
		var bp: Vector2 = _orig_pos(b[2])
		var mp := minimap_center + Vector2(bp.x / 1400.0, bp.y / 800.0) * minimap_radius * 0.80
		var dot := _round(hud_root, mp, maxi(3, int(u * 0.10)),
			Color(0.92, 0.68, 0.30, 0.98), "")
		dot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var fountain_dot := _round(hud_root, minimap_center, maxi(4, int(u * 0.13)),
		Color(0.45, 0.85, 0.95, 0.98), "")
	fountain_dot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	minimap_hero = _round(hud_root, minimap_center, maxi(5, int(u * 0.16)),
		Color(1.0, 0.92, 0.45, 1.0), "")
	minimap_hero.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var title_panel := Panel.new()
	var title_w := minf(236.0, vp.x - 32.0)
	var title_y := u * 2.0 + 16.0 if mode == "portrait" else 8.0
	title_panel.position = Vector2(vp.x / 2 - title_w / 2, title_y)
	title_panel.size = Vector2(title_w, 70)
	title_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var title_sb := StyleBoxFlat.new()
	title_sb.bg_color = Color(0.045, 0.04, 0.075, 0.90)
	title_sb.set_corner_radius_all(18)
	title_sb.border_color = Color(0.85, 0.66, 0.30, 0.95)
	title_sb.set_border_width_all(2)
	title_sb.shadow_color = Color(0, 0, 0, 0.65)
	title_sb.shadow_size = 6
	title_panel.add_theme_stylebox_override("panel", title_sb)
	hud_root.add_child(title_panel)
	var place := Label.new()
	place.text = "شهر خاکستر"
	place.add_theme_font_override("font", FONT)
	place.add_theme_font_size_override("font_size", 24)
	place.add_theme_color_override("font_color", Color(1, 0.96, 0.86))
	place.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	place.add_theme_constant_override("shadow_offset_x", 2)
	place.add_theme_constant_override("shadow_offset_y", 2)
	place.size = Vector2(title_w, 36)
	place.position = Vector2(vp.x / 2 - title_w / 2, title_y + 4)
	place.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	hud_root.add_child(place)
	var version := Label.new()
	version.text = "نسخهٔ ۱۵۵۷"
	version.add_theme_font_override("font", FONT)
	version.add_theme_font_size_override("font_size", 19)
	version.add_theme_color_override("font_color", Color(1, 0.88, 0.58))
	version.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	version.add_theme_constant_override("shadow_offset_x", 2)
	version.add_theme_constant_override("shadow_offset_y", 2)
	version.size = Vector2(title_w, 30)
	version.position = Vector2(vp.x / 2 - title_w / 2, title_y + 36)
	version.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	hud_root.add_child(version)
	# joystick bottom-left
	var joy_c := Vector2(u * 2.1, vp.y - u * 2.1)
	var joy_base := _round(hud_root, joy_c, u * 1.62, Color(0.08, 0.08, 0.11, 0.55), "")
	joy_base.mouse_filter = Control.MOUSE_FILTER_IGNORE
	joy_knob = _round(hud_root, joy_c + joy_vector * u * 0.95, u * 0.72,
		Color(0.85, 0.66, 0.30, 0.92), "")
	joy_knob.mouse_filter = Control.MOUSE_FILTER_IGNORE
	# attack largest at the right thumb, skills in an exact arc, smalls outside
	var atk_c := Vector2(vp.x - u * 1.62, vp.y - u * 1.62)
	_round(hud_root, atk_c, u * 1.10, Color(0.30, 0.19, 0.07, 0.96), "⚔")
	var skills := ["✦", "☄", "♞", "♜"]
	for i in 4:
		var ang := deg_to_rad(180.0 - i * 30.0)
		_round(hud_root, atk_c + Vector2(cos(ang), -sin(ang)) * u * 2.42,
			u * 0.74, Color(0.13, 0.20, 0.36, 0.95), skills[i])
	var smalls := [["معجون", "✚"], ["غذا", "●"], ["مرکب", "♞"], ["غلت", "↻"], ["خودکار", "⚔"]]
	for i in 5:
		var ang := deg_to_rad(180.0 - i * 22.5)
		var sc: Vector2 = atk_c + Vector2(cos(ang), -sin(ang)) * u * 3.52
		var sm := _round(hud_root, sc, u * 0.56, Color(0.15, 0.15, 0.20, 0.95), str(smalls[i][1]))
		sm.clip_text = false
		var sl := Label.new()
		sl.text = str(smalls[i][0])
		sl.add_theme_font_override("font", FONT)
		sl.add_theme_font_size_override("font_size", maxi(11, int(u * 0.32)))
		sl.add_theme_color_override("font_color", Color(1, 0.96, 0.86))
		sl.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
		sl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		sl.size = Vector2(u * 2.2, 22)
		sl.position = sc + Vector2(0, u * 0.62) - Vector2(u * 1.1, 11)
		sl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		hud_root.add_child(sl)
	var footer_w := minf(vp.x - 32.0, 560.0)
	status_panel.size = Vector2(footer_w, 42)
	status_panel.position = Vector2((vp.x - footer_w) / 2, vp.y - 52)
	status_label.size = Vector2(footer_w - 24, 34)
	status_label.position = Vector2((vp.x - footer_w) / 2 + 12, vp.y - 48)
	hud_root.move_child(status_panel, hud_root.get_child_count() - 1)
	hud_root.move_child(status_label, hud_root.get_child_count() - 1)

func _refresh_orbs() -> void:
	if orbs.size() >= 3:
		var hp := 108
		var en := 72
		var st := 100
		if bridge and not bridge.hero.is_empty():
			hp = int(bridge.hero.get("hp", hp))
			en = int(bridge.hero.get("energy", en))
			st = int(bridge.hero.get("stamina", st))
		orbs[0].text = "جان\n" + str(hp)
		orbs[1].text = "انرژی\n" + str(en)
		orbs[2].text = "استقامت\n" + str(st)

var status_tween: Tween
func _set_status(msg: String) -> void:
	if status_label:
		status_label.text = msg
		status_label.visible = true
		status_panel.visible = true
		status_label.modulate.a = 1.0
		status_panel.modulate.a = 1.0
		if status_tween and status_tween.is_valid():
			status_tween.kill()
		# transient messages (saved etc.) fade away on their own
		status_tween = create_tween()
		status_tween.tween_interval(2.6)
		status_tween.tween_callback(func() -> void:
			if login_panel and login_panel.visible:
				return
			var tw := create_tween()
			tw.set_parallel(true)
			tw.tween_property(status_label, "modulate:a", 0.0, 0.8)
			tw.tween_property(status_panel, "modulate:a", 0.0, 0.8)
			tw.chain().tween_callback(func() -> void:
				status_label.visible = false
				status_panel.visible = false))

# ---------- input + living animation ----------
func _input(event: InputEvent) -> void:
	var vp := get_viewport_rect().size
	var u := clampf(minf(vp.x, vp.y) * 0.060, 26.0, 36.0)
	if vp.y > vp.x:
		u = clampf(vp.x * 0.080, 28.0, 38.0)
	var base_center := Vector2(u * 2.1, vp.y - u * 2.1)
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed and t.position.distance_to(base_center) < u * 2.1:
			joy_touch_id = t.index
			_joy_set(t.position, base_center, u)
		elif not t.pressed and t.index == joy_touch_id:
			joy_touch_id = -1
			joy_vector = Vector2.ZERO
	elif event is InputEventScreenDrag and (event as InputEventScreenDrag).index == joy_touch_id:
		_joy_set((event as InputEventScreenDrag).position, base_center, u)
	elif event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		if mb.button_index == MOUSE_BUTTON_LEFT:
			if mb.pressed and mb.position.distance_to(base_center) < u * 2.1:
				joy_touch_id = 999
				_joy_set(mb.position, base_center, u)
			elif not mb.pressed and joy_touch_id == 999:
				joy_touch_id = -1
				joy_vector = Vector2.ZERO
	elif event is InputEventMouseMotion and joy_touch_id == 999:
		_joy_set((event as InputEventMouseMotion).position, base_center, u)

var last_joy_dir := Vector2.UP
func _joy_set(pos: Vector2, base_center: Vector2, u: float) -> void:
	var d := pos - base_center
	if d.length() < u * 0.34:
		joy_vector = Vector2.ZERO
		return
	joy_vector = d.limit_length(u * 1.3) / (u * 1.3)
	if joy_vector.length() < 0.35:
		joy_vector = joy_vector.normalized() * 0.35
	last_joy_dir = joy_vector.normalized()

func _physics_process(delta: float) -> void:
	time += delta
	var input_vec := joy_vector
	if input_vec == Vector2.ZERO:
		input_vec = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	var before := hero.position
	hero.velocity = input_vec * 340.0
	hero.move_and_slide()
	if hero.position.distance_to(before) > 0.5:
		dirty_pos = true
	save_timer += delta
	if dirty_pos and save_timer > 5.0 and bridge and not bridge.hero.is_empty():
		save_timer = 0.0
		bridge.write_save(hero.position)
	hero.position.x = clampf(hero.position.x, WORLD.position.x + 40, WORLD.end.x - 40)
	hero.position.y = clampf(hero.position.y, WORLD.position.y + 40, WORLD.end.y - 40)
	if entered_city and not transitioning:
		_check_natural_exit()
	# walk cycle on the whole designed body: bob, sway, lean, flip by direction
	if input_vec.length() > 0.05:
		walk_phase += delta * 10.5
		hero_sprite.position.y = -absf(sin(walk_phase)) * 7.0
		hero_sprite.rotation = sin(walk_phase) * 0.045
		if input_vec.x != 0.0:
			hero_sprite.scale.x = absf(hero_sprite.scale.x) * signf(input_vec.x)
	else:
		hero_sprite.position.y = 0.0
		hero_sprite.rotation = lerpf(hero_sprite.rotation, 0.0, delta * 8.0)
	# minimap hero dot follows the camera marker
	if minimap_hero and minimap_radius > 0.0:
		var hp := minimap_center + Vector2(hero.position.x / 1700.0,
			hero.position.y / 1050.0) * minimap_radius * 0.80
		var hr := minimap_hero.size.x / 2.0
		minimap_hero.position = hp - Vector2(hr, hr)
	# joystick knob follows
	if joy_knob:
		var vp := get_viewport_rect().size
		var u := clampf(minf(vp.x, vp.y) * 0.072, 30.0, 44.0)
		if vp.y > vp.x:
			u = clampf(vp.x * 0.096, 33.0, 44.0)
		joy_knob.position = Vector2(u * 2.1, vp.y - u * 2.1) + joy_vector * u * 0.95 \
			- Vector2(u * 0.72, u * 0.72)
	for npc in npcs:
		var nn: Node2D = npc["node"]
		var nph: float = float(npc["phase"])
		nn.position = (npc["base"] as Vector2) + Vector2(sin(time * 0.45 + nph) * float(npc["range"]), sin(time * 0.9 + nph) * 8.0)
		(npc["sprite"] as Sprite2D).position.y = -absf(sin(time * 5.0 + nph)) * 4.0
	for bd in birds:
		var a: float = time * float(bd["speed"]) + float(bd["phase"])
		var node: Node2D = bd["node"]
		node.position = Vector2(cos(a) * float(bd["radius"]),
			sin(a) * float(bd["radius"]) * 0.55 - 240.0)
		var flap := sin(time * 9.0 + float(bd["phase"])) * 0.55
		(bd["wl"] as Polygon2D).rotation = flap
		(bd["wr"] as Polygon2D).rotation = -flap
	for li in lamp_lights.size():
		(lamp_lights[li] as PointLight2D).energy = 0.92 + sin(time * 7.0 + li * 1.7) * 0.13
	for sw in sway_nodes:
		var n: Node2D = sw["node"]
		var ph: float = float(sw["phase"])
		match str(sw["kind"]):
			"ship":
				n.position = (sw["base"] as Vector2) + Vector2(sin(time * 0.7 + ph) * 7.0, sin(time * 1.1 + ph) * 5.0)
				n.rotation = sin(time * 0.9 + ph) * 0.018
			"banner":
				n.rotation = sin(time * 2.2 + ph) * 0.055
			"lamp":
				n.rotation = sin(time * 1.6 + ph) * 0.02
			_:
				n.rotation = sin(time * 1.3 + ph) * 0.022
				n.position = (sw["base"] as Vector2) + Vector2(sin(time * 0.9 + ph) * 2.5, 0)
	for bf in butterflies:
		var bp2: float = float(bf["phase"])
		(bf["node"] as Node2D).position = Vector2(float(bf["cx"]) + sin(time * 0.55 + bp2) * 190.0, float(bf["cy"]) + sin(time * 1.7 + bp2) * 55.0)
		var fl := sin(time * 14.0 + bp2) * 0.8
		(bf["wl"] as Polygon2D).rotation = fl
		(bf["wr"] as Polygon2D).rotation = -fl
	_animate_pixel_detail()

# ---------- pixel detail layer (Eron 18:54: more detail, more pixel) ----------
# Hundreds of separate small pixel entities: pebbles, grass blades, dry
# leaves, cracks, moss, ash piles, flowers, stone chips, planks, puddle
# sparkle, fountain ripples, flame tongues, chimney smoke, falling leaves.
# Sharp nearest-neighbour pixels, multi-layer shading, readable not cluttered.
var pixel_animated: Array = []

func _pixel_texture(rows: Array, palette: Dictionary) -> ImageTexture:
	var h := rows.size()
	var w := 0
	for r in rows:
		w = maxi(w, str(r).length())
	var img := Image.create(w, h, false, Image.FORMAT_RGBA8)
	for y in h:
		var row := str(rows[y])
		for x in row.length():
			var ch := row[x]
			if palette.has(ch):
				img.set_pixel(x, y, palette[ch])
	return ImageTexture.create_from_image(img)

func _pixel_sprite(tex: Texture2D, pos: Vector2, scale_px: float, z := -90) -> Sprite2D:
	var sp := Sprite2D.new()
	sp.texture = tex
	sp.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	sp.position = pos
	sp.scale = Vector2(scale_px, scale_px)
	sp.z_index = z
	add_child(sp)
	return sp

func _build_pixel_detail() -> void:
	var pebble := _pixel_texture([
		"..gg..", ".gGGg.", "gGWWGg", ".gGGg.", "..dd.."],
		{"g": Color(0.42, 0.40, 0.38), "G": Color(0.62, 0.59, 0.54),
		"W": Color(0.82, 0.79, 0.72), "d": Color(0.25, 0.23, 0.21)})
	var grass := _pixel_texture([
		".g..g..g.", ".g..g..g.", "gg.gG.gg.", "gG.gG.gG.", ".gGGGGGg.", "..ddddd.."],
		{"g": Color(0.24, 0.45, 0.20), "G": Color(0.42, 0.66, 0.28),
		"d": Color(0.16, 0.28, 0.13)})
	var leaf := _pixel_texture([
		"..oo.", ".oOOo", "oOYOo", ".oOo.", "..s.."],
		{"o": Color(0.62, 0.34, 0.14), "O": Color(0.82, 0.52, 0.20),
		"Y": Color(0.95, 0.72, 0.30), "s": Color(0.40, 0.24, 0.12)})
	var crack := _pixel_texture([
		"d........", ".d...d...", "..d.d....", "...dd..d.", "..d...dd.", ".d......d"],
		{"d": Color(0.16, 0.14, 0.13, 0.85)})
	var moss := _pixel_texture([
		"..mm.m..", ".mMMmMm.", "mMMMMMMm", ".mMMmMm."],
		{"m": Color(0.20, 0.38, 0.18, 0.9), "M": Color(0.34, 0.55, 0.24, 0.9)})
	var ash := _pixel_texture([
		"...aa...", ".aAAAAa.", "aAWWWWaA", ".dddddd."],
		{"a": Color(0.55, 0.52, 0.48), "A": Color(0.74, 0.71, 0.66),
		"W": Color(0.90, 0.88, 0.83), "d": Color(0.36, 0.33, 0.30)})
	var flower := _pixel_texture([
		".p.p.", "pYWYp", ".pWp.", "..g..", ".gGg."],
		{"p": Color(0.85, 0.45, 0.62), "Y": Color(0.98, 0.82, 0.35),
		"W": Color(0.98, 0.95, 0.88), "g": Color(0.30, 0.52, 0.24),
		"G": Color(0.45, 0.68, 0.30)})
	var chip := _pixel_texture([
		".ss.", "sSSs", "sSWs", ".dd."],
		{"s": Color(0.48, 0.45, 0.42), "S": Color(0.68, 0.64, 0.58),
		"W": Color(0.88, 0.84, 0.76), "d": Color(0.30, 0.27, 0.24)})
	var plank := _pixel_texture([
		"wwwwwwww", "wWWddWWw", "wwwwwwww"],
		{"w": Color(0.45, 0.30, 0.17), "W": Color(0.62, 0.43, 0.24),
		"d": Color(0.30, 0.19, 0.10)})
	var spark := _pixel_texture([
		"..w..", "..w..", "wwWww", "..w..", "..w.."],
		{"w": Color(0.75, 0.95, 0.98, 0.9), "W": Color(1, 1, 1, 0.95)})
	var flame := _pixel_texture([
		"...y...", "..yYy..", ".yYOYy.", ".YOOOY.", "yORROYy", ".RRRRR."],
		{"y": Color(0.98, 0.80, 0.30), "Y": Color(0.98, 0.62, 0.16),
		"O": Color(0.94, 0.42, 0.10), "R": Color(0.78, 0.22, 0.06)})
	# kind, pixel scale, count, ground class it may sit on (sampled from
	# the original plate so nothing floats on paths/buildings/water)
	var kinds := [[pebble, 1.7, 120, "stone"], [grass, 1.8, 170, "grass"],
		[leaf, 1.6, 70, "grass"], [crack, 2.0, 50, "stone"],
		[moss, 1.8, 70, "grass"], [ash, 1.8, 50, "stone"],
		[flower, 1.7, 70, "grass"], [chip, 1.6, 70, "stone"],
		[plank, 1.8, 20, "dirt"]]
	var ground_img: Image = (load("res://assets/original/ground.png") as Texture2D).get_image()
	var rng := RandomNumberGenerator.new()
	rng.seed = 20261227
	for k in kinds:
		var placed := 0
		var guard := 0
		while placed < int(k[2]) and guard < int(k[2]) * 14:
			guard += 1
			var pos := Vector2(rng.randf_range(WORLD.position.x + 60, WORLD.end.x - 60),
				rng.randf_range(WORLD.position.y + 70, WORLD.end.y - 40))
			if pos.length() < 300.0:
				continue
			var blocked := false
			for b in BUILDINGS:
				var bb: Rect2 = b[2]
				var wr := Rect2(_orig_pos(bb) - Vector2(bb.size.x, bb.size.y * 2.0), Vector2(bb.size.x * 2.0, bb.size.y * 2.0)).grow(24.0)
				if wr.has_point(pos):
					blocked = true
					break
			if blocked:
				continue
			# sample the original plate under this point: detail only
			# where the ground class matches, grounded and in-style
			var pc := Vector2(pos.x / ORIG_SCALE + ORIG_W / 2.0,
				pos.y / ORIG_SCALE + ORIG_H / 2.0)
			if pc.x < 4 or pc.y < 4 or pc.x > ORIG_W - 5 or pc.y > ORIG_H - 5:
				continue
			var gc := ground_img.get_pixel(int(pc.x), int(pc.y))
			var cls := "stone"
			if gc.g > gc.r * 1.28 and gc.g > gc.b * 1.20 and gc.g > 0.38:
				cls = "grass"
			elif gc.b > gc.r * 1.25 and gc.b > gc.g:
				cls = "water"
			elif gc.r > gc.g * 1.18 and gc.r > 0.35:
				cls = "dirt"
			if cls != str(k[3]):
				continue
			var sp := _pixel_sprite(k[0], pos, float(k[1]) * 0.72 * rng.randf_range(0.8, 1.15))
			if rng.randf() < 0.5:
				sp.scale.x = -sp.scale.x
			sp.modulate.a = rng.randf_range(0.62, 0.85)
			placed += 1
	# fountain ripples + stream sparkle (animated)
	for i in 5:
		var ring := _pixel_sprite(spark, Vector2(rng.randf_range(-150, 150),
			rng.randf_range(-40, 30)), 3.0, -70)
		pixel_animated.append({"node": ring, "kind": "ripple", "phase": rng.randf() * TAU})
	for i in 14:
		var s := _pixel_sprite(spark, Vector2(rng.randf_range(1080, 1660),
			rng.randf_range(800, 1010)), 2.6, -70)
		pixel_animated.append({"node": s, "kind": "sparkle", "phase": rng.randf() * TAU})
	# flame tongues on braziers/lamps + chimney smoke over smith and inn
	for pos in [Vector2(-948, -688), Vector2(-852, -372), Vector2(632, -262)]:
		var smoke := CPUParticles2D.new()
		smoke.position = pos
		smoke.amount = 26
		smoke.lifetime = 4.5
		smoke.direction = Vector2(0.25, -1)
		smoke.spread = 14.0
		smoke.initial_velocity_min = 26.0
		smoke.initial_velocity_max = 48.0
		smoke.gravity = Vector2(6, -12)
		smoke.scale_amount_min = 5.0
		smoke.scale_amount_max = 11.0
		smoke.color = Color(0.72, 0.70, 0.68, 0.34)
		smoke.z_index = 8
		add_child(smoke)
	# falling leaves drifting across the city
	for i in 8:
		var lf := _pixel_sprite(leaf, Vector2(rng.randf_range(-1500, 1500),
			rng.randf_range(-900, 900)), 1.9, 7)
		pixel_animated.append({"node": lf, "kind": "leaf", "phase": rng.randf() * TAU,
			"speed": rng.randf_range(18.0, 42.0)})

func _animate_pixel_detail() -> void:
	for it in pixel_animated:
		var node: Sprite2D = it["node"]
		var ph: float = it["phase"]
		match str(it["kind"]):
			"ripple":
				var s := 2.2 + sin(time * 2.4 + ph) * 1.1
				node.scale = Vector2(s, s * 0.45)
				node.modulate.a = 0.45 + sin(time * 2.4 + ph) * 0.3
			"sparkle":
				node.modulate.a = 0.25 + absf(sin(time * 3.1 + ph)) * 0.7
				node.rotation = sin(time * 1.7 + ph) * 0.4
			"flame":
				var f := 3.4 + sin(time * 11.0 + ph) * 0.55
				node.scale = Vector2(f * 0.92, f * (1.0 + sin(time * 13.0 + ph) * 0.16))
				node.position = (it["base"] as Vector2) + Vector2(sin(time * 9.0 + ph) * 2.0, 0)
			"leaf":
				node.position += Vector2(sin(time * 1.6 + ph) * 0.7,
					float(it["speed"]) * 0.016)
				node.rotation += 0.02
				if node.position.y > WORLD.end.y - 30:
					node.position.y = WORLD.position.y + 40



func _check_natural_exit() -> void:
	# One game, no extra button: walking through a city gate or into a
	# building door continues into the rest of the same game, and coming
	# back to Ash City lands here again (watcher in game.html).
	var p := hero.position
	if p.y < -940.0 and absf(p.x) < 210.0:
		_transition("outside", 10240.0, 7600.0, "")
	elif p.y > 940.0 and absf(p.x) < 210.0:
		_transition("grainfield", 1024.0, 1700.0, "")
	elif p.x < -1560.0 and absf(p.y) < 210.0:
		_transition("rootwood", 1900.0, 1040.0, "")
	elif p.x > 1560.0 and absf(p.y) < 210.0:
		_transition("ironhollow", 150.0, 1040.0, "")
	else:
		for b in BUILDINGS:
			var door: Vector2 = _orig_pos(b[2]) + Vector2(0, 26)
			if p.distance_to(door) < 62.0:
				_transition("in", 704.0, 1560.0, str(b[0]))
				return

func _transition(scene_id: String, px: float, py: float, building_id: String) -> void:
	if transitioning:
		return
	transitioning = true
	_set_status("در حال رفتن…")
	if bridge and not bridge.hero.is_empty():
		await bridge.write_save(hero.position, scene_id, scene_id, px, py, building_id)
	if OS.has_feature("web"):
		JavaScriptBridge.eval("location.href='/game.html?v=1557'")

# ---------- login / hero creation overlay (same account as the game) ----------
func _build_login(layer: CanvasLayer) -> void:
	login_panel = PanelContainer.new()
	login_panel.set_anchors_preset(Control.PRESET_CENTER)
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.07, 0.05, 0.13, 0.96)
	sb.set_corner_radius_all(22)
	sb.border_color = Color(0.85, 0.66, 0.30)
	sb.set_border_width_all(2)
	sb.set_content_margin_all(22)
	login_panel.add_theme_stylebox_override("panel", sb)
	layer.add_child(login_panel)
	var vb := VBoxContainer.new()
	vb.add_theme_constant_override("separation", 10)
	login_panel.add_child(vb)
	var title := Label.new()
	title.text = "ETRANOM — شهر خاکستر"
	title.add_theme_font_override("font", FONT)
	title.add_theme_font_size_override("font_size", 26)
	title.add_theme_color_override("font_color", Color(1, 0.93, 0.78))
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	vb.add_child(title)
	email_edit = _line(vb, "ایمیل")
	pass_edit = _line(vb, "رمز عبور")
	pass_edit.secret = true
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 10)
	vb.add_child(row)
	var login_btn := _panel_button(row, "ورود")
	login_btn.pressed.connect(func() -> void:
		_set_status("در حال ورود…")
		bridge.sign_in(email_edit.text.strip_edges(), pass_edit.text))
	var signup_btn := _panel_button(row, "ساخت حساب")
	signup_btn.pressed.connect(func() -> void:
		_set_status("در حال ساخت حساب…")
		bridge.sign_up(email_edit.text.strip_edges(), pass_edit.text))
	name_edit = _line(vb, "نام قهرمان (اگر قهرمان نداری)")
	class_pick = OptionButton.new()
	class_pick.add_theme_font_override("font", FONT)
	for c in CLASS_FA:
		class_pick.add_item(c)
	vb.add_child(class_pick)
	var create_btn := _panel_button(vb, "ساخت قهرمان")
	create_btn.pressed.connect(func() -> void:
		var n := name_edit.text.strip_edges()
		if n.length() < 2 or n.length() > 20:
			_set_status("نام قهرمان باید ۲ تا ۲۰ نویسه باشد.")
			return
		_set_status("در حال ساخت قهرمان…")
		bridge.create_hero(n, CLASSES[class_pick.selected]))
	login_panel.visible = false
	login_panel.reset_size()
	login_panel.position = (get_viewport_rect().size - login_panel.size) / 2

func _line(parent: Control, placeholder: String) -> LineEdit:
	var e := LineEdit.new()
	e.placeholder_text = placeholder
	e.add_theme_font_override("font", FONT)
	e.add_theme_font_size_override("font_size", 19)
	e.custom_minimum_size = Vector2(330, 48)
	parent.add_child(e)
	return e

func _panel_button(parent: Control, text: String) -> Button:
	var b := Button.new()
	b.text = text
	b.add_theme_font_override("font", FONT)
	b.add_theme_font_size_override("font_size", 20)
	b.custom_minimum_size = Vector2(160, 50)
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.24, 0.16, 0.08, 0.97)
	sb.set_corner_radius_all(14)
	sb.border_color = Color(0.85, 0.66, 0.30)
	sb.set_border_width_all(2)
	b.add_theme_stylebox_override("normal", sb)
	b.add_theme_stylebox_override("hover", sb)
	b.add_theme_stylebox_override("pressed", sb)
	parent.add_child(b)
	return b

func _show_login(msg: String) -> void:
	_set_status(msg)
	login_panel.visible = true
	login_panel.reset_size()
	login_panel.position = (get_viewport_rect().size - login_panel.size) / 2

func _on_auth_done(ok: bool, msg: String) -> void:
	_set_status(msg)
	if ok:
		bridge.load_hero()

func _on_hero_loaded(ok: bool, msg: String) -> void:
	_set_status(msg)
	if ok:
		var saved_scene := str(bridge.save_data.get("ashCityV150", {}).get("pscene", "city")) if bridge.save_data.get("ashCityV150") is Dictionary else "city"
		if saved_scene != "city" and saved_scene != "":
			# Same game: the hero was elsewhere, continue exactly there.
			if OS.has_feature("web"):
				JavaScriptBridge.eval("location.href='/game.html?v=1557'")
			return
		entered_city = true
		login_panel.visible = false
		hero_label.text = str(bridge.hero["name"]) + " • سطح " + str(bridge.hero["level"])
		_refresh_orbs()
		var city: Dictionary = bridge.save_data.get("ashCityV150", {}) if bridge.save_data.get("ashCityV150") is Dictionary else {}
		if city.has("godotCityX"):
			var saved := Vector2(clampf(float(city["godotCityX"]), -900.0, 900.0),
				clampf(float(city["godotCityY"]), -700.0, 700.0))
			hero.position = saved if saved.length() < 980.0 else Vector2(0, 260)
	else:
		_show_login(msg)


const NPC_SPRITES := ["bram","ella","liora","toren","nara","amon","sena","arden","ren","arena_master","mira"]
const NPC_NAMES := ["برام","الا","لیورا","تورن","نارا","آمون","سنا","آردن","رن","استاد نبرد","میرا"]
func _build_city_npcs() -> void:
	var npc_of := {"guild": 3, "pvp": 9, "smith": 0, "inn": 1, "alch": 2,
		"ench": 5, "temple": 6, "clinic": 4, "stable": 10, "guard": 7, "market": 8}
	for i in BUILDINGS.size():
		var ni: int = npc_of.get(str(BUILDINGS[i][0]), i)
		var pos: Vector2 = _orig_pos(BUILDINGS[i][2]) + Vector2(165, 118)
		var root := Node2D.new()
		root.position = pos
		add_child(root)
		_shadow(root, 38)
		var sp := _sprite(root, NPC_SPRITES[ni], 118)
		var nl := _label(root, NPC_NAMES[ni], Vector2(0, -188), 18)
		nl.z_index = 60
		_solid(root, Rect2(-24, -24, 48, 28))
		npcs.append({"node": root, "sprite": sp, "base": pos,
			"phase": randf() * TAU, "range": randf_range(24.0, 60.0)})
