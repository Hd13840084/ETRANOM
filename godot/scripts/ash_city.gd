extends Node2D

class Identity1611 extends Node2D:
	var pieces: Array = [] # v1611 every sign/banner/crest piece separate data, one draw per building
	func _draw() -> void:
		for piece in pieces:
			if piece[1] == "poly":
				draw_colored_polygon(piece[2], piece[3])
			elif piece[1] == "line":
				draw_polyline(piece[2], piece[3], piece[4], true)
			elif piece[1] == "icon":
				var tex: Texture2D = piece[2]
				var size := tex.get_size() * float(piece[4])
				draw_texture_rect(tex, Rect2(piece[3] - size / 2.0, size), false, piece[5])
## ETRANOM Ash City — local Godot build, NOT uploaded until Eron orders it.
## The reference city is decomposed into shaped layers: one exact ground
## layer (purple meadow, flowers, gardens, fine cobble, curved river,
## circular wall) plus separate shaped entities (11 buildings, gates,
## bridges, fountain, spires, south wall) each with own depth, footprint
## collision and door. Living overlays: lamp glow, river sparkles,
## fountain spray, drifting petals. No square frames anywhere.

const W := 4096.0
const H := 2304.0
var FONT := preload("res://assets/font-fa.ttf")
var GLOW := preload("res://assets/light_sharp.png")
var SHARP := preload("res://assets/light_sharp.png")
var POOL := preload("res://assets/light_pool.png")
var PETAL := preload("res://assets/city1594/petal.png")
var BIRD := preload("res://assets/city1595/bird.png")
var BUTTERFLY := preload("res://assets/city1595/butterfly.png")
var SMOKE := preload("res://assets/city1595/smoke.png")
var LEAF := preload("res://assets/city1595/leaf.png")
var RIPPLE := preload("res://assets/city1595/ripple.png")
var DOOR_GLOW := preload("res://assets/city1595/door_glow.png")
var GRASS1597 := preload("res://assets/living1597/grass.png")
var FLOWER1597 := preload("res://assets/living1597/flower.png")
var CANOPY1597 := preload("res://assets/living1597/canopy.png")
var living_sway: Array = []
var entity_rects: Array = [] # v1598 exact building/gate/wall rects, grass never on them
var sway_phase := 0
var batches1611: Array = []
var person_roots1611: Array = []
var person_shadow_mm1611: MultiMesh
var person_ring_mm1611: MultiMesh
var identity_rects1611: Array = []
var identity_banners1611: Array = []
var identity_icons1611: Array = []
var fps_report_acc := 0.0
var fps_worst_delta := 0.0
var PHOTO_ATLAS := preload("res://assets/photo_lights_city.webp")
const PLD := preload("res://scripts/photo_lights_data.gd")

# entity, x, y, base_y(depth)
const ENTITIES := [
	["ench", 1390, 30, 770], ["gate_n", 1750, 80, 460],
	["alch", 990, 100, 620], ["temple", 2250, 250, 670],
	["guard", 2750, 60, 760], ["market", 3230, 380, 780],
	["guild", 590, 400, 870], ["fountain", 1850, 720, 1080],
	["gate_w", 160, 740, 1140], ["gate_e", 3670, 710, 1130],
	["bridge", 2630, 850, 1170], ["inn", 330, 970, 1410],
	["clinic", 1230, 990, 1390], ["pvp", 3250, 900, 1400],
	["stable", 2110, 1020, 1700], ["smith", 770, 1310, 1790],
	["wall_sw", 0, 1280, 2304], ["wall_se", 2048, 1280, 2304],
	["gate_s", 1690, 1680, 2304],
]
# fa name, entity, npc sprite, npc name, door, footprint rect
const BUILDINGS := [
	["آهنگری برام", "smith", "bram", "برام", Vector2(1010, 1670), Rect2(800, 1450, 380, 210)],
	["کیمیاگری لیورا", "alch", "liora", "لیورا", Vector2(1220, 590), Rect2(1040, 420, 400, 180)],
	["مسافرخانه الا", "inn", "ella", "الا", Vector2(590, 1330), Rect2(360, 1120, 380, 200)],
	["انجمن ماجراجویان", "guild", "toren", "تورن", Vector2(890, 840), Rect2(620, 620, 520, 220)],
	["بازار رن", "market", "ren", "رن", Vector2(3450, 730), Rect2(3260, 560, 380, 170)],
	["معبد آتش سنا", "temple", "sena", "سنا", Vector2(2480, 640), Rect2(2280, 470, 400, 180)],
	["درمانگاه نارا", "clinic", "nara", "نارا", Vector2(1450, 1320), Rect2(1260, 1140, 420, 180)],
	["اصطبل میرا", "stable", "mira", "میرا", Vector2(2270, 1510), Rect2(2140, 1240, 620, 260)],
	["تالار نبرد", "pvp", "arena_master", "کای", Vector2(3490, 1260), Rect2(3280, 1080, 600, 200)],
	["نگهبانی آردن", "guard", "arden", "آردن", Vector2(2910, 670), Rect2(2780, 470, 460, 210)],
	["افسونگر آمون", "ench", "amon", "آمون", Vector2(1510, 730), Rect2(1410, 560, 200, 190)],
]
const EXTRA_FOOT := [
	Rect2(1880, 900, 340, 150),
]
const LAMPS := [
	Vector2(1960, 560), Vector2(2140, 560), Vector2(1960, 820), Vector2(2140, 820),
	Vector2(1840, 1080), Vector2(2260, 1080), Vector2(1960, 1400), Vector2(2140, 1400),
	Vector2(1960, 1720), Vector2(2140, 1720), Vector2(900, 1040), Vector2(1500, 1040),
	Vector2(2600, 1040), Vector2(3200, 1040), Vector2(1100, 1500), Vector2(3000, 1500),
]
const RIVER := [
	Vector2(3260, 600), Vector2(3000, 860), Vector2(2860, 1080),
	Vector2(3000, 1300), Vector2(3240, 1520), Vector2(3500, 1720),
	Vector2(3800, 1920),
]

var hero: Node2D
var camera: Camera2D
var fps_label: Label
var mini: Node2D
var time := 0.0
var glows: Array = []
var sparkles: Array = []
var petals: Array = []
var spray: Array = []
var door_labels: Array = []
var door_glows: Array = []
var npcs: Array = []
var birds: Array = []
var butterflies: Array = []
var smokes: Array = []
var leaves: Array = []
var ripples: Array = []
var crystal_glows: Array = []
var night_lights: Array = []
var stars: Array = []
var moon_glow: Sprite2D
var moon_core: Sprite2D
var hud_stars: Array = []
var hud_moon: Sprite2D
var hud_moon_core: Sprite2D
var cullables: Array = []
var hero_sprite: Sprite2D
var hero_shadow: Polygon2D
var move_dir := Vector2.ZERO
var joy_vector := Vector2.ZERO
var joy_touch_active := false
var joy_mouse_active := false
var joy_touch_index := -1
var joy_knob: Polygon2D
var pending_impulse := Vector2.ZERO # v1589 short drag at low FPS still moves
var moved_since_press := 0.0
var painted_reports := 0
var painted_sent1647 := 0 # v1647 ack-before-first-report root: parent inferred ready from progress/status and acked before the first _send_ready, so ready_acked stopped it forever and no painted report ever reached the parent (CITY-NO-PAINTED-REPORT, city black)
var painted_pending := false # v1639 one readback at a time
var painted_pending_since := 0 # v1674 frame_post_draw never firing must not lock painted reports forever
var interact_target := "" # v1627 hysteresis: label never flickers between entrances
var attack_timer := 0.0
var flag_timer := 0.0
var travel_cooldown := 2.0
var dom_joy := Vector2.ZERO
var render_cap_target := Vector2i.ZERO
var render_cap_px := 704.0 * 396.0 # v1605 measured root: trilinear mipmap sampling + parent compositing collapsed software WebGL to 3-8 FPS; bilinear sampling keeps every pixel/entity, adaptive fill only steps down while FPS stays low
var render_cap_floor_px := 320.0 * 180.0 # v1608 live v1606 FPS7-11: weak software browsers step deeper, same view/detail/entities, sharp cap returns when fast
var software_renderer := false
var ready_acked := false
var web_window: JavaScriptObject
var ambient_night_on := true
var ambient_day_glow_on := true
var ambient_crystal_on := true
var joy_base: Polygon2D
var joy_origin := Vector2(82, 494)
var JOY_HOME := Vector2(82, 494)
var joy_center := Vector2(82, 494)
var ambient_acc := 0.0
var npc_acc1610 := 0.0 # v1610 NPC/door motion 20Hz, hero every frame
var ambient_slow1606 := 0 # v1606 glow/crystal/night arrays stay 2Hz, living motion 10Hz
var cull_timer := 0.0
var rng := RandomNumberGenerator.new()
var fps_acc := 0.0
var fps_frames := 0
var fps_timer := 0.0
# --- Game clock / day-night cycle (Eron order) ---
# One full game day = 10 real minutes. Day = current bright design,
# night = Eron's redesigned night (deep blue-purple dark, lit windows/
# lamps/wall torches/crystals/fountain/river, moon and stars),
# environment), sunset/dawn interpolate between them. Layout and the
# reference detail are never touched; only light changes.
var game_hour := 10.0
var clock_label: Label
var canvas_mod: CanvasModulate
var world_env: Environment
var glow_boost := 0.55  # lamp/window/crystal strength, 1.0+ at night
var person_sprites: Array = []
var ready_timer := 1.99 # v1677 first painted/ready/fps proof on first frame, never after compile starvation # v1644 first painted/ready report at 0.5s, then every 2s until painted-bright ack
var last_day_minute := -1
var ready_sent := 0
var transitioning := false
var interact_btn: Button
var fps_bg: PanelContainer
var clock_bg: PanelContainer
const BUILDING_IDS := ["smith", "alch", "inn", "guild", "market", "temple", "clinic", "stable", "pvp", "guard", "ench"]
const GATE_POINTS := [
	["outside", Vector2(2048, 380), 10240.0, 7600.0],
	["grainfield", Vector2(2048, 2020), 1024.0, 1700.0],
	["rootwood", Vector2(400, 1040), 1900.0, 1040.0],
	["ironhollow", Vector2(3800, 1040), 150.0, 1040.0],
]
const DAY_LENGTH_SEC := 1800.0
# hour, canvas colour, env brightness, env saturation, glow, person lift
const DAY_KEYS := [
	[0.0, Color(0.42, 0.44, 0.80), 0.82, 1.24, 6.20, 2.90],
	[4.5, Color(0.42, 0.44, 0.80), 0.82, 1.24, 6.20, 2.90],
	[6.0, Color(1.02, 0.86, 0.94), 0.94, 1.05, 1.35, 1.20],
	[8.0, Color(1.10, 1.09, 1.06), 1.04, 1.00, 0.0, 1.32],
	[16.5, Color(1.10, 1.09, 1.06), 1.04, 1.00, 0.0, 1.32],
	[18.5, Color(1.05, 0.74, 0.72), 0.88, 1.10, 1.60, 1.18],
	[20.0, Color(0.42, 0.44, 0.80), 0.82, 1.24, 6.20, 2.90],
	[24.0, Color(0.42, 0.44, 0.80), 0.82, 1.24, 6.20, 2.90],
]

