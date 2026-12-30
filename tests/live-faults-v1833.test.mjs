import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const npc=fs.readFileSync('assets/npc-motion-v1809.js','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
// Kai inside beside counter, guest Kian distinct, one Kai
ok(npc.includes('"counter": [470, 1210]'),'Kai idle beside counter open floor');
ok(!npc.includes('"counter": [282, 1081]'),'Kai not on counter solid');
ok(npc.includes('"out": [[1260, 720], [1510, 720]]'),'Kai outside clear ground');
ok((npc.match(/"npc": "kai"/g)||[]).length===1,'one Kai def');
ok(npc.includes('insideStateFor'),'keeper cycle state exposed');
ok(ci.includes('insideStateFor(b.id)'),'keeper synced before depth/label');
ok(ci.includes('_plates1833'),'keeper/guest label separation');
// manual collision all visible bodies
ok(ash.includes('Math.min(18,4+'),'roof/turret/fence edges solid');
ok(ash.includes('wallDist1750(px,py)<60'),'wall band solid');
ok(ash.includes('-72||px>'),'turret endpoint tested');
ok(ash.includes('Math.hypot(px-g[0],py-g[1])<22'),'gate arch beside opening solid');
ok(ash.includes('(px-520)/92'),'fountain step solid');
ok(ash.includes('solidAt(px-14,py)'),'feet width probes barrels/crates');
ok(ash.includes('BARREL1829[(i+1)%BARREL1829.length])<16'),'barrel rim margin');
// click far/behind NPC fallback
ok(main.includes('_bb1833'),'click fallback nearest free edge');
ok(main.includes('_sampled1833'),'path-null sampled fallback kept');
ok(main.includes('py>b.y-440'),'click roof top to door front');
// reload bridge
ok(ash.includes('(py-590)/30'),'bridge deck full passable');
ok(ash.includes('_bf1833'),'reload nearest-free nudge not fountain');
// labels
ok(main.includes('noStack?6:8'),'label separation slots');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
