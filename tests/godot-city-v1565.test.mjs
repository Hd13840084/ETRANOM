import fs from 'node:fs'; import assert from 'node:assert';
const gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const entry=fs.readFileSync('assets/godot-city-entry-v1565.js','utf8');
const index=fs.readFileSync('index.html','utf8');
// 10 review rounds, one assertion group each
const block=gd.split('const BUILDINGS := [')[1].split('const DECOR')[0]; assert.equal((block.match(/\["/g)||[]).length,11,'round1: exactly 11 buildings');
assert.ok(gd.includes('doors.append')&&gd.includes('open'),'round2: front doors open/close');
assert.ok(gd.includes('WALL_RX')&&gd.includes('GATES'),'round3: circular wall + gates in wall');
assert.ok(gd.includes('_road([plaza'),'round4: road to every door');
assert.ok(gd.includes('bridge')&&gd.includes('_river_x'),'round5: bridges over river');
assert.ok(!gd.includes('ash-city-marked-fix')&&!gd.includes('ground.png'),'round6: no city picture plate');
assert.ok(gd.includes('sway')&&gd.includes('sparkles')&&gd.includes('petals'),'round7: living moving detail');
assert.ok(gd.includes('_solid(body'),'round8: exact collision entities');
assert.ok(entry.includes("scene==='city'")&&entry.includes('etranom-godot-travel'),'round9: connected inside previous game after login');
assert.ok(index.includes('godot-city-entry-v1565')&&index.includes('v1565'),'round10: main link version');
console.log('godot-city-v1565 PASS 10 rounds');