func _label(parent: Node, text: String, pos: Vector2, size: int) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", FONT)
	l.add_theme_font_size_override("font_size", size)
	l.add_theme_color_override("font_color", Color(1, 0.96, 0.86))
	l.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.95))
	l.add_theme_constant_override("shadow_offset_x", 2)
	l.add_theme_constant_override("shadow_offset_y", 2)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.clip_text = false
	l.autowrap_mode = TextServer.AUTOWRAP_OFF
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	var w := FONT.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, size).x + 44.0
	l.size = Vector2(w, size + 12)
	l.position = pos - Vector2(w / 2.0, (size + 12) / 2.0)
	parent.add_child(l)
	return l

func _person(sprite: String, pos: Vector2, height: float) -> Node2D:
	var root := Node2D.new()
	root.position = pos
	var shadow := Polygon2D.new()
	var pts := PackedVector2Array()
	for i in range(20):
		var a := i * TAU / 20.0
		pts.append(Vector2(cos(a) * 44.0, sin(a) * 15.0))
	shadow.polygon = pts
	shadow.color = Color(0, 0, 0, 0.52)
	shadow.position = Vector2(0, 4) # v1611 batched ellipse instance, same shadow
	var ring := Polygon2D.new()
	var rpts := PackedVector2Array()
	for i in range(28):
		var a2 := i * TAU / 28.0
		rpts.append(Vector2(cos(a2) * 52.0, sin(a2) * 18.0))
	ring.polygon = rpts
	ring.color = Color(1, 0.85, 0.45, 0.38)
	ring.position = Vector2(0, 5) # v1611 batched ellipse instance, same ring
	var sp := Sprite2D.new()
	sp.texture = load("res://assets/sprites1583/" + sprite + ".png")
	var s := height / float(sp.texture.get_height())
	sp.scale = Vector2.ONE * s
	sp.position = Vector2(0, -height / 2.0)
	sp.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST # v1610 measured nearest sampling cheaper, pixel body sharper
	sp.modulate = Color(1.60, 1.57, 1.52)  # hero/NPCs read bright like the city
	# dark outline copy behind the body so the character never blends
	# into the street pavement
	var outline := Sprite2D.new()
	outline.texture = sp.texture
	outline.scale = sp.scale * 1.10
	outline.position = sp.position + Vector2(0, -3)
	outline.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	outline.modulate = Color(1, 0.88, 0.55, 0.55)
	root.add_child(outline)
	root.add_child(sp)
	root.set_meta("outline", outline)
	root.z_index = int(pos.y) + 1600
	root.set_meta("sprite", sp)
	root.set_meta("shadow", shadow)
	root.set_meta("base_height", height)
	root.set_meta("base_scale", s)
	person_sprites.append(sp)
	person_roots1611.append(root)
	add_child(root)
	return root

func _apply_render_cap() -> void:
	# v1633 old healthy method restored (v1605-v1611 bright live): the
	# render cap adapts and content-scale resizes re-present the canvas;
	# locking the target once (v1619+) left a black presented frame
	# while _process/FPS stayed alive.
	# v1589 FPS root: canvas_items rendered at full window/backing size;
	# fill rate collapsed FPS on big/high-DPR screens (1920x1080 local
	# 8.3 FPS vs 22 at 1024x576, same 177 draws). Cap rendered pixels to
	# ~1024x576 keeping the exact window aspect (no bars, same view and
	# detail); phone sizes under the cap render native.
	var win := DisplayServer.window_get_size()
	if win.x <= 0 or win.y <= 0:
		return
	var cap_px := render_cap_px
	var px := float(win.x * win.y)
	var target := win
	if px > cap_px:
		var s := sqrt(cap_px / px)
		target = Vector2i(maxi(160, int(win.x * s)), maxi(90, int(win.y * s))) # v1608 proportional floor: 320x240 min distorted 1920x959 cap and kept extra fill
	if target == render_cap_target:
		return
	render_cap_target = target
	var root := get_tree().root
	root.content_scale_mode = Window.CONTENT_SCALE_MODE_VIEWPORT
	root.content_scale_aspect = Window.CONTENT_SCALE_ASPECT_KEEP
	root.content_scale_size = target

func _ready() -> void:
	rng.seed = 1594
	if OS.has_feature("web"):
		web_window = JavaScriptBridge.get_interface("window")
		var search := str(web_window.location.search)
		var adapter := RenderingServer.get_video_adapter_name().to_lower()
		if search.contains("soft=1") or adapter.contains("swiftshader") or adapter.contains("llvmpipe") or adapter.contains("software"):
			software_renderer = true
			render_cap_px = 384.0 * 216.0 # v1609 software start lower, city fullscreen, detail/entities unchanged
			render_cap_floor_px = 256.0 * 144.0
	_apply_render_cap()
	# Bright design (Eron order): lift the whole city — grass, flowers,
	# buildings, roads, river, wall, hero, NPCs — without washing colours
	# or touching layout/detail. CanvasModulate > 1 brightens every canvas
	# item; environment adjustment adds saturation so colours stay rich.
	if OS.has_environment("ETRANOM_HOUR"):
		game_hour = fmod(float(OS.get_environment("ETRANOM_HOUR")), 24.0)
	canvas_mod = CanvasModulate.new()
	add_child(canvas_mod)
	RenderingServer.set_default_clear_color(Color(0.16, 0.10, 0.30)) # v1669 CITY-ENV-BLACK: clear colour is bright purple, never black
	# No WorldEnvironment post-process: web black-canvas hardening (above).
	world_env = null
	_apply_day_cycle()
	# Exact reference ground, split only as shared-texture regions for
	# camera culling. Pixels, grass and layout are unchanged.
	var ground_tex: Texture2D = load("res://assets/city1598/ground.webp")
	# v1605 measured: 32 ground region draws -> one clipped ground draw.
	# Same exact ground pixels/detail; the GPU clips the quad to screen.
	var tile := Sprite2D.new()
	tile.texture = ground_tex
	tile.centered = false
	tile.z_index = -4000
	tile.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	add_child(tile)
	for e in ENTITIES:
		var sp := Sprite2D.new()
		sp.texture = load("res://assets/city1598/" + e[0] + ".webp")
		sp.centered = false
		sp.position = Vector2(e[1], e[2])
		sp.z_index = int(e[3])
		sp.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
		add_child(sp)
		cullables.append([sp, Rect2(sp.position, sp.texture.get_size())])
		entity_rects.append(Rect2(sp.position, sp.texture.get_size()))
	# keeper NPCs on open ground beside each door + proximity door labels
	for bi in BUILDINGS.size():
		var b = BUILDINGS[bi]
		var door: Vector2 = b[4]
		var npc_home := door + Vector2(128, 92)
		var npc := _person(b[2], npc_home, 138.0)
		npcs.append([npc, npc_home, rng.randf() * TAU, bi])
		cullables.append([npc, Rect2(npc_home - Vector2(90, 180), Vector2(180, 210))])
		var nl := _label(npc, b[3], Vector2(0, -152), 26)
		nl.z_index = 10
		var dl := _label(self, b[0], door + Vector2(0, -96), 30)
		dl.z_index = 4000
		dl.modulate.a = 0.0
		dl.visible = false
		door_labels.append([dl, door])
		var dg := Sprite2D.new()
		dg.texture = DOOR_GLOW
		dg.position = door + Vector2(0, -54)
		dg.scale = Vector2(0.55, 0.72)
		dg.z_index = 3500
		dg.modulate = Color(1, 0.78, 0.42, 0.0)
		dg.visible = false
		add_child(dg)
		door_glows.append([dg, door])
	# hero on the avenue south of the fountain
	hero = _person("hero", Vector2(2048, 1280), 150.0)
	hero_sprite = hero.get_meta("sprite")
	hero_shadow = hero.get_meta("shadow")
	var hl := _label(hero, "ارون", Vector2(0, -168), 30)
	hl.z_index = 10
	camera = Camera2D.new()
	camera.zoom = Vector2.ONE * 0.496
	camera.limit_left = 0
	camera.limit_top = 0
	camera.limit_right = int(W)
	camera.limit_bottom = int(H)
	hero.add_child(camera)
	camera.make_current()
	# living overlays
	for p in LAMPS:
		var g := Sprite2D.new()
		g.texture = GLOW
		g.position = p
		g.scale = Vector2.ONE * 1.0
		g.z_index = 3000
		g.modulate = Color(1, 0.78, 0.42, 0.34)
		add_child(g)
		glows.append(g)
	for i in range(10):
		var g := Sprite2D.new()
		g.texture = GLOW
		g.scale = Vector2.ONE * 0.42
		g.z_index = 2900
		g.modulate = Color(0.55, 0.85, 1, 0.55)
		add_child(g)
		sparkles.append([g, rng.randf()])
	for i in range(10):
		var g := Sprite2D.new()
		g.texture = PETAL
		g.scale = Vector2.ONE * 0.55
		g.z_index = 3100
		g.modulate = Color(1, 1, 1, 0.9)
		g.position = Vector2(rng.randf_range(300, W - 300), rng.randf_range(200, H - 200))
		add_child(g)
		petals.append([g, rng.randf_range(0.6, 1.4)])
	for i in range(14):
		var g := Sprite2D.new()
		g.texture = GLOW
		g.scale = Vector2.ONE * 0.30
		g.z_index = 3200
		g.modulate = Color(0.6, 0.9, 1, 0.8)
		add_child(g)
		spray.append([g, rng.randf(), rng.randf_range(-46, 46)])
	# Approved design already carries exterior identity signs; no duplicate plaques.
	_build_living_extras()
	_build_identity()
	_build_night()
	_build_hud()
	_build_batches1611()
	if OS.has_feature("web"): # v1610 previous-game HUD owns these; hide duplicates once, no per-tick property writes
		joy_base.visible = false
		joy_knob.visible = false
		mini.visible = false
		fps_bg.visible = false
		interact_btn.visible = false
	_layout_hud()
	get_tree().root.size_changed.connect(_layout_hud)
	_update_culling()
	if OS.has_environment("ETRANOM_SHOT"):
		if OS.has_environment("ETRANOM_SHOT_WIDE"):
			hero.position = Vector2(W / 2.0, H / 2.0)
			camera.zoom = Vector2.ONE * (1280.0 / W)
			camera.limit_left = -100000
			camera.limit_right = 100000
			camera.limit_top = -100000
			camera.limit_bottom = 100000
		await get_tree().create_timer(3.0).timeout
		fps_acc = 0.0
		fps_frames = 0
		await get_tree().create_timer(2.0).timeout
		print("FPS_AVG ", fps_frames / maxf(fps_acc, 0.001), " frames ", fps_frames, " draws ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME), " prims ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME), " objects ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_OBJECTS_IN_FRAME))
		var img := get_viewport().get_texture().get_image()
		img.save_png(OS.get_environment("ETRANOM_SHOT"))
		print("SHOT saved ", img.get_size())
		get_tree().quit()


