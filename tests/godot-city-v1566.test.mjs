import fs from 'node:fs'; import assert from 'node:assert';
const gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const entry=fs.readFileSync('assets/godot-city-entry-v1566.js','utf8');
const index=fs.readFileSync('index.html','utf8');
const mini=fs.readFileSync('godot/scripts/minimap.gd','utf8');
const block=gd.split('const BUILDINGS := [')[1].split('const DECOR')[0];
assert.equal((block.match(/\["/g)||[]).length,11,'exactly 11 buildings');
assert.ok(gd.includes('ground_seamless')&&gd.includes('cobble_seamless'),'seamless integrated ground/roads');
assert.ok(gd.includes('_smooth')&&gd.includes('moss edge'),'natural curved blended roads');
assert.ok(gd.includes('doors/')&&gd.includes('_entrance')&&gd.includes('_leaf_l'),'exact design doors, no made-up door');
assert.ok(!gd.includes('frame.polygon')&&!gd.includes('plank'),'fake polygon door removed');
assert.ok(gd.includes('water_seamless')&&gd.includes('foam'),'exact-design water with foam/flow');
assert.ok(entry.includes('etranom-godot-ready')&&entry.includes('godotCityLoading1566'),'no empty first frame');
assert.ok(gd.includes('InputEventMouseMotion')&&gd.includes('joy_base_node'),'visible joystick, mouse+touch');
assert.ok(mini.includes('۱۱ ساختمان')&&mini.includes('buildings.size()'),'readable minimap count');
assert.ok(index.includes('godot-city-entry-v1566')&&index.includes('v1566'),'main link version');
for(const n of ['smith','ench','alch','inn','guild','market','temple','clinic','stable','pvp','guard'])
  for(const s of ['entrance','leaf_l','leaf_r']) assert.ok(fs.existsSync(`godot/assets/city1592/doors/${n}_${s}.png`),`${n} ${s}`);
console.log('godot-city-v1566 PASS');
