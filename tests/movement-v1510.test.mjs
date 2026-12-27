import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),
  ci=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
  hud=fs.readFileSync('assets/portrait-body-hud-v1440.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1512'"),'build v1510');
assert(idx.includes('content="2026-12-27-etranom-v1512"'),'meta v1510');
assert(idx.includes('assets/main.js?v=1512'),'main cache-bust');
assert(idx.includes('assets/city-interiors-v848.js?v=1512'),'interiors cache-bust');
assert(idx.includes('assets/portrait-body-hud-v1440.js?v=1512'),'hud cache-bust');
// Live v1509: hero stood ON fruit stall/blue canopy/meat counter/
// crates/flowerpot. Root: v1440 interior branch returned false
// without consulting the measured GEO11 furniture/prop solids.
assert(hud.includes('ci1509.solidFurn(px,py,curB)'),'furniture collision consulted');
assert(ci.includes('solidFurn:(px,py,b)=>solid862(px,py,b,true)'),'solidFurn export');
// Counter ellipse dropped for city interiors (it sealed both market
// aisles); settlements keep it.
assert(hud.includes('counter body (settlements)'),'counter ellipse settlements only');
// Market stalls re-measured from the plate; old coarse rects +
// .055 margin sealed the room, margin is now a front lip only and
// the footprint probes keep feet+ring off the furniture.
assert(ci.includes('[.315,.52,.635,.81]'),'centre fruit stall rect');
assert(ci.includes('[.71,.58,1,.88]'),'SE blue canopy rect');
assert(ci.includes('[.69,.33,1,.61]'),'meat stall rect');
assert(ci.includes('v<r[3]+.006'),'front-lip margin');
assert(!ci.includes('u>r[0]-.055'),'sealing margin gone');
// Market props on the drawn bottom crate stacks, not sealing the
// aisle mouths at (430/978,1510).
assert(ci.includes("['crates',352,1548,72,36,17]"),'crates on west stack');
assert(ci.includes("['barrel',1056,1548,62,30,15]"),'barrel on east stack');
// Bottom bands/pillars no longer seal aisle mouths / east floor.
assert(ci.includes('py>1490&&(px<400||px>1010)'),'bottom bands narrowed');
assert(ci.includes('py>1580&&(Math.abs(px-(L.exit[0]-120))<36'),'pillars at drawn columns');
// Click target inside/near a solid resolves to nearest footprint-
// free edge on the hero side, deep enough for a whole stall; A*
// goal/start search widened; final leg footprint-checked.
assert(main.includes('if(!window.__solidFoot1396(px,py))return{x:px,y:py}'),'footprint-free target itself');
assert(main.includes('for(let r=16;r<=760;r+=16)'),'deep-solid target resolution');
assert(main.includes('for(let r=0;r<44;r++)'),'A* freeNear widened');
assert(main.includes('if(!solidFoot1396(tx,ty))out.push'),'final leg footprint-checked');
// A* grid cells are footprint-free centres; clearance is only extra
// margin beyond the footprint. A min-24+step clamp sealed the market
// landing pocket (57px flowerpot/Darya gap) and click-north cleared.
assert(main.includes('solidAt(_cx1510-24,_cy1510)'),'grid footprint cells');
assert(main.includes('const _inf1508=(inflateIn||0)/step;'),'clearance beyond footprint');
assert(!main.includes('Math.max(inflateIn||0,24)'),'sealing clearance clamp gone');
// Click routing sees the swept-movement building body: A* routed
// through the guard body west strip and click-to-market wedged at
// 1124,1544 (solidAt corridor free, sweep solid) in disposable proof.
const clash=fs.readFileSync('assets/outside-reset-clash-v959.js','utf8');
assert(clash.includes('window.__cityBody993=cityBody993'),'city body exported');
assert(main.includes('window.__cityBody993(px,py)'),'footprint includes city body');
assert(idx.includes('outside-reset-clash-v959.js?v=1512'),'clash cache-bust');
console.log('movement-v1510 PASS interior furniture collision, market stalls, click target-in-solid');