func _batch1611(tex: Texture2D, sprites: Array, z: int, atlas_shader: bool = false, normal_atlas: bool = false) -> void:
	if sprites.is_empty():
		return
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_2D
	mm.use_colors = true
	if atlas_shader:
		mm.use_custom_data = true
	var quad := QuadMesh.new()
	quad.size = Vector2.ONE
	mm.mesh = quad
	mm.instance_count = sprites.size()
	var mmi := MultiMeshInstance2D.new()
	mmi.multimesh = mm
	mmi.texture = tex
	mmi.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR if atlas_shader else CanvasItem.TEXTURE_FILTER_NEAREST
	mmi.z_index = z
	mmi.z_as_relative = false
	mm.custom_aabb = AABB(Vector3(-600, -600, 0), Vector3(W + 1200, H + 1200, 1))
	if atlas_shader:
		var sh := Shader.new()
		if normal_atlas:
			sh.code = "shader_type canvas_item;\nuniform sampler2D tex1611 : source_color;\nvarying vec2 uv1611;\nvoid vertex() { uv1611 = INSTANCE_CUSTOM.xy + UV * INSTANCE_CUSTOM.zw; }\nvoid fragment() { vec4 c1611 = texture(tex1611, uv1611); COLOR = vec4(c1611.rgb * COLOR.rgb / max(COLOR.a, 0.001), c1611.a * COLOR.a); }\n"
		else:
			sh.code = "shader_type canvas_item;\nrender_mode blend_add;\nuniform sampler2D tex1611 : source_color;\nvarying vec2 uv1611;\nvoid vertex() { uv1611 = INSTANCE_CUSTOM.xy + UV * INSTANCE_CUSTOM.zw; }\nvoid fragment() { vec4 c1611 = texture(tex1611, uv1611); COLOR = vec4(c1611.rgb * COLOR.rgb * 1.18, c1611.a); }\n" # 1.18 measured instance-alpha compensation, exact photo lights
		var mat := ShaderMaterial.new()
		mat.shader = sh
		mat.set_shader_parameter("tex1611", tex)
		mmi.material = mat
	add_child(mmi)
	for sp in sprites:
		if sp.get_parent():
			sp.get_parent().remove_child(sp)
	var entry := [mm, sprites, atlas_shader]
	batches1611.append(entry)
	_sync_batch1611(entry)

func _sync_batch1611(entry: Array) -> void:
	var mm: MultiMesh = entry[0]
	var sprites: Array = entry[1]
	var atlas_shader: bool = entry[2]
	for i in sprites.size():
		var sp: Sprite2D = sprites[i]
		if not sp.visible or sp.modulate.a <= 0.001:
			mm.set_instance_transform_2d(i, Transform2D(Vector2.ZERO, Vector2.ZERO, Vector2(-9999, -9999)))
			continue
		var drawn := sp.texture.get_size()
		var uv_off := Vector2.ZERO
		var uv_scale := Vector2.ONE
		if sp.texture is AtlasTexture:
			var at := sp.texture as AtlasTexture
			drawn = at.region.size
			var atlas_size := at.atlas.get_size()
			uv_off = at.region.position / atlas_size
			uv_scale = at.region.size / atlas_size
		var sc := sp.scale
		if sp.flip_h:
			sc.x = -absf(sc.x)
		if sp.flip_v:
			sc.y = -absf(sc.y)
		var rot := Transform2D(sp.rotation, Vector2.ZERO)
		var basis := Transform2D(rot.x * sc.x * drawn.x, rot.y * sc.y * drawn.y, Vector2.ZERO)
		var origin := sp.position + rot * (sp.offset * sc)
		mm.set_instance_transform_2d(i, Transform2D(basis.x, basis.y, origin))
		mm.set_instance_color(i, sp.modulate)
		if atlas_shader:
			mm.set_instance_custom_data(i, Color(uv_off.x, uv_off.y, uv_scale.x, uv_scale.y))

func _sync_batches1611() -> void:
	for entry in batches1611:
		_sync_batch1611(entry)


func _static_batch1611(mesh: Mesh, instances: Array, z: int) -> void:
	if instances.is_empty():
		return
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_2D
	mm.use_colors = true
	mm.mesh = mesh
	mm.instance_count = instances.size()
	mm.custom_aabb = AABB(Vector3(-600, -600, 0), Vector3(W + 1200, H + 1200, 1))
	var mmi := MultiMeshInstance2D.new()
	mmi.multimesh = mm
	mmi.z_index = z
	mmi.z_as_relative = false
	add_child(mmi)
	for i in instances.size():
		mm.set_instance_transform_2d(i, instances[i][0])
		mm.set_instance_color(i, instances[i][1])

func _build_identity_batches1611() -> void:
	# v1611 identity pieces were 24 of 118 draws. Same post/arm/board/
	# rim/banners/stripes/icons/crests, now four shared draws total.
	var quad := QuadMesh.new()
	quad.size = Vector2.ONE
	var rect_instances: Array = []
	for item in identity_rects1611:
		var r: Rect2 = item[0]
		rect_instances.append([Transform2D(Vector2(r.size.x, 0), Vector2(0, r.size.y), r.get_center()), item[1]])
	_static_batch1611(quad, rect_instances, 1800)
	var banner_mesh := ArrayMesh.new()
	var bverts := PackedVector2Array([Vector2.ZERO, Vector2(-0.5, -0.5), Vector2(0.5, -0.5), Vector2(0.5, 0.296), Vector2(0, 0.5), Vector2(-0.5, 0.296)])
	var bindices := PackedInt32Array()
	for i in range(5):
		bindices.append_array([0, 1 + i, 1 + (i + 1) % 5])
	var barrays := []
	barrays.resize(Mesh.ARRAY_MAX)
	barrays[Mesh.ARRAY_VERTEX] = bverts
	barrays[Mesh.ARRAY_INDEX] = bindices
	banner_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, barrays)
	var banner_instances: Array = []
	for item in identity_banners1611:
		banner_instances.append([Transform2D(Vector2(34, 0), Vector2(0, 98), item[0]), item[1]])
	_static_batch1611(banner_mesh, banner_instances, 1790)
	# One runtime icon atlas; every building icon stays its own instance.
	var atlas_w := 0
	var atlas_h := 0
	var images: Array = []
	for item in identity_icons1611:
		var img: Image = (item[0] as Texture2D).get_image()
		images.append(img)
		atlas_w += img.get_width()
		atlas_h = maxi(atlas_h, img.get_height())
	var atlas_img := Image.create(atlas_w, atlas_h, false, Image.FORMAT_RGBA8)
	var icon_sprites: Array = []
	var ox := 0
	for i in identity_icons1611.size():
		var item: Array = identity_icons1611[i]
		var img: Image = images[i]
		atlas_img.blit_rect(img, Rect2i(0, 0, img.get_width(), img.get_height()), Vector2i(ox, 0))
		var at := AtlasTexture.new()
		at.region = Rect2(ox, 0, img.get_width(), img.get_height())
		var sp := Sprite2D.new()
		sp.texture = at
		sp.position = item[1]
		sp.scale = Vector2.ONE * float(item[2])
		sp.modulate = item[3]
		sp.visible = true
		icon_sprites.append(sp)
		ox += img.get_width()
	var atlas_tex := ImageTexture.create_from_image(atlas_img)
	for sp in icon_sprites:
		(sp.texture as AtlasTexture).atlas = atlas_tex
	_batch1611(atlas_tex, icon_sprites, 1810, true, true)

func _build_batches1611() -> void:
	# v1611 measured live composite: native city was 128 draws / 3220
	# primitives and web FPS stayed 8-12 even at the tiny render floor,
	# so per-sprite draw/state cost, not fill or detail, is the root.
	# Every living tuft, glow, petal, smoke, bird, butterfly, leaf,
	# ripple and photo night light stays a separate instance with its
	# own place, scale, rotation, colour, phase and visibility; only
	# the draw is shared per texture (night atlas via instance UV).
	_build_identity_batches1611()
	var glow_sprites: Array = []
	glow_sprites.append_array(glows)
	glow_sprites.append_array(crystal_glows)
	for item in sparkles:
		glow_sprites.append(item[0])
	for item in spray:
		glow_sprites.append(item[0])
	_batch1611(GLOW, glow_sprites, 3250)
	var petal_sprites: Array = []
	for item in petals:
		petal_sprites.append(item[0])
	_batch1611(PETAL, petal_sprites, 3100)
	var smoke_sprites: Array = []
	for item in smokes:
		smoke_sprites.append(item[0])
	_batch1611(SMOKE, smoke_sprites, 3300)
	var bird_sprites: Array = []
	for item in birds:
		bird_sprites.append(item[0])
	_batch1611(BIRD, bird_sprites, 3400)
	var butterfly_sprites: Array = []
	for item in butterflies:
		butterfly_sprites.append(item[0])
	_batch1611(BUTTERFLY, butterfly_sprites, 3350)
	var leaf_sprites: Array = []
	for item in leaves:
		leaf_sprites.append(item[0])
	_batch1611(LEAF, leaf_sprites, 3320)
	var ripple_sprites: Array = []
	for item in ripples:
		ripple_sprites.append(item[0])
	_batch1611(RIPPLE, ripple_sprites, 3150)
	# Grass/flower depth bands: same 240 tufts and gust, 8 draws.
	for band in range(4):
		for tex in [GRASS1597, FLOWER1597]:
			var band_sprites: Array = []
			for item in living_sway:
				var g: Sprite2D = item[0]
				if g.texture == tex and clampi(int(g.position.y / 576.0), 0, 3) == band:
					band_sprites.append(g)
			_batch1611(tex, band_sprites, 1200 + band * 512)
	var night_sprites: Array = []
	for item in night_lights:
		night_sprites.append(item[0])
	_batch1611(PHOTO_ATLAS, night_sprites, 2350, true)
	# Person contact shadow + gold ring: same ellipses, two draws total.
	var ellipse := ArrayMesh.new()
	var verts := PackedVector2Array([Vector2.ZERO])
	var indices := PackedInt32Array()
	for i in range(24):
		var a := i * TAU / 24.0
		verts.append(Vector2(cos(a), sin(a)))
	for i in range(24):
		indices.append_array([0, 1 + i, 1 + (i + 1) % 24])
	var arrays := []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = verts
	arrays[Mesh.ARRAY_INDEX] = indices
	ellipse.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
	for pair in [[1450, Color(0, 0, 0, 0.52)], [1451, Color(1, 0.85, 0.45, 0.38)]]:
		var pmm := MultiMesh.new()
		pmm.transform_format = MultiMesh.TRANSFORM_2D
		pmm.use_colors = true
		pmm.mesh = ellipse
		pmm.instance_count = person_roots1611.size()
		pmm.custom_aabb = AABB(Vector3(-600, -600, 0), Vector3(W + 1200, H + 1200, 1))
		var pmmi := MultiMeshInstance2D.new()
		pmmi.multimesh = pmm
		pmmi.z_index = int(pair[0])
		pmmi.z_as_relative = false
		add_child(pmmi)
		for i in person_roots1611.size():
			pmm.set_instance_color(i, pair[1])
		if int(pair[0]) == 1450:
			person_shadow_mm1611 = pmm
		else:
			person_ring_mm1611 = pmm
	_sync_person1611()

