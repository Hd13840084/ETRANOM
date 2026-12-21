import assert from 'node:assert';
import { createRequire } from 'node:module';
const Iso = createRequire(import.meta.url)('../systems/redesign/iso-core.js');

// 2:1 diamond projection round-trips
for (const [gx, gy] of [[0,0],[3,1],[7,7],[12,4]]) {
  const s = Iso.gridToScreen(gx, gy, 400, 100);
  const g = Iso.screenToGrid(s.x, s.y, 400, 100);
  assert.ok(Math.abs(g.x - gx) < 1e-9 && Math.abs(g.y - gy) < 1e-9, 'roundtrip '+gx+','+gy);
}
// depth: larger x+y is nearer camera, drawn later
const sorted = Iso.depthSort([{x:5,y:5,id:'near'},{x:1,y:1,id:'far'},{x:3,y:3,id:'mid'}]);
assert.deepEqual(sorted.map(e=>e.id), ['far','mid','near']);
// camera screen<->world roundtrip
const view = {camx:4660,camy:3425,vw:2750,vh:4200,scale:0.14};
const w = Iso.screenToWorld(195, 420, view), s2 = Iso.worldToScreen(w.x, w.y, view);
assert.ok(Math.abs(s2.x-195)<1e-6 && Math.abs(s2.y-420)<1e-6);
// A* walks around a wall
const wall = (x,y)=> x===2 && y<4;
const path = Iso.findPath(0,0,4,0,6,6,wall);
assert.ok(path && path.length>5 && path[path.length-1].x===4);
assert.ok(path.every(c=>!wall(c.x,c.y)));
assert.equal(Iso.findPath(0,0,2,2,3,3,()=>true), null);
// slide out of solid ellipse
const out = Iso.slideOut(0.51,0.55,[[0.5,0.55,0.085,0.05]]);
assert.ok(Math.hypot((out.x-0.5)/0.085,(out.y-0.55)/0.05) >= 0.999);
console.log('iso-core ok');
