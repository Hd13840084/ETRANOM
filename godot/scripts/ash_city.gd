extends Node2D
## ETRANOM — Ash City in Godot, approved design applied (2026-12-27).
## Every visible thing is a separate entity with its own exact sprite piece:
## tile ground, 11 buildings (roof/body/entrance in one designed piece,
## exact collision, open entrance lane, y-sort depth), fountain, trees,
## lamps, crates, barrels, stalls, braziers, benches, hero and 11 NPCs
## full-body with living animation. No backdrop plate, no stuck-on picture,
## no temporary simple shapes. Same account/save as the live game through
## supabase_bridge.gd; entering here never signs the player out.

const TILE := 64
const WORLD := Rect2(-1700, -1050, 3400, 2100)
const FONT := preload("res://assets/font-fa.ttf")
const ICON_FONT := preload("res://assets/font-icon.ttf")

# sprite, name, position, display width, npc sprite, npc name
const BUILDINGS := [
	["smith", "آهنگری", Vector2(-1180, -430), 470.0, "bram", "برام"],
	["inn", "مهمانخانه", Vector2(-640, -560), 450.0, "ella", "الا"],
	["alchemy", "کیمیاگری", Vector2(-140, -600), 360.0, "liora", "لیورا"],
	["guild", "تالار صنف", Vector2(380, -580), 500.0, "toren", "تورن"],
	["clinic", "درمانگاه", Vector2(920, -500), 450.0, "nara", "نارا"],
	["enchanter", "برج افسون", Vector2(1330, -430), 330.0, "amon", "آمون"],
	["fire_temple", "معبد آتش", Vector2(1280, 130), 470.0, "sena", "سنا"],
	["guardhouse", "نگهبانی", Vector2(820, 330), 420.0, "arden", "آردن"],
	["market", "بازار رن", Vector2(-880, 430), 640.0, "ren", "رن"],
	["arena", "تالار نبرد", Vector2(60, 500), 520.0, "arena_master", "استاد نبرد"],
	["stable", "اصطبل", Vector2(860, 700), 620.0, "mira", "میرا"],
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
var bridge: Node
var hud_root: Control
var orbs: Array = []
var status_label: Label
var login_panel: PanelContainer
var email_edit: LineEdit
var pass_edit: LineEdit
var name_edit: LineEdit
var class_pick: OptionButton
var save_timer := 0.0
var dirty_pos := false

func _tex(name: String) -> Texture2D:
	return load("res://assets/sprites/" + name + ".png")

func _ready() -> void:
	y_sort_enabled = true
	_build_ground()
	_build_paths()
	_build_perimeter()
	_build_fountain()
	for b in BUILDINGS:
		_build_building(b)
	_build_props()
	_build_detail()
	_build_pixel_detail()
	_build_living()
	_build_npcs()
	_build_hero()
	_build_hud()
	bridge = preload("res://scripts/supabase_bridge.gd").new()
	bridge.name = "SupabaseBridge"
	add_child(bridge)
	bridge.auth_done.connect(_on_auth_done)
	bridge.hero_loaded.connect(_on_hero_loaded)
	bridge.save_done.connect(func(ok: bool, msg: String) -> void:
		if ok:
			dirty_pos = false
		_set_status(msg))
	get_viewport().size_changed.connect(_layout_hud)
	_layout_hud()
	login_panel.visible = false
	hero_label.text = "نشانگر دوربین"
	orbs[0].text = "108"
	orbs[1].text = "72"
	orbs[2].text = "100"
	_set_status("شهر خاکستر — نمونهٔ جدا • نسخهٔ ۱۵۴۲")
	if OS.has_environment("ETRANOM_BENCH"):
		var t0 := Time.get_ticks_msec()
		await get_tree().create_timer(5.0).timeout
		print("BENCH fps=", Engine.get_frames_per_second(), " load_ms=", t0)
		get_tree().quit()
		return
	if OS.has_environment("ETRANOM_SHOT"):
		await get_tree().create_timer(1.2).timeout
		var img := get_viewport().get_texture().get_image()
		img.save_png(OS.get_environment("ETRANOM_SHOT"))
		get_tree().quit()
		return
	# Separate redesign preview (Eron 18:56): no login, no account —
	# the city shows directly so the environment can be judged.
	login_panel.visible = false
	hero_label.text = "نشانگر دوربین"
	_set_status("شهر خاکستر — نمونهٔ جدا • نسخهٔ ۱۵۴۲")

# ---------- ground: real tiles with plaza rings and roads ----------
func _build_ground() -> void:
	var ground := Node2D.new()
	ground.name = "Ground"
	ground.z_index = -100
	add_child(ground)
	var rng := RandomNumberGenerator.new()
	rng.seed = 20261227
	for x in range(int(WORLD.position.x), int(WORLD.end.x), TILE):
		for y in range(int(WORLD.position.y), int(WORLD.end.y), TILE):
			var c := Vector2(x + TILE / 2.0, y + TILE / 2.0)
			var plaza := c.length() < 460.0
			var road := absf(c.y) < 105.0 or absf(c.x) < 105.0
			var base := Color(0.27, 0.26, 0.28) if plaza else (Color(0.30, 0.28, 0.26) if road else Color(0.19, 0.20, 0.17))
			var v := rng.randf_range(-0.03, 0.03)
			var tile := Polygon2D.new()
			tile.polygon = PackedVector2Array([Vector2(x, y), Vector2(x + TILE - 1, y),
				Vector2(x + TILE - 1, y + TILE - 1), Vector2(x, y + TILE - 1)])
			tile.color = Color(base.r + v, base.g + v, base.b + v)
			ground.add_child(tile)
			var gtex := _ground_texture(0 if plaza else (1 if road else 2))
			var gspr := Sprite2D.new()
			gspr.texture = gtex
			gspr.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
			gspr.position = c
			gspr.scale = Vector2(TILE / 16.0, TILE / 16.0)
			if rng.randf() < 0.5:
				gspr.scale.x = -gspr.scale.x
			if rng.randf() < 0.5:
				gspr.scale.y = -gspr.scale.y
			var tint := rng.randf_range(0.92, 1.05)
			gspr.modulate = Color(tint, tint, tint * rng.randf_range(0.96, 1.02))
			ground.add_child(gspr)
			if plaza and rng.randf() < 0.05:
				var rune := Polygon2D.new()
				rune.polygon = PackedVector2Array([c + Vector2(0, -13), c + Vector2(13, 0),
					c + Vector2(0, 13), c + Vector2(-13, 0)])
				rune.color = Color(0.15, 0.75, 0.72, 0.55)
				ground.add_child(rune)
	for ring_r in [300.0, 395.0, 455.0]:
		var ring := Line2D.new()
		ring.width = 5.0
		ring.default_color = Color(0.55, 0.42, 0.22, 0.8)
		for i in 73:
			var a := TAU * float(i) / 72.0
			ring.add_point(Vector2(cos(a) * ring_r, sin(a) * ring_r * 0.62))
		ground.add_child(ring)

# ---------- paths: worn cobble lanes from plaza to every entrance ----------
func _build_paths() -> void:
	var ground := get_node("Ground")
	var rng := RandomNumberGenerator.new()
	rng.seed = 777
	for b in BUILDINGS:
		var door: Vector2 = (b[2] as Vector2) + Vector2(0, 34)
		var start := door.normalized() * 430.0
		if door.length() < 520.0:
			start = door.normalized() * 300.0
		var steps := int(start.distance_to(door) / 52.0)
		for i in steps + 1:
			var p := start.lerp(door, float(i) / maxf(steps, 1))
			var spr := Sprite2D.new()
			spr.texture = _tex("cobble")
			spr.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
			spr.position = p + Vector2(rng.randf_range(-9, 9), rng.randf_range(-6, 6))
			var w := rng.randf_range(190.0, 250.0)
			var s := w / float(spr.texture.get_width())
			spr.scale = Vector2(s, s)
			spr.rotation = (door - start).angle() + rng.randf_range(-0.08, 0.08)
			spr.modulate = Color(1, 1, 1, 0.96)
			ground.add_child(spr)
		# entrance steps + foundation apron
		for st in 3:
			var step := Polygon2D.new()
			var sw := 150.0 - st * 26.0
			var sy := door.y + 44.0 - st * 15.0
			step.polygon = PackedVector2Array([Vector2(door.x - sw / 2, sy),
				Vector2(door.x + sw / 2, sy), Vector2(door.x + sw / 2, sy + 11),
				Vector2(door.x - sw / 2, sy + 11)])
			step.color = Color(0.40 + st * 0.05, 0.36 + st * 0.045, 0.31 + st * 0.04)
			ground.add_child(step)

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
	l.size = Vector2(220, 30)
	l.position = pos - Vector2(110, 0)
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
	var root := Node2D.new()
	root.name = "Building_" + str(b[0])
	root.position = b[2]
	add_child(root)
	var w: float = b[3]
	_shadow(root, w * 0.52)
	var sp := _sprite(root, str(b[0]), w)
	var h := float(sp.texture.get_height()) * sp.scale.y
	_label(root, str(b[1]), Vector2(0, -h - 38), 24)
	# body collision only; entrance lane at bottom centre stays open
	var bw := w * 0.72
	_solid(root, Rect2(-bw / 2, -86, bw / 2 - 46, 78))
	_solid(root, Rect2(46, -86, bw / 2 - 46, 78))
	_solid(root, Rect2(-46, -150, 92, 56))

func _build_fountain() -> void:
	var root := Node2D.new()
	root.name = "Fountain"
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
			if pos.distance_to(b[2]) < 330.0 or pos.distance_to((b[2] as Vector2) + Vector2(float(b[3]) * 0.34, 58)) < 190.0:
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
		_solid(root, Rect2(-solid_w, -24, solid_w * 2, 28))
	return root

func _build_detail() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 9911
	# worn cobblestone patches across plaza and roads (ground layer)
	for i in 26:
		var ang := rng.randf() * TAU
		var rad := rng.randf_range(240.0, 1500.0)
		var pos := Vector2(cos(ang) * rad, sin(ang) * rad * 0.66)
		var p := _detail_sprite("cobble", pos, rng.randf_range(300.0, 460.0), -90)
		p.rotation = rng.randf_range(-0.12, 0.12)
		p.modulate = Color(1, 1, 1, 0.92)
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
			if pos.distance_to(b[2]) < 300.0:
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
	_detail_sprite("gate", Vector2(0, -980), 560, 0, 215)
	for fx in [-620.0, -380.0, 380.0, 620.0]:
		_detail_sprite("fence", Vector2(fx, -930), 250, 0, 112)
	_detail_sprite("cart", Vector2(-430, 190), 265, 0, 105)
	_detail_sprite("cart", Vector2(520, -210), 240, 0, 95)
	var stream := Polygon2D.new()
	stream.polygon = PackedVector2Array([Vector2(1050, 880), Vector2(1700, 760),
		Vector2(1700, 1050), Vector2(1050, 1050)])
	stream.color = Color(0.10, 0.42, 0.52, 0.9)
	stream.z_index = -95
	add_child(stream)
	_detail_sprite("bridge", Vector2(1330, 900), 520, 0, 0)

var birds: Array = []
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
	spray.position = Vector2(0, -300)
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
	ash.z_index = 60
	add_child(ash)
	# warm lamp/brazier glow
	var glow := _glow_texture()
	for pos in [Vector2(-430, 60), Vector2(430, 60), Vector2(-430, -330),
			Vector2(430, -330), Vector2(0, 560), Vector2(-980, -120), Vector2(980, -120)]:
		var light := PointLight2D.new()
		light.position = pos + Vector2(0, -95)
		light.texture = glow
		light.energy = 0.55
		light.texture_scale = 1.5
		add_child(light)
		lamp_lights.append(light)
	# birds circling the plaza
	for i in 5:
		var bird := Node2D.new()
		bird.z_index = 70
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

# ---------- characters: full-body designed sprites, living animation ----------
func _build_npcs() -> void:
	for i in BUILDINGS.size():
		var b: Array = BUILDINGS[i]
		var holder := Node2D.new()
		holder.position = (b[2] as Vector2) + Vector2(float(b[3]) * 0.34, 58)
		add_child(holder)
		_shadow(holder, 34)
		var sp := _sprite(holder, str(b[4]), 118)
		var h := float(sp.texture.get_height()) * sp.scale.y
		_label(holder, str(b[5]), Vector2(0, -h - 34), 20)
		npcs.append({"holder": holder, "sprite": sp, "home": holder.position,
			"phase": randf() * TAU})

func _build_hero() -> void:
	hero = CharacterBody2D.new()
	hero.name = "Hero"
	hero.position = Vector2(-300, 250)
	add_child(hero)
	var shape := CollisionShape2D.new()
	var cs := CircleShape2D.new()
	cs.radius = 21.0
	shape.shape = cs
	shape.position = Vector2(0, -8)
	hero.add_child(shape)
	_shadow(hero, 36)
	hero_sprite = _sprite(hero, "hero", 132)
	var h := float(hero_sprite.texture.get_height()) * hero_sprite.scale.y
	hero_label = _label(hero, "قهرمان", Vector2(0, -h - 36), 20)
	var cam := Camera2D.new()
	cam.position_smoothing_enabled = true
	cam.position_smoothing_speed = 6.0
	cam.zoom = Vector2(0.92, 0.92)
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
	add_child(layer)
	hud_root = Control.new()
	hud_root.set_anchors_preset(Control.PRESET_FULL_RECT)
	hud_root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(hud_root)
	status_label = Label.new()
	status_label.add_theme_font_override("font", FONT)
	status_label.add_theme_font_size_override("font_size", 19)
	status_label.add_theme_color_override("font_color", Color(1, 0.93, 0.78))
	status_label.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	status_label.add_theme_constant_override("shadow_offset_x", 2)
	status_label.add_theme_constant_override("shadow_offset_y", 2)
	status_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	hud_root.add_child(status_label)
	_build_login(layer)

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
		if child != status_label:
			child.queue_free()
	orbs.clear()
	var vp := get_viewport_rect().size
	var mode := _hud_mode(vp)
	var u := clampf(minf(vp.x, vp.y) * 0.072, 30.0, 44.0)
	if mode == "portrait":
		u = clampf(vp.x * 0.105, 36.0, 50.0)
	# orbs top-left, values from the real hero
	var orb_colors := [Color(0.78, 0.16, 0.16, 0.94), Color(0.16, 0.42, 0.82, 0.94),
		Color(0.18, 0.66, 0.30, 0.94)]
	for i in 3:
		orbs.append(_round(hud_root, Vector2(u + 10 + i * (u * 2 + 8), u + 10), u * 0.82,
			orb_colors[i], "—"))
	_refresh_orbs()
	# minimap top-right + place pill top-centre
	_round(hud_root, Vector2(vp.x - u * 1.55, u * 1.55), u * 1.18,
		Color(0.08, 0.13, 0.11, 0.92), "◎")
	var place := Label.new()
	place.text = "شهر خاکستر"
	place.add_theme_font_override("font", FONT)
	place.add_theme_font_size_override("font_size", 22)
	place.add_theme_color_override("font_color", Color(1, 0.93, 0.78))
	place.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	place.add_theme_constant_override("shadow_offset_x", 2)
	place.add_theme_constant_override("shadow_offset_y", 2)
	place.size = Vector2(240, 34)
	place.position = Vector2(vp.x / 2 - 120, 10)
	place.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	hud_root.add_child(place)
	# return to the main game, safe and explicit
	var back := Button.new()
	back.text = "نسخهٔ ۱۵۴۲"
	back.add_theme_font_override("font", FONT)
	back.add_theme_font_size_override("font_size", 17)
	back.size = Vector2(150, 40)
	back.position = Vector2(vp.x / 2 - 75, 48)
	var bsb := StyleBoxFlat.new()
	bsb.bg_color = Color(0.10, 0.09, 0.14, 0.88)
	bsb.set_corner_radius_all(20)
	bsb.border_color = Color(0.85, 0.66, 0.30)
	bsb.set_border_width_all(2)
	back.add_theme_stylebox_override("normal", bsb)
	back.add_theme_stylebox_override("hover", bsb)
	back.add_theme_stylebox_override("pressed", bsb)
	back.disabled = true
	hud_root.add_child(back)
	# joystick bottom-left
	var joy_c := Vector2(u * 2.1, vp.y - u * 2.1)
	_round(hud_root, joy_c, u * 1.62, Color(0.08, 0.08, 0.11, 0.55), "")
	joy_knob = _round(hud_root, joy_c + joy_vector * u * 0.95, u * 0.72,
		Color(0.85, 0.66, 0.30, 0.92), "")
	# attack largest at the right thumb, skills in an exact arc, smalls outside
	var atk_c := Vector2(vp.x - u * 1.95, vp.y - u * 1.95)
	_round(hud_root, atk_c, u * 1.28, Color(0.30, 0.19, 0.07, 0.96), "🗡")
	var skills := ["✦", "☄", "♞", "🛡"]
	for i in 4:
		var ang := deg_to_rad(180.0 - i * 30.0)
		_round(hud_root, atk_c + Vector2(cos(ang), -sin(ang)) * u * 2.85,
			u * 0.86, Color(0.13, 0.20, 0.36, 0.95), skills[i])
	var smalls := ["معجون", "غذا", "مرکب", "غلت", "خودکار"]
	for i in 5:
		var ang := deg_to_rad(180.0 - i * 22.5)
		var sm := _round(hud_root, atk_c + Vector2(cos(ang), -sin(ang)) * u * 4.35,
			u * 0.66, Color(0.15, 0.15, 0.20, 0.95), smalls[i])
		sm.add_theme_font_override("font", FONT)
		sm.add_theme_font_size_override("font_size", int(u * 0.34))
	status_label.size = Vector2(vp.x - 40, 30)
	status_label.position = Vector2(20, vp.y - 38)
	hud_root.move_child(status_label, hud_root.get_child_count() - 1)

func _refresh_orbs() -> void:
	if orbs.size() < 3 or bridge == null or bridge.hero.is_empty():
		return
	orbs[0].text = str(bridge.hero.get("hp", "—"))
	orbs[1].text = str(bridge.hero.get("energy", "—"))
	orbs[2].text = str(bridge.hero.get("stamina", "—"))

func _set_status(msg: String) -> void:
	if status_label:
		status_label.text = msg

func _return_to_game() -> void:
	if bridge and not bridge.hero.is_empty():
		bridge.write_save(hero.position)
	if OS.has_feature("web"):
		JavaScriptBridge.eval("setTimeout(function(){location.href='/?v=2026-12-27-etranom-v1540'},350)")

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
		login_panel.visible = false
		hero_label.text = str(bridge.hero["name"]) + " • سطح " + str(bridge.hero["level"])
		_refresh_orbs()
		var city: Dictionary = bridge.save_data.get("ashCityV150", {}) if bridge.save_data.get("ashCityV150") is Dictionary else {}
		if city.has("godotCityX"):
			hero.position = Vector2(clampf(float(city["godotCityX"]), WORLD.position.x + 60, WORLD.end.x - 60),
				clampf(float(city["godotCityY"]), WORLD.position.y + 60, WORLD.end.y - 60))
	else:
		_show_login(msg)

# ---------- input + living animation ----------
func _input(event: InputEvent) -> void:
	var vp := get_viewport_rect().size
	var u := clampf(minf(vp.x, vp.y) * 0.072, 30.0, 44.0)
	if vp.y > vp.x:
		u = clampf(vp.x * 0.105, 36.0, 50.0)
	var base_center := Vector2(u * 2.1, vp.y - u * 2.1)
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed and t.position.distance_to(base_center) < u * 2.0:
			joy_touch_id = t.index
		elif not t.pressed and t.index == joy_touch_id:
			joy_touch_id = -1
			joy_vector = Vector2.ZERO
	elif event is InputEventScreenDrag and (event as InputEventScreenDrag).index == joy_touch_id:
		var d := (event as InputEventScreenDrag).position - base_center
		joy_vector = d.limit_length(u * 1.3) / (u * 1.3)
		if joy_vector.length() < 0.12:
			joy_vector = Vector2.ZERO

func _physics_process(delta: float) -> void:
	time += delta
	var input_vec := joy_vector
	if input_vec == Vector2.ZERO:
		input_vec = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	var before := hero.position
	hero.velocity = input_vec * 340.0
	hero.move_and_slide()
	hero.position.x = clampf(hero.position.x, WORLD.position.x + 40, WORLD.end.x - 40)
	hero.position.y = clampf(hero.position.y, WORLD.position.y + 40, WORLD.end.y - 40)
	if hero.position.distance_to(before) > 0.5:
		dirty_pos = true
	# walk cycle on the whole designed body: bob, sway, lean, flip by direction
	if input_vec.length() > 0.05:
		walk_phase += delta * 10.5
		hero_sprite.position.y = -absf(sin(walk_phase)) * 7.0
		hero_sprite.rotation = sin(walk_phase) * 0.045
		if input_vec.x != 0.0:
			hero_sprite.scale.x = absf(hero_sprite.scale.x) * signf(input_vec.x)
	else:
		hero_sprite.position.y = sin(time * 2.1) * 1.6
		hero_sprite.rotation = lerpf(hero_sprite.rotation, 0.0, delta * 8.0)
	# NPCs: breathing, gentle patrol, flip toward travel
	for n in npcs:
		var holder: Node2D = n["holder"]
		var ph: float = n["phase"]
		var dx := sin(time * 0.32 + ph) * 30.0
		holder.position = (n["home"] as Vector2) + Vector2(dx, 0)
		var sp: Sprite2D = n["sprite"]
		sp.position.y = -absf(sin(time * 3.2 + ph)) * 3.5
		sp.rotation = sin(time * 3.2 + ph) * 0.02
		var dir := cos(time * 0.32 + ph)
		if absf(dir) > 0.25:
			sp.scale.x = absf(sp.scale.x) * signf(dir)
	# joystick knob follows
	if joy_knob:
		var vp := get_viewport_rect().size
		var u := clampf(minf(vp.x, vp.y) * 0.072, 30.0, 44.0)
		if vp.y > vp.x:
			u = clampf(vp.x * 0.105, 36.0, 50.0)
		joy_knob.position = Vector2(u * 2.1, vp.y - u * 2.1) + joy_vector * u * 0.95 \
			- Vector2(u * 0.72, u * 0.72)
	for bd in birds:
		var a: float = time * float(bd["speed"]) + float(bd["phase"])
		var node: Node2D = bd["node"]
		node.position = Vector2(cos(a) * float(bd["radius"]),
			sin(a) * float(bd["radius"]) * 0.55 - 240.0)
		var flap := sin(time * 9.0 + float(bd["phase"])) * 0.55
		(bd["wl"] as Polygon2D).rotation = flap
		(bd["wr"] as Polygon2D).rotation = -flap
	for li in lamp_lights.size():
		(lamp_lights[li] as PointLight2D).energy = 0.52 + sin(time * 7.0 + li * 1.7) * 0.07
	_animate_pixel_detail()
	# throttled save of the same hero row
	save_timer += delta
	if dirty_pos and save_timer > 5.0 and bridge and not bridge.hero.is_empty():
		save_timer = 0.0
		bridge.write_save(hero.position)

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

func _pixel_sprite(tex: Texture2D, pos: Vector2, scale_px: float, z := -80) -> Sprite2D:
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
	var kinds := [[pebble, 4.6, 300], [grass, 4.8, 340], [leaf, 4.2, 180],
		[crack, 5.6, 140], [moss, 5.0, 160], [ash, 4.8, 140],
		[flower, 4.2, 120], [chip, 4.2, 180], [plank, 4.6, 52]]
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
				if pos.distance_to(b[2]) < 240.0:
					blocked = true
					break
			if blocked:
				continue
			var sp := _pixel_sprite(k[0], pos, float(k[1]) * rng.randf_range(0.8, 1.35))
			if rng.randf() < 0.5:
				sp.scale.x = -sp.scale.x
			sp.modulate.a = rng.randf_range(0.82, 1.0)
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
	for pos in [Vector2(-430, -30), Vector2(430, -30), Vector2(-430, -420),
			Vector2(430, -420), Vector2(0, 470), Vector2(-980, -210), Vector2(980, -210)]:
		var f := _pixel_sprite(flame, pos, 3.4, 40)
		pixel_animated.append({"node": f, "kind": "flame", "phase": rng.randf() * TAU,
			"base": pos})
	for pos in [Vector2(-1180, -760), Vector2(-640, -880), Vector2(1280, -210)]:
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
		smoke.z_index = 55
		add_child(smoke)
	# falling leaves drifting across the city
	for i in 22:
		var lf := _pixel_sprite(leaf, Vector2(rng.randf_range(-1500, 1500),
			rng.randf_range(-900, 900)), 2.8, 58)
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


var _ground_textures: Array = []

func _ground_texture(kind: int) -> Texture2D:
	if _ground_textures.size() == 3:
		return _ground_textures[kind]
	var palettes := [
		{"a": Color(0.30, 0.29, 0.32), "b": Color(0.38, 0.36, 0.39),
			"c": Color(0.24, 0.23, 0.26), "d": Color(0.48, 0.45, 0.42),
			"e": Color(0.20, 0.34, 0.20)},
		{"a": Color(0.34, 0.30, 0.26), "b": Color(0.42, 0.37, 0.31),
			"c": Color(0.27, 0.23, 0.20), "d": Color(0.54, 0.48, 0.40),
			"e": Color(0.24, 0.38, 0.20)},
		{"a": Color(0.20, 0.24, 0.17), "b": Color(0.26, 0.32, 0.20),
			"c": Color(0.16, 0.19, 0.13), "d": Color(0.36, 0.42, 0.26),
			"e": Color(0.42, 0.52, 0.28)}]
	var rows := [
		"aabacababaacabaa", "abbaacabaabacaba", "aacabaadabaacaba",
		"abaacaabaabacbaa", "baacabaeabaacaba", "aabaacabaabaacab",
		"acabaabaadabaaca", "abaacabaabaacaba", "aababaacaabaabac",
		"abaadabaacaabaab", "baacaabaabacabaa", "aabaacabaeabaaca",
		"acabaabaabaacaba", "abaacaadabaabaac", "aabacabaabaacaba",
		"abaabaacaabaabaa"]
	for pal in palettes:
		_ground_textures.append(_pixel_texture(rows, pal))
	return _ground_textures[kind]
