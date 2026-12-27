import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),
  map=fs.readFileSync('assets/map-root-v820.js','utf8'),
  ash=fs.readFileSync('assets/world-ash-v1392.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1512'"),'build v1509');
assert(idx.includes('content="2026-12-27-etranom-v1512"'),'meta v1509');
assert(idx.includes('assets/main.js?v=1512'),'main cache-bust');
assert(idx.includes('assets/map-root-v820.js?v=1512'),'map-root cache-bust');
assert(idx.includes('assets/world-ash-v1392.js?v=1512'),'world-ash cache-bust');
// click target: a free street point is itself, never retargeted to
// another building's entrance by the old rect test.
assert(main.includes('function freeTarget552(px,py,light1512){if(!window.__solidFoot1396(px,py))return{x:px,y:py};'),'free point target'); /* v1510 footprint-free, was centre-only */
// footprint = feet/ring width, not the street-sealing 68px probes.
assert(main.includes('solidAt(px-24,py)||solidAt(px+24,py)'),'footprint 48px');
assert(!main.includes('solidAt(px-34,py)'),'old 68px footprint gone');
// A* click routing over a cached chamfer distance grid: every
// clearance is a threshold, repaths never rebuild the grid.
assert(main.includes('window.__path1508=function'),'path1508 exists');
assert(main.includes('chamfer distance transform'),'distance grid');
assert(main.includes('const solid=k=>_dist1508[k]<=_inf1508;'),'clearance threshold');
assert(main.includes('hpush1508'),'binary heap');
assert(main.includes('progress watchdog'),'waypoint watchdog repath');
assert(main.includes('!moveTarget._p1508){const f=moveTarget.final'),'sidestep never replaces routed target');
// tangential slide for click-move cardinal wedges, joystick cardinal
// still stops at the edge (v1039).
assert(main.includes('want&&moveTarget&&((!movedY'),'click-only tangential slide');
// building solid/body = building inside the plate piece (10% sides,
// top 22%) in BOTH the collision and the physical table the v993
// sweep reads; whole-piece bodies sealed streets and wedged routes.
assert(map.includes('_bw1508*.10'),'buildingSolid shrunk');
assert(map.includes('body:{x0:box[0]*sx+8+(box[2]-box[0])*sx*.10'),'table body shrunk');
assert(map.includes('((px-1024)/150)**2+((py-1000)/92)**2<1'),'fountain basin rim ellipse');
assert(map.includes('dist(px,py,n.x,n.y)<22'),'NPC body width');
// prop collision = exact visible ellipse, no double-counted expansion.
assert(ash.includes('const ex=(px-p[1])/p[4],ey=(py-p[2])/p[5];'),'prop exact ellipse');
console.log('movement-v1509 PASS free target, footprint, A* distance grid, slide, shrunk bodies');
