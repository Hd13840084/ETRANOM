import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.ok(statSync(new URL('../index.html', import.meta.url)).size < 30000, 'simple index stays light');
assert.match(html, /ash-city-designed\.webp/);
assert.match(html, /live-interior\.webp/);
assert.match(html, /requestAnimationFrame\(loop\)/);
assert.match(html, /classic\.html/);
// living city: wandering NPCs, camera, depth sort, collision, ambient life
assert.match(html, /updateNpc/, 'NPCs patrol waypoints');
assert.match(html, /route:\[\[/, 'NPC routes defined');
assert.match(html, /bodies\.sort\(\(a,b\)=>a\.e\.y-b\.e\.y\)/, 'depth sort by feet');
assert.match(html, /cam\.x\+=\(hero\.x-cam\.x\)/, 'camera follows hero');
assert.match(html, /function blocked/, 'building/fountain collision');
assert.match(html, /fountain sparkles/, 'ambient fountain life');
assert.match(html, /speech bubble/, 'NPC speech bubbles');
assert.match(html, /hero\.tx=cam\.x\+/, 'tap-to-move in world coords');
console.log('simple-engine living-city ok');
