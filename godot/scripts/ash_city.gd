extends Node2D
## ETRANOM — Ash City (Godot redesign skeleton)
## Same shape/identity as the live game; every visible thing is a separate
## entity: tile ground, buildings (roof/body/entrance/collision), trees,
## props, hero, NPCs. No backdrop plate image.

const TILE := 64
const WORLD := Rect2(-1600, -1000, 3200, 2000)

# name, position, size, roof color, body color, npc name
const BUILDINGS := [
	["آهنگری", Vector2(-1050, -520), Vector2(360, 260), Color(0.16,0.18,0.24), Color(0.32,0.27,0.24), "برام"],
	["مهمانخانه", Vector2(-560, -620), Vector2(340, 280), Color(0.13,0.16,0.22), Color(0.42,0.34,0.26), "الا"],
	["کیمیاگری", Vector2(-120, -660), Vector2(300, 300), Color(0.10,0.22,0.24), Color(0.24,0.30,0.30), "لیورا"],
	["تالار صنف", Vector2(330, -640), Vector2(420, 320), Color(0.15,0.17,0.25), Color(0.36,0.34,0.32), "تورن"],
	["درمانگاه", Vector2(820, -560), Vector2(320, 260), Color(0.14,0.18,0.23), Color(0.40,0.38,0.34), "نارا"],
	["برج افسون", Vector2(1220, -480), Vector2(240, 420), Color(0.12,0.20,0.28), Color(0.28,0.30,0.36), "آمون"],
	["معبد آتش", Vector2(1180, 60), Vector2(360, 300), Color(0.24,0.12,0.10), Color(0.38,0.30,0.26), "سنا"],
	["نگهبانی", Vector2(760, 300), Vector2(340, 280), Color(0.18,0.19,0.22), Color(0.34,0.34,0.36), "آردن"],
	["بازار رن", Vector2(-760, 420), Vector2(520, 240), Color(0.20,0.24,0.22), Color(0.40,0.32,0.24), "رن"],
	["تالار نبرد", Vector2(120, 460), Vector2(380, 300), Color(0.22,0.13,0.13), Color(0.36,0.30,0.28), "استاد نبرد"],
	["اصطبل", Vector2(760, 640), Vector2(420, 240), Color(0.16,0.14,0.12), Color(0.38,0.30,0.22), "میرا"],
]

var hero: CharacterBody2D
var hero_visual: Node2D
var leg_l: Polygon2D
var leg_r: Polygon2D
var arm_l: Polygon2D
var arm_r: Polygon2D
var walk_phase := 0.0
var joy_vector := Vector2.ZERO
var joy_base: Control
var joy_knob: Control
var joy_touch_id := -1
var npcs: Array = []
var time := 0.0

func _ready() -> void:
	y_sort_enabled = true
	_build_ground()
	_build_fountain()
	for b in BUILDINGS:
		_build_building(b)
	_build_props()
	_build_npcs()
	_build_hero()
	_build_hud()
	var bridge := preload("res://scripts/supabase_bridge.gd").new()
	bridge.name = "SupabaseBridge"
	add_child(bridge)

# ---------- ground: real tiles, not one plate image ----------
func _build_ground() -> void:
	var ground := Node2D.new()
	ground.name = "Ground"
	ground.z_index = -100
	add_child(ground)
	var rng := RandomNumberGenerator.new()
	rng.seed = 20261227
	for x in range(int(WORLD.position.x), int(WORLD.end.x), TILE):
		for y in range(int(WORLD.position.y), int(WORLD.end.y), TILE):
			var plaza := Vector2(x, y).length() < 430.0
			var road := absf(y) < 90.0 or absf(x) < 90.0
			var base := Color(0.23, 0.22, 0.24) if plaza else (Color(0.27, 0.25, 0.24) if road else Color(0.16, 0.17, 0.15))
			var v := rng.randf_range(-0.025, 0.025)
			var tile := Polygon2D.new()
			tile.polygon = PackedVector2Array([Vector2(x, y), Vector2(x + TILE - 2, y), Vector2(x + TILE - 2, y + TILE - 2), Vector2(x, y + TILE - 2)])
			tile.color = Color(base.r + v, base.g + v, base.b + v)
			ground.add_child(tile)

