import fs from 'node:fs';import assert from 'node:assert';
const hud=fs.readFileSync('assets/portrait-body-hud-v1440.js','utf8'),
  trav=fs.readFileSync('assets/world-traversal-v1430.js','utf8'),
  main=fs.readFileSync('assets/main.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1517'"),'build v1502');
assert(idx.includes('portrait-body-hud-v1440.js?v=1517'),'hud cache-bust');
// fault: v1440 interior branch returned false without prevSolid,
// killing v1430 settlement-interior prop collision (32 drawn props
// walk-through). Fix restores only those props, exact v1430 ellipse.
assert(hud.includes('wt1502.propsFor(curB.id)'),'prop collision restored in final interior layer');
assert(hud.includes('pr1502[3]*.42+14'),'same ellipse rx as v1430');
assert(trav.includes('pr[3]*.42+14'),'v1430 ellipse source');
// guardrails: old invisible walls stay deleted (no prevSolid revive,
// counter ellipse + body r34 kept, not rect 808 / r68)
assert(hud.includes('((px-z.cx)/360)**2+((py-1072)/46)**2<1'),'counter ellipse kept');
assert(hud.includes('z.keeper[1])<34'),'keeper body radius kept');
assert(!hud.includes('return prevSolid(px,py);\n          }\n      }catch'),'interior branch does not revive old chain');
console.log('world-item7-v1502 PASS settlement interior props solid again');