func _sync_person1611() -> void:
	if person_shadow_mm1611 == null:
		return
	for i in person_roots1611.size():
		var root: Node2D = person_roots1611[i]
		if not root.visible:
			person_shadow_mm1611.set_instance_transform_2d(i, Transform2D(Vector2.ZERO, Vector2.ZERO, Vector2(-9999, -9999)))
			person_ring_mm1611.set_instance_transform_2d(i, Transform2D(Vector2.ZERO, Vector2.ZERO, Vector2(-9999, -9999)))
			continue
		var shadow: Polygon2D = root.get_meta("shadow")
		person_shadow_mm1611.set_instance_transform_2d(i, Transform2D(Vector2(44.0 * shadow.scale.x, 0), Vector2(0, 15.0 * shadow.scale.y), root.position + Vector2(0, 4)))
		person_ring_mm1611.set_instance_transform_2d(i, Transform2D(Vector2(52, 0), Vector2(0, 18), root.position + Vector2(0, 5)))

func _ambient_sprite(tex: Texture2D, pos: Vector2, scale_value: float, z: int, tint: Color) -> Sprite2D:
	var g := Sprite2D.new()
	g.texture = tex
	g.position = pos
	g.scale = Vector2.ONE * scale_value
	g.z_index = z
	g.modulate = tint
	g.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST # v1610 living sprites nearest: measured cheaper, same entities/detail
	g.visible = false
	# v1611 not added as its own draw: _build_batches1611 draws every
	# ambient entity as one MultiMesh instance with its own transform,
	# colour, phase and visibility. Same entity, far fewer draw calls.
	return g


# Exterior identity per building: sign plaque with service icon + name,
# themed awning strip and lantern colour at the front door. Interior
# services stay inside the building; nothing service-like is outside
# except the logical sign, awning and door lantern.
const THEME_COLORS := [
	Color(1, 0.45, 0.20), Color(0.25, 0.95, 0.75), Color(1, 0.80, 0.45),
	Color(0.65, 0.45, 1), Color(0.30, 0.65, 1), Color(1, 0.55, 0.15),
	Color(0.35, 0.95, 0.55), Color(0.85, 0.65, 0.35), Color(1, 0.35, 0.35),
	Color(0.40, 0.60, 1), Color(0.80, 0.45, 1),
]
func _build_identity() -> void:
	# Full exterior redesign per building identity (Eron order): a small
	# hanging wooden sign beside the door (never a huge covering plaque),
	# a themed banner pair on the facade, a roof crest icon, and a logical
	# yard marker. Interior services stay inside.
	for i in BUILDINGS.size():
		var door: Vector2 = BUILDINGS[i][4]
		var theme: Color = THEME_COLORS[i]
		var dark := Color(theme.r * 0.45, theme.g * 0.45, theme.b * 0.55, 0.95)
		# hanging sign post beside the door
		var post := Polygon2D.new()
		post.polygon = PackedVector2Array([door + Vector2(96, -150), door + Vector2(104, -150), door + Vector2(104, 4), door + Vector2(96, 4)])
		post.color = Color(0.24, 0.15, 0.10, 1)
		post.z_index = int(door.y) + 40
		identity_rects1611.append([Rect2(door + Vector2(96, -150), Vector2(8, 154)), post.color])
		var arm := Polygon2D.new()
		arm.polygon = PackedVector2Array([door + Vector2(58, -150), door + Vector2(104, -150), door + Vector2(104, -142), door + Vector2(58, -142)])
		arm.color = Color(0.24, 0.15, 0.10, 1)
		arm.z_index = int(door.y) + 41
		identity_rects1611.append([Rect2(door + Vector2(58, -150), Vector2(46, 8)), arm.color])
		var board := Polygon2D.new()
		board.polygon = PackedVector2Array([door + Vector2(38, -140), door + Vector2(92, -140), door + Vector2(92, -92), door + Vector2(38, -92)])
		board.color = Color(0.13, 0.09, 0.17, 0.94)
		board.z_index = int(door.y) + 42
		identity_rects1611.append([Rect2(door + Vector2(38, -140), Vector2(54, 48)), board.color])
		var rim := Line2D.new()
		rim.points = PackedVector2Array([door + Vector2(38, -140), door + Vector2(92, -140), door + Vector2(92, -92), door + Vector2(38, -92), door + Vector2(38, -140)])
		rim.width = 3.0
		rim.default_color = theme
		rim.z_index = int(door.y) + 43
		identity_rects1611.append([Rect2(door + Vector2(38, -141.5), Vector2(54, 3)), rim.default_color])
		identity_rects1611.append([Rect2(door + Vector2(38, -93.5), Vector2(54, 3)), rim.default_color])
		identity_rects1611.append([Rect2(door + Vector2(36.5, -140), Vector2(3, 48)), rim.default_color])
		identity_rects1611.append([Rect2(door + Vector2(90.5, -140), Vector2(3, 48)), rim.default_color])
		var icon := Sprite2D.new()
		icon.texture = load("res://assets/city1596/" + BUILDING_IDS[i] + ".png")
		icon.scale = Vector2.ONE * 0.34
		icon.position = door + Vector2(65, -116)
		icon.z_index = int(door.y) + 44
		icon.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
		identity_icons1611.append([icon.texture, icon.position, 0.34, Color.WHITE])
		# facade banner pair in the building identity colour
		for side in [-1.0, 1.0]:
			var banner := Polygon2D.new()
			var bx: float = door.x + side * 118.0
			banner.polygon = PackedVector2Array([Vector2(bx - 17, door.y - 196), Vector2(bx + 17, door.y - 196), Vector2(bx + 17, door.y - 118), Vector2(bx, door.y - 98), Vector2(bx - 17, door.y - 118)])
			banner.color = dark
			banner.z_index = int(door.y) + 30
			identity_banners1611.append([Vector2(bx, door.y - 147), banner.color])
			var stripe := Polygon2D.new()
			stripe.polygon = PackedVector2Array([Vector2(bx - 17, door.y - 196), Vector2(bx + 17, door.y - 196), Vector2(bx + 17, door.y - 182), Vector2(bx - 17, door.y - 182)])
			stripe.color = theme
			stripe.z_index = int(door.y) + 31
			identity_rects1611.append([Rect2(Vector2(bx - 17, door.y - 196), Vector2(34, 14)), stripe.color])
			var bicon := Sprite2D.new()
			bicon.texture = icon.texture
			bicon.scale = Vector2.ONE * 0.20
			bicon.position = Vector2(bx, door.y - 148)
			bicon.z_index = int(door.y) + 32
			bicon.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
			identity_icons1611.append([bicon.texture, bicon.position, 0.20, Color.WHITE])
		# roof crest: identity icon high on the facade, softly glowing
		var crest := Sprite2D.new()
		crest.texture = icon.texture
		crest.scale = Vector2.ONE * 0.46
		crest.position = door + Vector2(0, -252)
		crest.z_index = int(door.y) + 35
		crest.modulate = Color(1, 1, 1, 0.96)
		crest.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
		identity_icons1611.append([crest.texture, crest.position, 0.46, crest.modulate])
		var crest_glow := Sprite2D.new()
		crest_glow.texture = GLOW
		crest_glow.position = crest.position
		crest_glow.scale = Vector2.ONE * 0.85
		crest_glow.z_index = int(door.y) + 34
		crest_glow.modulate = Color(theme.r, theme.g, theme.b, 0.40)
		add_child(crest_glow)
		crest_glow.visible = false
		glows.append(crest_glow)
		# door lanterns in the building theme colour
		for side in [-1.0, 1.0]:
			var lamp := Sprite2D.new()
			lamp.texture = GLOW
			lamp.position = door + Vector2(side * 72.0, -70)
			lamp.scale = Vector2.ONE * 0.52
			lamp.z_index = int(door.y) + 45
			lamp.modulate = Color(theme.r, theme.g, theme.b, 0.75)
			add_child(lamp)
			lamp.visible = false
			glows.append(lamp)

func _build_living_extras() -> void:
	# Chimney smoke rising from smithy, inn, market, stable and clinic.
	for anchor in [Vector2(910, 1300), Vector2(520, 1010), Vector2(3380, 420), Vector2(2500, 1080), Vector2(1380, 1030), Vector2(2980, 180)]:
		for i in range(3):
			var g := _ambient_sprite(SMOKE, anchor, 0.34, 3300, Color(0.82, 0.78, 0.95, 0.34))
			smokes.append([g, anchor, rng.randf(), rng.randf_range(0.75, 1.15)])
	# Birds crossing above roofs and the river.
	for i in range(7):
		var home := Vector2(rng.randf_range(500, 3600), rng.randf_range(260, 900))
		var g := _ambient_sprite(BIRD, home, rng.randf_range(0.28, 0.42), 3400, Color(0.9, 0.92, 1, 0.92))
		birds.append([g, home, rng.randf() * TAU, rng.randf_range(55, 95)])
	# Butterflies around flower gardens.
	for anchor in [Vector2(1660, 760), Vector2(2300, 760), Vector2(1120, 1240), Vector2(1720, 1540), Vector2(2580, 1540), Vector2(820, 1760), Vector2(3000, 1240), Vector2(1320, 940)]:
		for i in range(2):
			var g := _ambient_sprite(BUTTERFLY, anchor, 0.27, 3350, Color(1, 0.82, 1, 0.95))
			butterflies.append([g, anchor + Vector2(rng.randf_range(-90, 90), rng.randf_range(-55, 55)), rng.randf() * TAU])
	# Leaves drifting from trees and gardens.
	for i in range(20):
		var g := _ambient_sprite(LEAF, Vector2(rng.randf_range(260, W - 260), rng.randf_range(220, H - 220)), rng.randf_range(0.24, 0.40), 3320, Color(0.9, 1, 0.92, 0.88))
		leaves.append([g, rng.randf_range(0.7, 1.35), rng.randf() * TAU])
	# Fountain and river ripples.
	for anchor in [Vector2(2048, 980), Vector2(3020, 900), Vector2(3120, 1400), Vector2(3560, 1780)]:
		for i in range(3):
			var g := _ambient_sprite(RIPPLE, anchor, 0.45, 3150, Color(0.65, 0.9, 1, 0.45))
			ripples.append([g, anchor, rng.randf()])
	# Crystal and window light breathing without changing the reference art.
	for anchor in [Vector2(1510, 420), Vector2(2048, 180), Vector2(2048, 1900), Vector2(400, 900), Vector2(3800, 900), Vector2(2480, 420)]:
		var g := _ambient_sprite(GLOW, anchor, 0.85, 3250, Color(0.72, 0.45, 1, 0.28))
		crystal_glows.append(g)

	# Exact warm/crystal light anchors measured from Eron's reference with
	# NumPy + SciPy; small additive-looking glows, reference art unchanged.
	for anchor in [[1960,560],[2140,560],[900,840],[3450,650],[1010,1560],[2270,1400],[2910,600],[590,1240],[1450,1240],[3490,1180]]:
		var g := _ambient_sprite(GLOW, Vector2(anchor[0], anchor[1]), 0.48, 3240, Color(1, 0.72, 0.36, 0.20))
		crystal_glows.append(g)
	for anchor in [[1510,300],[2048,150],[2048,1960],[400,860],[3800,860],[1220,300]]:
		var g := _ambient_sprite(GLOW, Vector2(anchor[0], anchor[1]), 0.58, 3245, Color(0.72, 0.45, 1, 0.20))
		crystal_glows.append(g)

	# v1598 grass/flowers ONLY on true ground: v1597 scattered them
	# anywhere except fountain+cross roads, so tufts grew on roofs,
	# walls and cobble (live v1597). Now every building/gate/bridge/
	# wall entity rect (grown), the avenue, east-west road, fountain
	# plaza, river and wall ring are excluded, canopy blobs are gone,
	# tufts are smaller and fewer. Depth by ground line.
	var placed1598 := 0
	var guard1598 := 0
	while placed1598 < 240 and guard1598 < 9000:
		guard1598 += 1
		var p := Vector2(rng.randf_range(240, W - 240), rng.randf_range(220, H - 220))
		if p.distance_to(Vector2(2048, 980)) < 400.0: continue
		if absf(p.x - 2048.0) < 290.0 or absf(p.y - 1040.0) < 230.0: continue
		var wall_d := Vector2((p.x - W / 2.0) / 1880.0, (p.y - 1140.0) / 1040.0).length()
		if wall_d > 0.90: continue
		var blocked := false
		for r in entity_rects:
			if (r as Rect2).grow_individual(46.0, 84.0, 46.0, 30.0).has_point(p):
				blocked = true
				break
		if blocked: continue
		for i in RIVER.size() - 1:
			if Geometry2D.get_closest_point_to_segment(p, RIVER[i], RIVER[i + 1]).distance_to(p) < 190.0:
				blocked = true
				break
		if blocked: continue
		for b in BUILDINGS:
			if p.distance_to(b[4]) < 150.0:
				blocked = true
				break
		if blocked: continue
		var kind := placed1598 % 10
		var tex: Texture2D = GRASS1597 if kind < 7 else FLOWER1597
		var sc := rng.randf_range(0.34, 0.58) if kind < 7 else rng.randf_range(0.36, 0.55)
		var g := _ambient_sprite(tex, p, sc, 1200 + int(p.y / 128.0) * 128, Color(1, 1, 1, 0.92)) # v1610 depth bands: same tufts/gust, same-texture batching
		g.offset = Vector2(0, -tex.get_height() / 2.0)
		g.visible = true
		living_sway.append([g, rng.randf() * TAU, rng.randf_range(0.7, 1.3)])
		placed1598 += 1