func _poly(parent: Node, points: Array, color: Color, z := 0) -> Polygon2D:
	var p := Polygon2D.new()
	p.polygon = PackedVector2Array(points)
	p.color = color
	p.z_index = z
	parent.add_child(p)
	return p

func _label(parent: Node, text: String, pos: Vector2, size := 22) -> Label:
	var l := Label.new()
	l.text = text
	l.position = pos
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", Color(0.95, 0.92, 0.85))
	l.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.9))
	l.add_theme_constant_override("shadow_offset_x", 2)
	l.add_theme_constant_override("shadow_offset_y", 2)
	parent.add_child(l)
	return l

# ---------- buildings: separate entities, roof/body/entrance/collision ----------
func _build_building(b: Array) -> void:
	var pos: Vector2 = b[1]
	var size: Vector2 = b[2]
	var roof_c: Color = b[3]
	var body_c: Color = b[4]
	var root := Node2D.new()
	root.name = "Building_" + str(b[0])
	root.position = pos
	add_child(root)
	var w := size.x
	var h := size.y
	# contact shadow
	_poly(root, [Vector2(-w/2-14, 8), Vector2(w/2+14, 8), Vector2(w/2+30, 34), Vector2(-w/2+2, 34)], Color(0,0,0,0.35), -2)
	# side wall (right, darker) + front wall
	_poly(root, [Vector2(w/2, -h*0.42), Vector2(w/2+44, -h*0.42-34), Vector2(w/2+44, -34), Vector2(w/2, 0)], body_c.darkened(0.28))
	_poly(root, [Vector2(-w/2, -h*0.42), Vector2(w/2, -h*0.42), Vector2(w/2, 0), Vector2(-w/2, 0)], body_c)
	# roof: front slope + side slope + ridge
	_poly(root, [Vector2(-w/2-26, -h*0.42), Vector2(0, -h), Vector2(w/2+26, -h*0.42)], roof_c)
	_poly(root, [Vector2(w/2+26, -h*0.42), Vector2(0, -h), Vector2(44, -h-34), Vector2(w/2+70, -h*0.42-34)], roof_c.darkened(0.22))
	# entrance (the entrance itself is the entry point; no separate door shape)
	_poly(root, [Vector2(-34, -86), Vector2(34, -86), Vector2(34, 0), Vector2(-34, 0)], Color(0.10, 0.07, 0.05))
	_poly(root, [Vector2(-44, -96), Vector2(44, -96), Vector2(34, -86), Vector2(-34, -86)], Color(0.45, 0.32, 0.18))
	# lit windows
	for wx in [-w/2 + 52.0, w/2 - 84.0]:
		_poly(root, [Vector2(wx, -h*0.34), Vector2(wx + 34, -h*0.34), Vector2(wx + 34, -h*0.34 + 44), Vector2(wx, -h*0.34 + 44)], Color(1.0, 0.72, 0.34, 0.95))
	_label(root, str(b[0]), Vector2(-60, -h - 44), 24)
	# exact collision: building body only, entrance lane open
	var body := StaticBody2D.new()
	root.add_child(body)
	for rect in [Rect2(-w/2, -h*0.42, w/2 - 40, h*0.42), Rect2(40, -h*0.42, w/2 - 40, h*0.42), Rect2(-40, -h*0.42, 80, h*0.42 - 92)]:
		var shape := CollisionShape2D.new()
		var rs := RectangleShape2D.new()
		rs.size = rect.size
		shape.shape = rs
		shape.position = rect.get_center()
		body.add_child(shape)

func _build_fountain() -> void:
	var root := Node2D.new()
	root.name = "Fountain"
	add_child(root)
	_poly(root, [Vector2(-150, 0), Vector2(150, 0), Vector2(120, 54), Vector2(-120, 54)], Color(0.30, 0.32, 0.36))
	_poly(root, [Vector2(-128, -16), Vector2(128, -16), Vector2(104, 26), Vector2(-104, 26)], Color(0.16, 0.55, 0.62))
	_poly(root, [Vector2(-16, -170), Vector2(16, -170), Vector2(34, -16), Vector2(-34, -16)], Color(0.20, 0.22, 0.28))
	var body := StaticBody2D.new()
	root.add_child(body)
	var shape := CollisionShape2D.new()
	var rs := RectangleShape2D.new()
	rs.size = Vector2(260, 64)
	shape.shape = rs
	shape.position = Vector2(0, 8)
	body.add_child(shape)

