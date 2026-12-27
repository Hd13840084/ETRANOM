import assert from 'node:assert';
import fs from 'node:fs';
const entry = fs.readFileSync(new URL('../assets/godot-city-entry-v1569.js', import.meta.url), 'utf8');
const mini = fs.readFileSync(new URL('../godot/scripts/minimap.gd', import.meta.url), 'utf8');
const city = fs.readFileSync(new URL('../godot/scripts/ash_city.gd', import.meta.url), 'utf8');
// 316s hang root: iframe src must never restart on a short timer
assert.ok(!/waited>=35/.test(entry), 'no 35s iframe restart');
assert.match(entry, /waited>=90&&retries<1&&Date\.now\(\)-lastProgressAt>90000/);
assert.match(entry, /ensure\(\); \/\* v1574 preload/);
assert.match(entry, /pointer-events:none/);
assert.match(entry, /godotCityLoading1574 #mini/);
assert.match(entry, /status-progress/);
// minimap: one tap = one toggle, touch+mouse double event locked out
assert.match(mini, /last_toggle_msec/);
assert.match(mini, /now - last_toggle_msec < 400/);
// ready repeats forever, never capped
assert.ok(!/ready_sent < 40/.test(city), 'ready not capped');
assert.match(city, /version:'v1574'/);
console.log('city-loadfix-v1574 PASS');