func _night_factor() -> float:
	return clampf(glow_boost / 6.20, 0.0, 1.0)

func _build_night() -> void:
	# v1582 Eron night-photo lights exactly: every light is a shaped
	# sprite extracted from his own night photo (core, colour, halo,
	# ground/wall pool, river/fountain reflection, crystal, window,
	# lamp, torch, fire), placed at the same real place with the same
	# measured intensity, additive and living (warm fire/torch flicker,
	# crystal/water slow pulse). No fabricated blurry glow, no square
	# frame, no pasted picture, no invented moon/stars.
	var add_mat := CanvasItemMaterial.new()
	add_mat.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD
	for li in PLD.CITY_LIGHTS:
		var at := AtlasTexture.new()
		at.atlas = PHOTO_ATLAS
		at.region = Rect2(float(li[4]), float(li[5]), float(li[6]), float(li[7]))
		var g := Sprite2D.new()
		g.texture = at
		var wdt := (float(li[2]) - float(li[0])) * W
		var hgt := (float(li[3]) - float(li[1])) * H
		g.position = Vector2((float(li[0]) + float(li[2])) * 0.5 * W, (float(li[1]) + float(li[3])) * 0.5 * H)
		g.scale = Vector2(wdt * 1.05 / float(li[6]), hgt * 1.05 / float(li[7])) # v1587 exact photo size, not fire
		g.z_index = 2350
		g.visible = false
		g.material = add_mat
		g.modulate = Color(1.18, 1.08, 0.95, 0) if int(li[8]) == 0 else (Color(1.05, 0.95, 1.18, 0) if int(li[8]) == 1 else Color(0.95, 1.08, 1.18, 0)) # v1587 natural photo colour
		g.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
		add_child(g)
		var pool := Sprite2D.new()
		pool.texture = at
		pool.position = g.position + Vector2(0, hgt * 0.42)
		pool.scale = Vector2(wdt * 2.4 / float(li[6]), hgt * 1.10 / float(li[7])) # v1587 light spreads over road/wall/building/ground
		pool.z_index = 2349
		pool.material = add_mat
		pool.modulate = g.modulate
		pool.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
		add_child(pool)
		night_lights.append([pool, float(li[9]) * 0.30, rng.randf() * TAU, 0.06, 3.0])
		var warm := int(li[8]) == 0
		night_lights.append([g, float(li[9]) * 0.85, rng.randf() * TAU, 0.03 if warm else 0.02, 2.5 if warm else 1.5]) # v1587 calm natural flicker


func _phase_name() -> String:
	if game_hour >= 5.0 and game_hour < 7.5:
		return "سپیده‌دم"
	if game_hour >= 7.5 and game_hour < 17.0:
		return "روز"
	if game_hour >= 17.0 and game_hour < 19.5:
		return "غروب"
	return "شب"

func _update_clock_label() -> void:
	if not clock_label:
		return
	var hh := int(game_hour) % 24
	var mm := int((game_hour - floorf(game_hour)) * 60.0)
	clock_label.text = "%s  %02d:%02d" % [_phase_name(), hh, mm]

func _apply_day_cycle() -> void:
	var a: Array = DAY_KEYS[0]
	var b: Array = DAY_KEYS[DAY_KEYS.size() - 1]
	for i in range(DAY_KEYS.size() - 1):
		if game_hour >= float(DAY_KEYS[i][0]) and game_hour <= float(DAY_KEYS[i + 1][0]):
			a = DAY_KEYS[i]
			b = DAY_KEYS[i + 1]
			break
	var span := maxf(float(b[0]) - float(a[0]), 0.001)
	var t := clampf((game_hour - float(a[0])) / span, 0.0, 1.0)
	t = t * t * (3.0 - 2.0 * t)
	if canvas_mod:
		canvas_mod.color = (a[1] as Color).lerp(b[1], t)
	if world_env:
		world_env.adjustment_brightness = lerpf(float(a[2]), float(b[2]), t)
		world_env.adjustment_saturation = lerpf(float(a[3]), float(b[3]), t)
	glow_boost = lerpf(float(a[4]), float(b[4]), t)
	var lift := lerpf(float(a[5]), float(b[5]), t)
	for sp in person_sprites:
		(sp as Sprite2D).modulate = Color(lift, lift * 0.985, lift * 0.955)
	_update_clock_label()

func _view_rect() -> Rect2:
	var vp := get_viewport_rect().size
	var half := vp / (2.0 * camera.zoom.x)
	return Rect2(hero.position - half, half * 2.0).grow(90.0)

func _update_culling() -> void:
	var view := _view_rect()
	for item in cullables:
		var node: CanvasItem = item[0]
		var rect: Rect2 = item[1]
		node.visible = view.intersects(rect)

func _segment_distance(p: Vector2, a: Vector2, b: Vector2) -> float:
	var ab := b - a
	var t := clampf((p - a).dot(ab) / maxf(ab.length_squared(), 0.001), 0.0, 1.0)
	return p.distance_to(a + ab * t)

func _build_hud() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	fps_bg = PanelContainer.new()
	var fsb := StyleBoxFlat.new()
	fsb.bg_color = Color(0.08, 0.05, 0.18, 0.78)
	fsb.border_color = Color(0.95, 0.78, 0.42, 0.9)
	fsb.set_border_width_all(2)
	fsb.set_corner_radius_all(12)
	fsb.content_margin_left = 14
	fsb.content_margin_right = 14
	fsb.content_margin_top = 5
	fsb.content_margin_bottom = 5
	fps_bg.add_theme_stylebox_override("panel", fsb)
	fps_bg.position = Vector2(12, 10)
	fps_bg.custom_minimum_size = Vector2(230, 40)
	layer.add_child(fps_bg)
	fps_label = Label.new()
	fps_label.add_theme_font_override("font", FONT)
	fps_label.add_theme_font_size_override("font_size", 21)
	fps_label.add_theme_color_override("font_color", Color(1, 0.95, 0.8))
	fps_label.clip_text = false
	fps_label.autowrap_mode = TextServer.AUTOWRAP_OFF
	fps_label.text = "فریم -- - نسخه 1669"
	fps_bg.add_child(fps_label)
	# Moon and stars on the city screen at night (Eron night design).
	var add_mat := CanvasItemMaterial.new()
	add_mat.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD
	for i in range(36):
		var st := Sprite2D.new()
		st.texture = GLOW
		st.position = Vector2(rng.randf_range(20, 1000), rng.randf_range(16, 240))
		st.scale = Vector2.ONE * rng.randf_range(0.05, 0.12)
		st.modulate = Color(1.5, 1.55, 1.9, 0.0)
		st.visible = false
		st.material = add_mat
		layer.add_child(st)
		hud_stars.append([st, rng.randf() * TAU])
	hud_moon = Sprite2D.new()
	hud_moon.texture = GLOW
	hud_moon.position = Vector2(118, 96)
	hud_moon.scale = Vector2.ONE * 1.5
	hud_moon.modulate = Color(0.8, 0.9, 1.6, 0.0)
	hud_moon.visible = false
	hud_moon.material = add_mat
	layer.add_child(hud_moon)
	hud_moon_core = Sprite2D.new()
	hud_moon_core.texture = GLOW
	hud_moon_core.position = Vector2(118, 96)
	hud_moon_core.scale = Vector2.ONE * 0.55
	hud_moon_core.modulate = Color(2.0, 2.05, 2.3, 0.0)
	hud_moon_core.visible = false
	hud_moon_core.material = add_mat
	layer.add_child(hud_moon_core)
	# Game clock, top centre: phase + HH:MM, always visible.
	clock_bg = PanelContainer.new()
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.08, 0.05, 0.18, 0.72)
	sb.border_color = Color(0.95, 0.78, 0.42, 0.9)
	sb.set_border_width_all(2)
	sb.set_corner_radius_all(16)
	sb.content_margin_left = 10
	sb.content_margin_right = 10
	sb.content_margin_top = 3
	sb.content_margin_bottom = 3
	clock_bg.add_theme_stylebox_override("panel", sb)
	clock_bg.position = Vector2(1024 / 2.0 - 105, 10)
	layer.add_child(clock_bg)
	clock_label = Label.new()
	clock_label.add_theme_font_override("font", FONT)
	clock_label.add_theme_font_size_override("font_size", 16) # v1621 small clock font only, exact bright v1611 city otherwise # v1605 live: giant clock covered fountain
	clock_label.add_theme_color_override("font_color", Color(1, 0.95, 0.82))
	clock_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	clock_bg.add_child(clock_label)
	_update_clock_label()
	interact_btn = Button.new()
	interact_btn.text = "ورود"
	interact_btn.add_theme_font_override("font", FONT)
	interact_btn.add_theme_font_size_override("font_size", 26)
	interact_btn.position = Vector2(1024 - 150, 576 - 150)
	interact_btn.size = Vector2(118, 64)
	interact_btn.visible = false
	interact_btn.pressed.connect(_try_interact)
	layer.add_child(interact_btn)
	mini = Node2D.new()
	mini.position = Vector2(1024 - 174, 12)
	mini.set_script(preload("res://scripts/minimap.gd"))
	layer.add_child(mini)
	var joy_bg := Polygon2D.new()
	joy_base = joy_bg
	var pts := PackedVector2Array()
	for i in range(28):
		var a := i * TAU / 28.0
		pts.append(Vector2(cos(a) * 50.0, sin(a) * 50.0))
	joy_bg.polygon = pts
	joy_bg.color = Color(0.1, 0.06, 0.2, 0.5)
	joy_bg.position = JOY_HOME
	layer.add_child(joy_bg)
	var knob := Polygon2D.new()
	joy_knob = knob
	var kpts := PackedVector2Array()
	for i in range(24):
		var a := i * TAU / 24.0
		kpts.append(Vector2(cos(a) * 23.0, sin(a) * 23.0))
	knob.polygon = kpts
	knob.color = Color(0.95, 0.8, 0.45, 0.9)
	knob.position = joy_bg.position
	layer.add_child(knob)