func _build_props() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 777
	for i in 46:
		var pos := Vector2(rng.randf_range(WORLD.position.x + 80, WORLD.end.x - 80), rng.randf_range(WORLD.position.y + 80, WORLD.end.y - 80))
		if pos.length() < 520.0:
			continue
		var kind := i % 4
		var root := Node2D.new()
		root.position = pos
		add_child(root)
		match kind:
			0: # dead ash tree
				_poly(root, [Vector2(-7, 0), Vector2(7, 0), Vector2(4, -92), Vector2(-4, -92)], Color(0.16, 0.12, 0.10))
				_poly(root, [Vector2(0, -70), Vector2(-58, -128), Vector2(-46, -132), Vector2(4, -86)], Color(0.16, 0.12, 0.10))
				_poly(root, [Vector2(0, -84), Vector2(54, -140), Vector2(64, -134), Vector2(6, -98)], Color(0.16, 0.12, 0.10))
			1: # lamp with ember light
				_poly(root, [Vector2(-4, 0), Vector2(4, 0), Vector2(3, -104), Vector2(-3, -104)], Color(0.12, 0.12, 0.14))
				_poly(root, [Vector2(-13, -128), Vector2(13, -128), Vector2(13, -100), Vector2(-13, -100)], Color(1.0, 0.62, 0.26))
			2: # crate
				_poly(root, [Vector2(-26, -44), Vector2(26, -44), Vector2(26, 0), Vector2(-26, 0)], Color(0.42, 0.31, 0.20))
				_poly(root, [Vector2(-26, -44), Vector2(0, -60), Vector2(26, -44)], Color(0.50, 0.38, 0.25))
			3: # barrel
				_poly(root, [Vector2(-20, -52), Vector2(20, -52), Vector2(24, 0), Vector2(-24, 0)], Color(0.36, 0.26, 0.18))

# ---------- characters: full body, animated limbs, ground contact ----------
func _make_character(parent: Node, body_c: Color, hair_c: Color, label_text: String) -> Dictionary:
	var root := Node2D.new()
	parent.add_child(root)
	# contact shadow
	var shadow := _poly(root, [Vector2(-30, -4), Vector2(30, -4), Vector2(22, 6), Vector2(-22, 6)], Color(0, 0, 0, 0.4), -1)
	shadow.z_index = -1
	var leg_l := _poly(root, [Vector2(-16, -52), Vector2(-3, -52), Vector2(-4, -6), Vector2(-17, -6)], body_c.darkened(0.35))
	var leg_r := _poly(root, [Vector2(3, -52), Vector2(16, -52), Vector2(17, -6), Vector2(4, -6)], body_c.darkened(0.25))
	# boots
	_poly(root, [Vector2(-18, -12), Vector2(-2, -12), Vector2(-2, 0), Vector2(-20, 0)], Color(0.10, 0.09, 0.10))
	_poly(root, [Vector2(2, -12), Vector2(18, -12), Vector2(20, 0), Vector2(2, 0)], Color(0.10, 0.09, 0.10))
	# torso armour
	_poly(root, [Vector2(-24, -104), Vector2(24, -104), Vector2(19, -50), Vector2(-19, -50)], body_c)
	_poly(root, [Vector2(-24, -104), Vector2(0, -104), Vector2(0, -50), Vector2(-19, -50)], body_c.lightened(0.12))
	# arms
	var arm_l := _poly(root, [Vector2(-32, -100), Vector2(-21, -100), Vector2(-24, -54), Vector2(-34, -54)], body_c.darkened(0.15))
	var arm_r := _poly(root, [Vector2(21, -100), Vector2(32, -100), Vector2(34, -54), Vector2(24, -54)], body_c.darkened(0.05))
	# head: natural proportion, face visible
	_poly(root, [Vector2(-15, -140), Vector2(15, -140), Vector2(13, -106), Vector2(-13, -106)], Color(0.96, 0.80, 0.68))
	_poly(root, [Vector2(-17, -146), Vector2(17, -146), Vector2(15, -128), Vector2(6, -136), Vector2(-4, -128), Vector2(-15, -136)], hair_c)
	_poly(root, [Vector2(-9, -122), Vector2(-4, -122), Vector2(-4, -117), Vector2(-9, -117)], Color(0.08, 0.08, 0.10))
	_poly(root, [Vector2(4, -122), Vector2(9, -122), Vector2(9, -117), Vector2(4, -117)], Color(0.08, 0.08, 0.10))
	_label(root, label_text, Vector2(-46, -178), 20)
	return {"root": root, "leg_l": leg_l, "leg_r": leg_r, "arm_l": arm_l, "arm_r": arm_r}

