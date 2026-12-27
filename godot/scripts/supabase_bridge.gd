extends Node
## Supabase bridge for the Godot build — SAME account and save as the live
## game. On the web it runs same-origin beside the main game, reuses the
## stored session (sb-<ref>-auth-token) and talks through the game's own
## /sb route, so entering Godot never signs the player out and the hero,
## coins and progress are the very same rows. The publishable key is public
## by design (row-level security protects the data); never a secret key.

const PROJECT_REF := "oqqhtctqzffglorurdhg"
const PUBLISHABLE_KEY := "sb_publishable_6-jModjPqRglQfAiHJc5iw_9Ifh-VAM"
const SESSION_KEY := "sb-oqqhtctqzffglorurdhg-auth-token"

var api_base := "https://oqqhtctqzffglorurdhg.supabase.co"
var access_token := ""
var refresh_token := ""
var expires_at := 0
var user_id := ""
var hero: Dictionary = {}
var save_data: Dictionary = {}
var save_revision = null
var status_text := ""

signal auth_done(ok: bool, message: String)
signal hero_loaded(ok: bool, message: String)
signal save_done(ok: bool, message: String)

func _ready() -> void:
	if OS.has_feature("web"):
		var origin = JavaScriptBridge.eval("location.origin")
		if typeof(origin) == TYPE_STRING and origin != "":
			api_base = origin + "/sb"
		_read_stored_session()

func _read_stored_session() -> void:
	if not OS.has_feature("web"):
		return
	var raw = JavaScriptBridge.eval("localStorage.getItem('" + SESSION_KEY + "') || ''")
	if typeof(raw) != TYPE_STRING or raw == "":
		return
	var ses = JSON.parse_string(raw)
	if ses is Dictionary:
		access_token = str(ses.get("access_token", ""))
		refresh_token = str(ses.get("refresh_token", ""))
		expires_at = int(ses.get("expires_at", 0))
		var user = ses.get("user", {})
		if user is Dictionary:
			user_id = str(user.get("id", ""))

func _store_session(ses: Dictionary) -> void:
	access_token = str(ses.get("access_token", ""))
	refresh_token = str(ses.get("refresh_token", refresh_token))
	expires_at = int(ses.get("expires_at", 0))
	var user = ses.get("user", {})
	if user is Dictionary and str(user.get("id", "")) != "":
		user_id = str(user.get("id", ""))
	if OS.has_feature("web"):
		var payload := {
			"access_token": access_token, "refresh_token": refresh_token,
			"expires_in": int(ses.get("expires_in", 3600)),
			"expires_at": expires_at, "token_type": "bearer",
			"user": user if user is Dictionary else {"id": user_id},
		}
		JavaScriptBridge.eval("localStorage.setItem('" + SESSION_KEY + "', " + JSON.stringify(JSON.stringify(payload)) + ");localStorage.removeItem('etranom-signed-out-1098')")

func has_live_session() -> bool:
	return access_token != "" and user_id != "" and (expires_at == 0 or expires_at > int(Time.get_unix_time_from_system()) + 5)

func _request(method: int, path: String, body: Dictionary = {}) -> Dictionary:
	var http := HTTPRequest.new()
	add_child(http)
	var headers := PackedStringArray([
		"apikey: " + PUBLISHABLE_KEY,
		"Content-Type: application/json",
	])
	if access_token != "":
		headers.append("Authorization: Bearer " + access_token)
	var err := http.request(api_base + path, headers, method,
		JSON.stringify(body) if not body.is_empty() else "")
	if err != OK:
		http.queue_free()
		return {"code": 0, "data": null}
	var result = await http.request_completed
	http.queue_free()
	var text := (result[3] as PackedByteArray).get_string_from_utf8()
	return {"code": int(result[1]), "data": JSON.parse_string(text), "text": text}

func refresh_session() -> bool:
	if refresh_token == "":
		return false
	var r := await _request(HTTPClient.METHOD_POST,
		"/auth/v1/token?grant_type=refresh_token", {"refresh_token": refresh_token})
	if int(r["code"]) == 200 and r["data"] is Dictionary and str(r["data"].get("access_token", "")) != "":
		_store_session(r["data"])
		return true
	return false

func sign_in(email: String, password: String) -> void:
	var r := await _request(HTTPClient.METHOD_POST,
		"/auth/v1/token?grant_type=password", {"email": email, "password": password})
	if int(r["code"]) == 200 and r["data"] is Dictionary and str(r["data"].get("access_token", "")) != "":
		_store_session(r["data"])
		auth_done.emit(true, "وارد شدی")
	else:
		auth_done.emit(false, "ایمیل یا رمز عبور نادرست است.")

func sign_up(email: String, password: String) -> void:
	var r := await _request(HTTPClient.METHOD_POST, "/auth/v1/signup",
		{"email": email, "password": password})
	var data = r["data"]
	if data is Dictionary and str(data.get("access_token", "")) != "":
		_store_session(data)
		auth_done.emit(true, "حساب ساخته شد و وارد شدی")
	elif int(r["code"]) >= 200 and int(r["code"]) < 300:
		auth_done.emit(false, "حساب ساخته شد؛ حالا با همان ایمیل و رمز وارد شو.")
	else:
		auth_done.emit(false, "ساخت حساب انجام نشد؛ اگر این ایمیل حساب دارد وارد شو.")