func _layout_hud() -> void:
	_apply_render_cap()
	var vp := get_viewport_rect().size
	JOY_HOME = Vector2(82, vp.y - 82)
	joy_center = JOY_HOME
	if not joy_mouse_active and not joy_touch_active:
		joy_origin = JOY_HOME
		if joy_base:
			joy_base.position = JOY_HOME
		if joy_knob:
			joy_knob.position = JOY_HOME
	if clock_bg:
		clock_bg.position = Vector2(vp.x / 2.0 - 105, 10)
	if interact_btn:
		interact_btn.position = Vector2(vp.x - 150, vp.y - 150)
	if mini and not bool(mini.get("expanded")):
		mini.position = Vector2(vp.x - 174, 12)
	if camera and not OS.has_environment("ETRANOM_SHOT_WIDE"):
		camera.zoom = Vector2.ONE * clampf(vp.y / 1160.0, 0.42, 1.35)

func _send_ready() -> void:
	if OS.has_feature("web"):
		# v1648 CITY-NO-PAINTED-REPORT root (live v1647 city black):
		# the painted report was posted only AFTER
		# get_viewport().get_texture().get_image() GPU readback. On the
		# live web renderer that readback can fail/abort this function,
		# so neither painted nor ready was ever posted, while FPS/state
		# (separate code) stayed alive and the parent inferred ready
		# from progress and showed a black city. Now the drawn-frame
		# painted report (mean=-1 = readback not yet proven) and ready
		# are posted FIRST, unconditionally, every call; brightness
		# readback runs afterwards in its own function and can never
		# destroy the report. Readback stops once bright is proven, so
		# repeated GPU readback cannot stall/blacken presentation.
		# v1669 sixteen city errors: ready carries exact scene proof
		# (hero/buildings/lights/camera/environment/node counts) so the
		# parent never promotes an empty/black frame and the red panel
		# names the exact missing node instead of guessing.
		if camera and not camera.is_current():
			camera.make_current() # CITY-CAMERA-BLACK
		if hero:
			hero.visible = true # CITY-HERO-MISSING
		if canvas_mod and canvas_mod.color.get_luminance() < 0.30:
			canvas_mod.color = Color(0.42, 0.44, 0.80) # CITY-ENV-BLACK/MEAN-DARK floor
		var proof1669 := {"type": "etranom-godot-painted", "mean": -1.0, "hour": game_hour, "version": "v1677", "hero": 1 if hero and hero.visible else 0, "buildings": BUILDINGS.size(), "entities": ENTITIES.size(), "lights": night_lights.size() + glows.size(), "camera": 1 if camera and camera.is_current() else 0, "env": canvas_mod.color.get_luminance() if canvas_mod else 0.0, "nodes": get_child_count()}
		JavaScriptBridge.eval("try{if(window.parent&&window.parent!==window)window.parent.postMessage(" + JSON.stringify(proof1669) + ",location.origin)}catch(e){}")
		painted_sent1647 += 1
		JavaScriptBridge.eval("try{if(window.parent&&window.parent!==window){window.parent.postMessage({type:'etranom-godot-ready',version:'v1677'},location.origin);if(window.parent.__godotReady1569)window.parent.__godotReady1569()}}catch(e){}")
		_send_painted_mean1648() # v1669 mean repeats until ack; one dark first readback never traps city

func _send_painted_mean1648() -> void:
	# v1654 BOOT-CITY-READY root: readback ran in _process before the frame was drawn, so viewport image was black/empty and bright proof never arrived; wait for frame_post_draw first. Failure here must never affect entry.
	if painted_pending and Time.get_ticks_msec() - painted_pending_since < 3000:
		return
	painted_pending = true
	painted_pending_since = Time.get_ticks_msec()
	painted_pending = false # v1674 read last drawn viewport texture now; awaiting frame_post_draw in a throttled iframe locked painted reports forever
	var mean := -1.0
	var img := get_viewport().get_texture().get_image()
	if img and img.get_width() > 8 and img.get_height() > 8:
		var total := 0.0
		var n := 0
		var step_x := maxi(1, img.get_width() / 24)
		var step_y := maxi(1, img.get_height() / 16)
		var yy := step_y / 2
		while yy < img.get_height():
			var xx := step_x / 2
			while xx < img.get_width():
				var c := img.get_pixel(xx, yy)
				total += (c.r + c.g + c.b) / 3.0
				n += 1
				xx += step_x
			yy += step_y
		if n > 0:
			mean = total / float(n)
	if mean >= 0.03:
		painted_reports += 1
	if true: # v1674 always report exact mean (incl -1 readback-unavailable) with scene proof
		JavaScriptBridge.eval("try{if(window.parent&&window.parent!==window)window.parent.postMessage({type:'etranom-godot-painted',mean:" + str(mean) + ",hour:" + str(game_hour) + ",version:'v1677',hero:" + str(1 if hero and hero.visible else 0) + ",buildings:" + str(BUILDINGS.size()) + ",entities:" + str(ENTITIES.size()) + ",lights:" + str(night_lights.size() + glows.size()) + ",camera:" + str(1 if camera and camera.is_current() else 0) + ",env:" + str(canvas_mod.color.get_luminance() if canvas_mod else 0.0) + ",nodes:" + str(get_child_count()) + "},location.origin)}catch(e){}")

func _transition(scene_id: String, px: float, py: float, building_id: String) -> void:
	if transitioning:
		return
	transitioning = true
	if OS.has_feature("web"):
		var payload := JSON.stringify({"type": "etranom-godot-travel", "scene": scene_id, "px": px, "py": py, "building": building_id})
		JavaScriptBridge.eval("if(window.parent&&window.parent!==window){window.parent.postMessage(" + payload + ",location.origin)}")
	transitioning = false

const GATE_NAMES := {"outside": "دروازهٔ بیرون شهر", "grainfield": "دروازهٔ گرین‌فیلد", "rootwood": "دروازهٔ روت‌وود", "ironhollow": "دروازهٔ آیرون‌هالو"}
func _entrance_target() -> Array:
	# v1627 Eron: interact button shows ONLY the exact door/gate name when
	# truly near it, never flickers, tap enters that exact place. No fountain.
	var cands: Array = []
	for i in BUILDINGS.size():
		var d := hero.position.distance_to(BUILDINGS[i][4])
		if d < 200.0:
			cands.append([d, "door:" + BUILDING_IDS[i], "ورود به " + str(BUILDINGS[i][0])])
	for g in GATE_POINTS:
		var d2 := hero.position.distance_to(g[1])
		if d2 < 230.0:
			cands.append([d2, "gate:" + str(g[0]), "ورود از " + GATE_NAMES[str(g[0])]])
	if cands.is_empty():
		interact_target = ""
		return []
	cands.sort_custom(func(a, b): return a[0] < b[0])
	for c in cands:
		if c[1] == interact_target and c[0] < cands[0][0] + 70.0:
			return c
	interact_target = cands[0][1]
	return cands[0]

func _nearest_door() -> int:
	var t := _entrance_target()
	if t.size() > 1 and str(t[1]).begins_with("door:"):
		return BUILDING_IDS.find(str(t[1]).substr(5))
	return -1

func _try_interact() -> void:
	var t := _entrance_target()
	if t.is_empty():
		return
	var key := str(t[1])
	if key.begins_with("door:"):
		_transition("in", 704.0, 1490.0, key.substr(5))
		return
	for g in GATE_POINTS:
		if str(g[0]) == key.substr(5):
			_transition(str(g[0]), float(g[2]), float(g[3]), "")
			return

var _collide_rects: Array = []
func _collide(feet: Vector2) -> Vector2:
	if _collide_rects.is_empty():
		for b in BUILDINGS:
			_collide_rects.append([b[5], b[4]])
		for r in EXTRA_FOOT:
			_collide_rects.append([r, Vector2(-9999, -9999)])
	var rects := _collide_rects
	for item in rects:
		var r: Rect2 = item[0]
		var door: Vector2 = item[1]
		if r.has_point(feet):
			if absf(feet.x - door.x) < 58.0 and feet.y > door.y - 30.0:
				continue
			var left := feet.x - r.position.x
			var right := r.position.x + r.size.x - feet.x
			var top := feet.y - r.position.y
			var bottom := r.position.y + r.size.y - feet.y
			var m := minf(minf(left, right), minf(top, bottom))
			if m == left:
				feet.x = r.position.x - 2.0
			elif m == right:
				feet.x = r.position.x + r.size.x + 2.0
			elif m == top:
				feet.y = r.position.y - 2.0
			else:
				feet.y = r.position.y + r.size.y + 2.0
	# River is solid except on the two bridge decks.
	var on_bridge := Rect2(2620, 930, 560, 170).has_point(feet)
	if not on_bridge:
		for i in range(RIVER.size() - 1):
			if _segment_distance(feet, RIVER[i], RIVER[i + 1]) < 72.0:
				feet = hero.position
				break
	# Fountain basin ellipse; the path around it stays open.
	var fd := Vector2((feet.x - 2048.0) / 160.0, (feet.y - 980.0) / 86.0)
	if fd.length() < 1.0:
		var fn := fd.normalized() if fd.length() > 0.001 else Vector2.DOWN
		feet = Vector2(2048, 980) + Vector2(fn.x * 160.0, fn.y * 86.0)
	# Keeper NPCs are solid bodies, with room to pass beside them.
	for item in npcs:
		var npc: Node2D = item[0]
		var away := feet - npc.position
		if away.length() < 46.0 and away.length() > 0.001:
			feet = npc.position + away.normalized() * 46.0
	# Stay inside the circular wall. A gate corridor exists only at the
	# four real openings; the old whole-axis test let the hero walk along
	# y=1060 / x=centre onto the wall itself (live v1583).
	var c := Vector2(W / 2.0, 1140.0)
	var d := Vector2((feet.x - c.x) / 1880.0, (feet.y - c.y) / 1040.0)
	var in_north_gate := absf(feet.x - W / 2.0) < 120.0 and feet.y < 470.0
	var in_south_gate := absf(feet.x - W / 2.0) < 120.0 and feet.y > 1900.0
	var in_west_gate := absf(feet.y - 1040.0) < 105.0 and feet.x < 470.0
	var in_east_gate := absf(feet.y - 1040.0) < 105.0 and feet.x > W - 470.0
	var on_gate := in_north_gate or in_south_gate or in_west_gate or in_east_gate
	if d.length() > 0.965 and not on_gate:
		var nd := d.normalized()
		feet = c + Vector2(nd.x * 1880.0, nd.y * 1040.0) * 0.965
	feet.x = clampf(feet.x, 150.0, W - 150.0)
	feet.y = clampf(feet.y, 170.0, H - 150.0)
	return feet