func _build_npcs() -> void:
	var colors := [Color(0.45,0.30,0.20), Color(0.30,0.42,0.34), Color(0.24,0.48,0.50), Color(0.34,0.36,0.52), Color(0.72,0.70,0.66), Color(0.40,0.26,0.55), Color(0.62,0.28,0.18), Color(0.36,0.38,0.42), Color(0.52,0.38,0.22), Color(0.50,0.24,0.24), Color(0.40,0.34,0.24)]
	for i in BUILDINGS.size():
		var b: Array = BUILDINGS[i]
		var holder := Node2D.new()
		holder.position = (b[1] as Vector2) + Vector2(120, 66)
		add_child(holder)
		var c := _make_character(holder, colors[i % colors.size()], Color(0.12, 0.10, 0.12), str(b[5]))
		npcs.append({"holder": holder, "parts": c, "home": holder.position, "phase": randf() * TAU})

func _build_hero() -> void:
	hero = CharacterBody2D.new()
	hero.name = "Hero"
	hero.position = Vector2(0, 300)
	add_child(hero)
	var shape := CollisionShape2D.new()
	var cs := CircleShape2D.new()
	cs.radius = 22.0
	shape.shape = cs
	shape.position = Vector2(0, -8)
	hero.add_child(shape)
	var c := _make_character(hero, Color(0.16, 0.18, 0.24), Color(0.08, 0.08, 0.10), "Eron • سطح ۱")
	hero_visual = c["root"]
	leg_l = c["leg_l"]
	leg_r = c["leg_r"]
	arm_l = c["arm_l"]
	arm_r = c["arm_r"]
	# gun in right hand
	_poly(hero_visual, [Vector2(28, -66), Vector2(74, -76), Vector2(76, -66), Vector2(30, -54)], Color(0.10, 0.10, 0.12))
	var cam := Camera2D.new()
	cam.position_smoothing_enabled = true
	cam.position_smoothing_speed = 6.0
	hero.add_child(cam)
	cam.make_current()