func load_hero() -> void:
	if not has_live_session():
		if not await refresh_session():
			hero_loaded.emit(false, "نشست ورود پیدا نشد؛ وارد شو.")
			return
	var prof := await _request(HTTPClient.METHOD_GET,
		"/rest/v1/player_profiles?select=display_name,player_level,player_class,hero_created_at&user_id=eq." + user_id)
	var save := await _request(HTTPClient.METHOD_GET,
		"/rest/v1/game_saves?select=save_data,updated_at&user_id=eq." + user_id)
	var profile: Dictionary = {}
	if prof["data"] is Array and not prof["data"].is_empty():
		profile = prof["data"][0]
	save_data = {}
	save_revision = null
	if save["data"] is Array and not save["data"].is_empty():
		var row: Dictionary = save["data"][0]
		if row.get("save_data") is Dictionary:
			save_data = row["save_data"]
		save_revision = row.get("updated_at")
	var city: Dictionary = save_data.get("ashCityV150", {}) if save_data.get("ashCityV150") is Dictionary else {}
	var name := str(profile.get("display_name", city.get("heroName", "")))
	if name == "":
		hero = {}
		hero_loaded.emit(false, "هنوز قهرمان نداری؛ نام و کلاس را انتخاب کن.")
		return
	hero = {
		"name": name,
		"level": int(city.get("lv", profile.get("player_level", 1))),
		"class": str(city.get("cls", profile.get("player_class", "gunner"))),
		"coins": int(city.get("coins", 100)),
		"hp": int(city.get("hp", 108)), "hp_max": int(city.get("hpMax", 108)),
		"energy": int(city.get("energy", 72)), "energy_max": int(city.get("energyMax", 72)),
		"stamina": int(city.get("stamina", 100)),
		"px": float(city.get("px", 0.0)), "py": float(city.get("py", 0.0)),
	}
	hero_loaded.emit(true, "قهرمان " + name + " بارگذاری شد")

func create_hero(hero_name: String, hero_class: String) -> void:
	var r := await _request(HTTPClient.METHOD_POST, "/rest/v1/rpc/etranom_create_hero_v176",
		{"p_name": hero_name, "p_class": hero_class})
	if int(r["code"]) < 200 or int(r["code"]) >= 300:
		hero_loaded.emit(false, "ساخت قهرمان انجام نشد؛ نام دیگری انتخاب کن.")
		return
	hero = {"name": hero_name, "level": 1, "class": hero_class, "coins": 100,
		"hp": 108, "hp_max": 108, "energy": 72, "energy_max": 72,
		"stamina": 100, "px": 0.0, "py": 0.0}
	# create RPC already wrote the first save row; load its revision first
	# so the position write merges instead of conflicting.
	await load_hero()
	await write_save(Vector2.ZERO)
	hero_loaded.emit(true, "قهرمان " + hero_name + " ساخته شد")

## Writes the Godot position back into the SAME save row through the SAME
## save RPC the main game uses, merging over the loaded save so nothing
## else (coins, items, quests) is ever erased.
func write_save(godot_pos: Vector2, godot_place := "city", scene_id := "city", px := 1024.0, py := 1270.0, building_id := "") -> bool:
	if hero.is_empty() or not has_live_session():
		save_done.emit(false, "ذخیره انجام نشد")
		return false
	var city: Dictionary = save_data.get("ashCityV150", {}).duplicate(true) if save_data.get("ashCityV150") is Dictionary else {}
	city["heroName"] = hero["name"]
	city["cls"] = hero["class"]
	city["lv"] = hero["level"]
	city["coins"] = hero["coins"]
	city["heroCreated"] = 1
	city["godotCityX"] = godot_pos.x
	city["godotCityY"] = godot_pos.y
	city["godotPlace"] = godot_place
	city["pscene"] = scene_id
	city["px"] = px
	city["py"] = py
	city["pbuilding"] = building_id
	city["posUser"] = user_id
	city["posAt1238"] = int(Time.get_unix_time_from_system() * 1000.0)
	city["savedAt1046"] = int(Time.get_unix_time_from_system() * 1000.0)
	if OS.has_feature("web"):
		# Keep the same game's local copy in step so re-entry continues
		# at the exact place instead of bouncing back to the city.
		var js := "try{var k='etranom-ashcity-v118',o=JSON.parse(localStorage.getItem(k)||'{}');o.pscene=%s;o.px=%s;o.py=%s;o.pbuilding=%s;o.posUser=%s;o.savedAt1046=Date.now();localStorage.setItem(k,JSON.stringify(o))}catch(e){}" % [JSON.stringify(scene_id), str(px), str(py), JSON.stringify(building_id), JSON.stringify(user_id)]
		JavaScriptBridge.eval(js)
	var merged := save_data.duplicate(true)
	merged["ashCityV150"] = city
	merged["character"] = {"name": hero["name"], "classId": hero["class"],
		"archetype": hero["class"], "level": hero["level"]}
	var r := await _request(HTTPClient.METHOD_POST,
		"/rest/v1/rpc/etranom_save_game_state_v1643",
		{"p_save_data": merged, "p_expected_updated_at": save_revision})
	var data = r["data"]
	var row: Dictionary = data[0] if data is Array and not data.is_empty() and data[0] is Dictionary else (data if data is Dictionary else {})
	if int(r["code"]) >= 200 and int(r["code"]) < 300 and not bool(row.get("conflict", false)):
		save_data = merged
		if row.get("updated_at") != null:
			save_revision = row["updated_at"]
		elif row.get("server_updated_at") != null:
			save_revision = row["server_updated_at"]
		save_done.emit(true, "ذخیره شد")
		return true
	elif bool(row.get("conflict", false)) and row.get("server_state") is Dictionary:
		# adopt the server revision/state and retry the merge once
		save_data = row["server_state"]
		save_revision = row.get("server_updated_at")
		return await write_save(godot_pos, godot_place, scene_id, px, py, building_id)
	else:
		save_done.emit(false, "ذخیره با تعارض روبه‌رو شد؛ دوباره تلاش می‌شود")
		return false