func _process(delta: float) -> void:
	_sync_person1611()
	time += delta
	# v1594 DOM interact/attack buttons drive the city hero directly.
	flag_timer += delta
	travel_cooldown = maxf(0.0, travel_cooldown - delta)
	if flag_timer >= 0.05 and OS.has_feature("web"):
		# v1598: one combined eval at 20Hz (was three at 5Hz); a short
		# joystick drag now reaches the hero while it is still held.
		flag_timer = 0.0
		# v1605: direct window-object reads, no eval + JSON parse at 20Hz.
		if web_window == null:
			web_window = JavaScriptBridge.get_interface("window")
		if bool(web_window.__etranomInteract1594):
			web_window.__etranomInteract1594 = false
			_try_interact()
		if bool(web_window.__etranomAttack1594):
			web_window.__etranomAttack1594 = false
			attack_timer = 0.45
		if bool(web_window.__godotReadyAck1605) and painted_sent1647 > 0: # v1647 an ack arriving before the first painted report must never stop _send_ready
			ready_acked = true
		var pj = web_window.__etranomJoy1596
		if pj != null:
			var joy_age := Time.get_ticks_msec() - int(pj.t)
			dom_joy = Vector2(float(pj.x), float(pj.y)) if joy_age < 300 else Vector2.ZERO
	if attack_timer > 0.0:
		attack_timer -= delta
		if hero_sprite:
			var ap := 1.0 - attack_timer / 0.45
			hero_sprite.rotation = sin(ap * PI) * 0.38
			hero_sprite.position.x = sin(ap * PI) * 26.0
	elif hero_sprite and hero_sprite.position.x != 0.0:
		hero_sprite.position.x = 0.0
	if not OS.has_environment("ETRANOM_FREEZE_TIME"):
		game_hour = fmod(game_hour + delta * 24.0 / DAY_LENGTH_SEC, 24.0)
		var minute_key := int(game_hour * 60.0)
		if minute_key != last_day_minute:
			last_day_minute = minute_key
			_apply_day_cycle()
	fps_acc += delta
	fps_frames += 1
	fps_worst_delta = maxf(fps_worst_delta, delta)
	fps_report_acc += delta
	if fps_report_acc >= 0.5 and OS.has_feature("web"): # v1608 react in half a second, not a full second of lag
		# v1598 real measured city FPS for the parent badge (it froze
		# at the pre-city value while the old frame loop slept).
		var avg_fps := float(fps_frames) / maxf(fps_acc, 0.001)
		var worst_fps := 1.0 / maxf(fps_worst_delta, 0.001)
		var payload := JSON.stringify({"type": "etranom-godot-fps", "fps": Engine.get_frames_per_second(), "avg": avg_fps, "worst": worst_fps, "ms": 1000.0 / maxf(avg_fps, 1.0), "render": str(render_cap_target.x) + "x" + str(render_cap_target.y), "win": str(DisplayServer.window_get_size().x) + "x" + str(DisplayServer.window_get_size().y), "soft": software_renderer})
		JavaScriptBridge.eval("try{if(window.parent&&window.parent!==window)window.parent.postMessage(" + payload + ",location.origin)}catch(e){}")
		# v1633 adaptive fill cap restored from bright v1611: sustained
		# low FPS steps rendered pixels down, fast devices step back up;
		# each resize re-presents the city canvas. Detail unchanged.
		if avg_fps < 26.0 and render_cap_px > render_cap_floor_px:
			render_cap_px = maxf(render_cap_floor_px, render_cap_px * 0.62)
			render_cap_target = Vector2i.ZERO
			_apply_render_cap()
		elif avg_fps > 55.0 and render_cap_px < 704.0 * 396.0:
			render_cap_px = minf(704.0 * 396.0, render_cap_px * 1.30)
			render_cap_target = Vector2i.ZERO
			_apply_render_cap()
		fps_report_acc = 0.0
		fps_acc = 0.0
		fps_frames = 0
		fps_worst_delta = 0.0
	fps_timer += delta
	if joy_vector != Vector2.ZERO and not joy_touch_active and not joy_mouse_active:
		joy_vector = Vector2.ZERO
	if joy_knob:
		joy_knob.position = joy_knob.position.lerp(joy_origin + joy_vector * 34.0, clampf(delta * 18.0, 0.0, 1.0))
	var dir := joy_vector
	if dom_joy.length() > 0.03:
		dir = dom_joy
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		dir.x -= 1
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		dir.x += 1
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		dir.y -= 1
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		dir.y += 1
	move_dir = dir.normalized() if dir.length() > 1.0 else dir
	if move_dir.length() < 0.08:
		move_dir = Vector2.ZERO
	if move_dir.length() > 0.0:
		# v1587 short drag must move visibly even at 3-4 FPS: minimum
		# speed factor, real-time distance, collision in <=20u substeps
		# (old 20u/frame cap made movement crawl at low FPS, live v1585).
		# v1589 axis-separated slide: a drag into the fountain/wall slides
		# along it instead of looking completely ineffective (live v1587).
		var speed_factor := maxf(move_dir.length(), 0.45)
		var remaining := 430.0 * speed_factor * minf(delta, 0.1) # v1605: 0.5 cap moved 215u in one low-FPS frame, through doors
		var before := hero.position
		while remaining > 0.0:
			var step_len := minf(remaining, 20.0)
			var step := move_dir.normalized() * step_len
			hero.position = _collide(hero.position + Vector2(step.x, 0.0))
			hero.position = _collide(hero.position + Vector2(0.0, step.y))
			remaining -= step_len
		moved_since_press += hero.position.distance_to(before)
	elif pending_impulse.length() > 1.0:
		# v1589 press+drag+release can land between two low-FPS frames;
		# the latched impulse still moves the hero visibly next frames.
		var step_len := minf(pending_impulse.length(), 430.0 * minf(delta, 0.1))
		var step := pending_impulse.normalized() * step_len
		hero.position = _collide(hero.position + Vector2(step.x, 0.0))
		hero.position = _collide(hero.position + Vector2(0.0, step.y))
		pending_impulse -= step
	hero.z_index = int(hero.position.y) + 1606
	if travel_cooldown <= 0.0 and move_dir.length() > 0.0:
		var door_i := _nearest_door()
		if door_i >= 0 and hero.position.distance_to(BUILDINGS[door_i][4]) < 78.0:
			travel_cooldown = 3.0
			_transition("in", 704.0, 1490.0, BUILDING_IDS[door_i])
		else:
			for g in GATE_POINTS:
				if hero.position.distance_to(g[1]) < 92.0:
					travel_cooldown = 3.0
					_transition(str(g[0]), float(g[2]), float(g[3]), "")
					break
	var walking := move_dir.length() > 0.0
	var bob := sin(time * (11.0 if walking else 2.2)) * (5.0 if walking else 1.6)
	if hero_sprite:
		hero_sprite.position.y = -75.0 + bob
		hero_sprite.rotation = sin(time * 11.0) * 0.055 if walking else sin(time * 2.2) * 0.010
		var step := absf(sin(time * 11.0)) if walking else 0.0
		var hero_base: float = hero.get_meta("base_scale")
		hero_sprite.scale = Vector2(hero_base * (1.0 + step * 0.02), hero_base * (1.0 - step * 0.035))
		if absf(move_dir.x) > 0.1:
			hero_sprite.flip_h = move_dir.x < 0.0
	if hero_shadow:
		var sh := 1.0 - absf(bob) * 0.012
		hero_shadow.scale = Vector2(sh, sh)
	# NPC idle breathing and a short patrol beside each door.
	npc_acc1610 += delta
	var npc_tick1610 := npc_acc1610 >= 0.05
	if npc_tick1610:
		npc_acc1610 = 0.0
	for item in (npcs if npc_tick1610 else []):
		var npc: Node2D = item[0]
		var home: Vector2 = item[1]
		var phase: float = item[2]
		npc.position = home + Vector2(sin(time * 0.42 + phase) * 34.0, cos(time * 0.31 + phase) * 10.0)
		npc.z_index = int(npc.position.y) + 1605
		var sp: Sprite2D = npc.get_meta("sprite")
		sp.position.y = -69.0 + sin(time * 2.4 + phase) * 2.2
		sp.rotation = sin(time * 3.4 + phase) * 0.035
		var npc_base: float = npc.get_meta("base_scale")
		sp.scale = Vector2(npc_base, npc_base * (1.0 - absf(sin(time * 3.4 + phase)) * 0.025))
		sp.flip_h = cos(time * 0.42 + phase) < 0.0
	cull_timer += delta
	if cull_timer > 0.25:
		cull_timer = 0.0
		_update_culling()
	# door labels only when near the door — never covering the city
	for item in (door_labels if npc_tick1610 else []):
		var dl: Label = item[0]
		var door: Vector2 = item[1]
		var near := hero.position.distance_to(door) < 340.0
		dl.modulate.a = lerpf(dl.modulate.a, 1.0 if near else 0.0, 0.30)
		dl.visible = dl.modulate.a > 0.02
	for item in (door_glows if npc_tick1610 else []):
		var dg: Sprite2D = item[0]
		var door: Vector2 = item[1]
		var near_amount := clampf(1.0 - hero.position.distance_to(door) / 360.0, 0.0, 1.0)
		dg.visible = near_amount > 0.0 and glow_boost > 0.02
		dg.modulate.a = lerpf(dg.modulate.a, clampf(near_amount * (0.42 + 0.12 * sin(time * 4.0)) * glow_boost, 0.0, 0.95), 0.35)
		var ds := 0.55 + near_amount * 0.20
		dg.scale = Vector2(ds, ds * 1.30)
	ambient_acc += delta
	if ambient_acc >= 0.1: # v1606 living motion 10Hz (2Hz made wing-flap/grass steppy), heavy glow arrays 2Hz below
		var ambient_delta := ambient_acc
		ambient_acc = 0.0
		# living light, staggered phases
		var glow_view := _view_rect()
		# v1605 FPS: in full day the glow/crystal/night arrays (~600
		# items) were re-hidden every ambient tick; touch them only on
		# the day<->night transition. Living motion unchanged.
		ambient_slow1606 = (ambient_slow1606 + 1) % 5
		var slow1606 := ambient_slow1606 == 0
		var day_glow := _night_factor() > 0.03 and slow1606
		if day_glow or (slow1606 and ambient_day_glow_on):
			ambient_day_glow_on = day_glow
			for i in glows.size():
				var g: Sprite2D = glows[i]
				g.visible = _night_factor() > 0.03 and glow_view.has_point(g.position) # v1601 day transparent glow overdraw removed, night lights unchanged
				if g.visible:
					g.modulate.a = clampf((0.30 + 0.08 * sin(time * 2.6 + float(i) * 1.7)) * glow_boost, 0.0, 0.62) * (1.0 - _night_factor() * 0.9)
		for item in sparkles:
			var g: Sprite2D = item[0]
			var t := fmod(float(item[1]) + time * 0.016, 1.0)
			var seg := t * float(RIVER.size() - 1)
			var idx := int(seg)
			var spos1608: Vector2 = RIVER[idx].lerp(RIVER[idx + 1], seg - float(idx))
			var svis1608 := glow_view.has_point(spos1608)
			if svis1608:
				g.position = spos1608
				g.modulate.a = 0.35 + 0.30 * sin(time * 3.0 + t * 40.0)
			if g.visible != svis1608:
				g.visible = svis1608
		for item in petals:
			var g: Sprite2D = item[0]
			var sp: float = item[1]
			g.position += Vector2(sin(time * 1.3 + g.position.y * 0.01) * 26.0 + sin(time * 0.5 - g.position.x * 0.0011) * 30.0, 34.0 * sp) * ambient_delta # v1606 petals ride the gust
			g.rotation += ambient_delta * sp * 0.9
			if g.position.y > H - 120.0:
				g.position.y = 140.0
				g.position.x = rng.randf_range(300, W - 300)
			g.visible = glow_view.has_point(g.position)
		for item in spray:
			var g: Sprite2D = item[0]
			var t := fmod(float(item[1]) + time * 0.55, 1.0)
			var ppos1608 := Vector2(2048.0 + float(item[2]) * t, 880.0 - sin(t * PI) * 210.0)
			var pvis1608 := glow_view.has_point(ppos1608)
			if pvis1608:
				g.position = ppos1608
				g.modulate.a = 0.85 * (1.0 - t)
			if g.visible != pvis1608:
				g.visible = pvis1608
		# Deeper living city: smoke, birds, butterflies, leaves, ripples, crystals.
		var view := _view_rect()
		for item in smokes:
			var g: Sprite2D = item[0]
			var anchor: Vector2 = item[1]
			var mvis1608 := view.grow(220).has_point(anchor)
			if mvis1608: # v1608 cull first, smoke unchanged on screen
				var t := fmod(float(item[2]) + time * 0.10 * float(item[3]), 1.0)
				g.position = anchor + Vector2(sin(time * 0.9 + t * 5.0) * 22.0 * t, -190.0 * t)
				g.scale = Vector2.ONE * lerpf(0.28, 0.72, t)
				g.rotation = t * 0.7
				g.modulate.a = 0.36 * sin(t * PI)
			if g.visible != mvis1608:
				g.visible = mvis1608
		for item in birds:
			var g: Sprite2D = item[0]
			var home: Vector2 = item[1]
			var phase: float = item[2]
			var radius: float = item[3]
			var dpos1608 := home + Vector2(sin(time * 0.23 + phase) * radius * 4.2, sin(time * 0.71 + phase) * 34.0)
			var dvis1608 := view.grow(80).has_point(dpos1608) and _night_factor() < 0.5
			if dvis1608:
				g.position = dpos1608
				g.rotation = cos(time * 0.23 + phase) * 0.16
				g.scale.y = absf(g.scale.x) * (0.82 + 0.18 * sin(time * 9.0 + phase))
				g.flip_h = cos(time * 0.23 + phase) < 0.0
			if g.visible != dvis1608:
				g.visible = dvis1608
		for item in butterflies:
			var g: Sprite2D = item[0]
			var anchor: Vector2 = item[1]
			var phase: float = item[2]
			var bpos1608 := anchor + Vector2(sin(time * 0.83 + phase) * 72.0, sin(time * 1.37 + phase) * 38.0 - 28.0)
			var bvis1608 := view.grow(60).has_point(bpos1608)
			if bvis1608: # v1608 wing flap stays 10Hz on screen
				g.position = bpos1608
				var flap := 0.45 + 0.55 * absf(sin(time * 10.0 + phase))
				g.scale = Vector2(0.27 * flap, 0.27)
				g.rotation = sin(time * 1.1 + phase) * 0.28
			if g.visible != bvis1608:
				g.visible = bvis1608
		for item in leaves:
			var g: Sprite2D = item[0]
			var sp: float = item[1]
			var phase: float = item[2]
			g.position += Vector2(sin(time * 1.5 + phase) * 34.0, 42.0 * sp) * ambient_delta
			g.rotation += ambient_delta * sp * 1.4
			if g.position.y > H - 100.0:
				g.position.y = 150.0
				g.position.x = rng.randf_range(300, W - 300)
			g.visible = view.has_point(g.position)
		for item in ripples:
			var g: Sprite2D = item[0]
			var anchor: Vector2 = item[1]
			var rvis1608 := view.grow(120).has_point(anchor)
			if rvis1608:
				var t := fmod(float(item[2]) + time * 0.28, 1.0)
				g.position = anchor
				g.scale = Vector2(lerpf(0.28, 1.05, t), lerpf(0.28, 1.05, t))
				g.modulate.a = 0.48 * (1.0 - t)
			if g.visible != rvis1608:
				g.visible = rvis1608
		if day_glow or (slow1606 and ambient_crystal_on):
			ambient_crystal_on = day_glow
			for i in crystal_glows.size():
				var g: Sprite2D = crystal_glows[i]
				g.modulate.a = clampf((0.32 + 0.15 * sin(time * 2.1 + float(i) * 1.9)) * glow_boost, 0.0, 0.98) * (1.0 - _night_factor() * 0.9)
				var cs := 0.78 + 0.16 * sin(time * 1.6 + float(i))
				g.scale = Vector2.ONE * cs
				g.visible = _night_factor() > 0.03 and view.has_point(g.position) # v1601 crystal glow dusk/night only
		sway_phase = (sway_phase + 1) % 4 # v1601 stagger quarter tufts per tick
		for idx1598 in living_sway.size():
			if idx1598 % 4 != sway_phase: continue
			var item = living_sway[idx1598]
			var g: Sprite2D = item[0]
			var vis1608 := view.grow(90).has_point(g.position)
			if vis1608: # v1608 cull first: off-view tufts cost no transform invalidation, visible grass keeps full gust sway
				var gust1606 := 0.5 + 0.5 * sin(time * 0.5 - g.position.x * 0.0011 + g.position.y * 0.0004)
				g.rotation = sin(time * 1.6 * float(item[2]) + float(item[1])) * 0.055 + (gust1606 - 0.5) * 0.10
			if g.visible != vis1608:
				g.visible = vis1608
		var nf := _night_factor()
		if slow1606 and (nf > 0.02 or ambient_night_on):
			ambient_night_on = nf > 0.02
			for item in night_lights:
				var g: Node2D = item[0]
				g.modulate.a = clampf(float(item[1]) * nf * (1.0 - float(item[3]) + float(item[3]) * sin(time * float(item[4]) + float(item[2]))), 0.0, 1.0)
				g.visible = nf > 0.02 and view.grow(260).has_point(g.position)
			for item in stars:
				var g: Sprite2D = item[0]
				g.modulate.a = nf * (0.45 + 0.40 * sin(time * 2.4 + float(item[1])))
				g.visible = nf > 0.02
			for item in hud_stars:
				var g: Sprite2D = item[0]
				g.modulate.a = 0.0
				g.visible = false
			if hud_moon:
				hud_moon.modulate.a = 0.0
				hud_moon_core.modulate.a = 0.0
				hud_moon.visible = nf > 0.02
				hud_moon_core.visible = nf > 0.02
			if moon_glow:
				moon_glow.modulate.a = nf * 0.55
				moon_core.modulate.a = nf * 0.95
				moon_glow.visible = nf > 0.02
				moon_core.visible = nf > 0.02
	if ambient_acc == 0.0:
		_sync_batches1611() # v1611 instances follow the 10Hz living tick
	# Ready repeats until the parent acknowledges it, then stops forever;
	# a late parent listener still cannot miss it permanently.
	if not ready_acked:
		ready_timer += delta
		if ready_timer >= 2.0:
			ready_timer = 0.0
			ready_sent += 1
			_send_ready()
	if interact_btn and npc_tick1610 and not OS.has_feature("web"):
		var near_gate := false
		for g in GATE_POINTS:
			if hero.position.distance_to(g[1]) < 320.0:
				near_gate = true
		interact_btn.visible = _nearest_door() >= 0 or near_gate
	if fps_timer > 0.25: # v1627 interact label 4Hz exact door/gate only
		fps_timer = 0.0
		if OS.has_feature("web"):
			var _tgt := _entrance_target()
			var lbl := str(_tgt[2]) if _tgt.size() > 2 else ""
			var spayload := JSON.stringify({"type": "etranom-godot-state", "label": lbl, "fx": hero.position.x / W, "fy": hero.position.y / H})
			JavaScriptBridge.eval("try{if(window.parent&&window.parent!==window)window.parent.postMessage(" + spayload + ",location.origin)}catch(e){}")
		if not OS.has_feature("web"): # v1610 duplicate FPS/minimap hidden on web, never repainted
			fps_label.text = "فریم %d - نسخه 1654" % Engine.get_frames_per_second()
		if mini and not OS.has_feature("web"):
			mini.set("hero_frac", Vector2(hero.position.x / W, hero.position.y / H))
			mini.set("hero_dir", move_dir)
			mini.queue_redraw()