# ---------- HUD: joystick left, attack+skills arc right, orbs, minimap ----------
func _round_button(parent: Control, pos: Vector2, radius: float, color: Color, text: String) -> Button:
	var btn := Button.new()
	btn.position = pos - Vector2(radius, radius)
	btn.size = Vector2(radius * 2, radius * 2)
	btn.text = text
	btn.add_theme_font_size_override("font_size", int(radius * 0.9))
	var sb := StyleBoxFlat.new()
	sb.bg_color = color
	sb.corner_radius_top_left = int(radius)
	sb.corner_radius_top_right = int(radius)
	sb.corner_radius_bottom_left = int(radius)
	sb.corner_radius_bottom_right = int(radius)
	sb.border_color = Color(0.85, 0.66, 0.30)
	sb.set_border_width_all(3)
	btn.add_theme_stylebox_override("normal", sb)
	btn.add_theme_stylebox_override("hover", sb)
	btn.add_theme_stylebox_override("pressed", sb)
	parent.add_child(btn)
	return btn

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	var root := Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(root)
	# orbs top-left
	var orb_colors := [Color(0.78, 0.16, 0.16), Color(0.16, 0.42, 0.82), Color(0.18, 0.66, 0.30)]
	var orb_text := ["۱۰۸", "۷۲", "۱۰۰"]
	for i in 3:
		_round_button(root, Vector2(56 + i * 76, 56), 32, orb_colors[i], orb_text[i])
	# minimap top-right
	_round_button(root, Vector2(-84, 84), 68, Color(0.10, 0.14, 0.12, 0.9), "◎").set_anchors_preset(Control.PRESET_TOP_RIGHT)
	# joystick bottom-left
	joy_base = _round_button(root, Vector2(120, -120), 78, Color(0.10, 0.10, 0.12, 0.55), "")
	joy_base.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
	joy_knob = _round_button(root, Vector2(120, -120), 34, Color(0.85, 0.66, 0.30, 0.9), "")
	joy_knob.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
	# attack largest bottom-right + skill arc + small outer arc
	var attack := _round_button(root, Vector2(-96, -96), 52, Color(0.24, 0.16, 0.08), "🗡")
	attack.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	var skills := ["✦", "☄", "🐉", "🛡"]
	for i in 4:
		var ang := deg_to_rad(180.0 - i * 30.0)
		var p := Vector2(-96, -96) + Vector2(cos(ang), -sin(ang)) * 128.0
		_round_button(root, p, 34, Color(0.14, 0.20, 0.34), skills[i]).set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	var smalls := ["🧪", "🍞", "🐴", "↻", "⚔"]
	for i in 5:
		var ang := deg_to_rad(180.0 - i * 22.5)
		var p := Vector2(-96, -96) + Vector2(cos(ang), -sin(ang)) * 196.0
		_round_button(root, p, 27, Color(0.16, 0.16, 0.20), smalls[i]).set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)

func _input(event: InputEvent) -> void:
	var vp := get_viewport_rect().size
	var base_center := Vector2(120, vp.y - 120)
	if event is InputEventScreenTouch:
		var t := event as InputEventScreenTouch
		if t.pressed and t.position.distance_to(base_center) < 110.0:
			joy_touch_id = t.index
		elif not t.pressed and t.index == joy_touch_id:
			joy_touch_id = -1
			joy_vector = Vector2.ZERO
	elif event is InputEventScreenDrag and (event as InputEventScreenDrag).index == joy_touch_id:
		var d := (event as InputEventScreenDrag).position - base_center
		joy_vector = d.limit_length(64.0) / 64.0
		if joy_vector.length() < 0.12:
			joy_vector = Vector2.ZERO

func _physics_process(delta: float) -> void:
	time += delta
	var input_vec := joy_vector
	if input_vec == Vector2.ZERO:
		input_vec = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
	hero.velocity = input_vec * 330.0
	hero.move_and_slide()
	hero.position.x = clampf(hero.position.x, WORLD.position.x + 40, WORLD.end.x - 40)
	hero.position.y = clampf(hero.position.y, WORLD.position.y + 40, WORLD.end.y - 40)
	# walk animation: limbs swing, body bob, no fragmentation
	if input_vec.length() > 0.05:
		walk_phase += delta * 11.0
	else:
		walk_phase = lerpf(walk_phase, roundf(walk_phase / PI) * PI, delta * 10.0)
	var swing := sin(walk_phase) * 13.0
	leg_l.position.y = -absf(sin(walk_phase)) * 7.0
	leg_r.position.y = -absf(cos(walk_phase)) * 7.0
	arm_l.position.y = swing * 0.35
	arm_r.position.y = -swing * 0.35
	hero_visual.position.y = -absf(sin(walk_phase * 2.0)) * 3.0
	if input_vec.x != 0.0:
		hero_visual.scale.x = signf(input_vec.x)
	# NPC idle life: breathing bob + small patrol around home
	for n in npcs:
		var holder: Node2D = n["holder"]
		var ph: float = n["phase"]
		holder.position = (n["home"] as Vector2) + Vector2(sin(time * 0.35 + ph) * 26.0, 0)
		(n["parts"]["root"] as Node2D).position.y = sin(time * 2.0 + ph) * 2.0
	# joystick knob follows vector
	if joy_knob:
		var vp := get_viewport_rect().size
		joy_knob.position = Vector2(120, vp.y - 120) + joy_vector * 46.0 - Vector2(34, 34)
