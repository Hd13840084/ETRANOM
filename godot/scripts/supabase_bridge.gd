extends Node
## Supabase bridge for the Godot build.
## Same account/save as the current game: REST + Auth over HTTPS.
## The anon key is public by design (row-level security protects data);
## it is injected at export time, never a service/secret key.
## Disposable-account proof runs against this bridge before any live switch.

var supabase_url := "https://oqqhtctqzffglorurdhg.supabase.co"
var anon_key := "" # set from export config / window bridge on web
var access_token := ""
var http: HTTPRequest

signal signed_in(ok: bool, message: String)
signal save_loaded(ok: bool, data: Dictionary)
signal save_written(ok: bool)

func _ready() -> void:
	http = HTTPRequest.new()
	add_child(http)
	if OS.has_feature("web"):
		# Reuse the existing game's stored session when embedded beside it.
		var stored = JavaScriptBridge.eval("localStorage.getItem('etranom_session') || ''")
		if typeof(stored) == TYPE_STRING and stored != "":
			access_token = stored

func _headers() -> PackedStringArray:
	var h := PackedStringArray([
		"apikey: " + anon_key,
		"Content-Type: application/json",
	])
	if access_token != "":
		h.append("Authorization: Bearer " + access_token)
	return h

func sign_in(email: String, password: String) -> void:
	var body := JSON.stringify({"email": email, "password": password})
	http.request(supabase_url + "/auth/v1/token?grant_type=password", _headers(), HTTPClient.METHOD_POST, body)
	var result = await http.request_completed
	var code: int = result[1]
	var parsed = JSON.parse_string((result[3] as PackedByteArray).get_string_from_utf8())
	if code == 200 and parsed is Dictionary and parsed.has("access_token"):
		access_token = parsed["access_token"]
		signed_in.emit(true, "وارد شدی")
	else:
		signed_in.emit(false, "ایمیل یا رمز عبور نادرست است.")

func load_save() -> void:
	http.request(supabase_url + "/rest/v1/rpc/load_hero", _headers(), HTTPClient.METHOD_POST, "{}")
	var result = await http.request_completed
	var parsed = JSON.parse_string((result[3] as PackedByteArray).get_string_from_utf8())
	save_loaded.emit(result[1] == 200, parsed if parsed is Dictionary else {})

func write_save(data: Dictionary) -> void:
	http.request(supabase_url + "/rest/v1/rpc/save_hero", _headers(), HTTPClient.METHOD_POST, JSON.stringify({"payload": data}))
	var result = await http.request_completed
	save_written.emit(result[1] >= 200 and result[1] < 300)