func _input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and event.keycode in [KEY_E, KEY_ENTER]:
		_try_interact()
	if event is InputEventMouseButton:
		var mb := event as InputEventMouseButton
		if mb.button_index == MOUSE_BUTTON_LEFT:
			if mb.pressed and mb.position.distance_to(JOY_HOME) < 170.0:
				joy_mouse_active = true
				moved_since_press = 0.0
				joy_origin = mb.position
				if joy_base:
					joy_base.position = joy_origin
				_set_joy(mb.position)
			elif not mb.pressed:
				joy_mouse_active = false
				if not joy_touch_active:
					_reset_joy()
	elif event is InputEventMouseMotion:
		var mm := event as InputEventMouseMotion
		if joy_mouse_active and (mm.button_mask & MOUSE_BUTTON_MASK_LEFT) != 0:
			_set_joy(mm.position)
	elif event is InputEventScreenTouch:
		var st := event as InputEventScreenTouch
		if st.pressed and not joy_touch_active and st.position.distance_to(JOY_HOME) < 180.0:
			joy_touch_active = true
			moved_since_press = 0.0
			joy_touch_index = st.index
			joy_origin = st.position
			if joy_base:
				joy_base.position = joy_origin
			_set_joy(st.position)
		elif not st.pressed and joy_touch_active and st.index == joy_touch_index:
			joy_touch_active = false
			joy_touch_index = -1
			if not joy_mouse_active:
				_reset_joy()
	elif event is InputEventScreenDrag:
		var sd := event as InputEventScreenDrag
		if joy_touch_active and sd.index == joy_touch_index:
			_set_joy(sd.position)
	if joy_knob:
		joy_knob.position = joy_origin + joy_vector * 34.0

func _set_joy(pos: Vector2) -> void:
	joy_vector = (pos - joy_origin) / 58.0
	if joy_vector.length() > 1.0:
		joy_vector = joy_vector.normalized()
	if joy_vector.length() < 0.08:
		joy_vector = Vector2.ZERO

func _reset_joy() -> void:
	if joy_vector.length() > 0.08 and moved_since_press < 160.0:
		pending_impulse = joy_vector.normalized() * (160.0 - moved_since_press)
	joy_vector = Vector2.ZERO
	joy_origin = JOY_HOME
	if joy_base:
		joy_base.position = JOY_HOME
	if joy_knob:
		joy_knob.position = JOY_HOME

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_FOCUS_OUT or what == NOTIFICATION_WM_WINDOW_FOCUS_OUT:
		joy_mouse_active = false
		joy_touch_active = false
		joy_touch_index = -1
		_reset_joy()
