import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const s=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const m=fs.readFileSync('assets/map-root-v820.js','utf8');
assert(idx.includes('interiors-live-faults-v883')&&idx.includes('FPS — • v883'));
assert(idx.includes('assets/settlement-interiors-v721.js?v=883'));
assert(idx.includes('assets/map-root-v820.js?v=883'));
/* full-room geometry, exact city coordinates */
assert(s.includes('const PLATE_Y861=0,PLATE_H861=1760,SCALE861=152'));
assert(!s.includes('PLATE_Y861=352'));
assert(s.includes('fullRoomGeometry883:true'));
assert(s.includes('directDepth883:true'));
assert(!s.includes('depthCache861'));
assert(!s.includes('backCanvas'));
assert(s.includes('animalOpenFloor883:true'));
assert(s.includes('hero.y>1500'));
/* all 16 keeper/guest/guest-travel/exit points on open floor */
const geo=Function('return '+s.match(/const GEO16=(\{[\s\S]*?\n  \});/)[1])();
assert.equal(Object.keys(geo).length,16);
function solid(id,x,y){
 const g=geo[id];
 if(x<54||x>1354||y<260||y>1732)return true;
 const ex=(g.exitU||.5)*1408;
 if(y>1600&&Math.abs(x-ex)<72)return false;
 if(y>1640)return true;
 const u=x/1408,v=y/1760;
 for(const r of g.solids){
  const fy=r[3]-(r[3]-r[1])*.42;
  if(u>r[0]+.012&&u<r[2]-.012&&v>fy&&v<r[3]+.012)return true;
 }
 return false;
}
for(const [id,g] of Object.entries(geo)){
 assert(!solid(id,g.keeper[0]*1408,g.keeper[1]*1760),id+' keeper solid');
 assert(!solid(id,g.guest[0]*1408,g.guest[1]*1760),id+' guest solid');
 assert(!solid(id,g.guest[0]*1408-55,g.guest[1]*1760),id+' guest travel west solid');
 assert(!solid(id,g.guest[0]*1408+55,g.guest[1]*1760),id+' guest travel east solid');
 assert(!solid(id,(g.exitU||.5)*1408,1668),id+' exit solid');
 assert(fs.existsSync('assets/interiors/'+id+'.webp'),id+' plate missing');
}
/* bakery entrance wins over talk, farmhouse keeper outdoors (16th) */
assert(idx.includes('entranceY(b))<175'));
assert(idx.includes("'grain-farmhouse','grain-herbhouse'"));
const outdoor=idx.match(/const OUTDOOR_NPCS=\[([^\]]+)\]/)[1];
assert.equal((outdoor.match(/'/g)||[]).length/2,16);
/* faster enter/exit/leave */
assert(idx.includes('if(a.t>=.52)'));
assert(idx.includes('if(a.t>=.48)'));
assert(idx.includes('if(a.t>=.32)entranceAnim=null'));
/* large pieces culled by bounds, not centre: no brown void */
assert(m.includes('boundsCull883:true'));
assert.equal((m.match(/w:\(box\[2\]-box\[0\]\)\*sx/g)||[]).length,2);
assert(m.includes('e.x+hw>vx0&&e.x-hw<vx1'));
console.log('interiors-live-faults-v883 ok: full-room geometry 16, direct depth, animal open floor, bakery entry, farmhouse keeper, fast exit, bounds cull');
