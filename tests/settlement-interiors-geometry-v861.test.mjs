import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/settlement-interiors-v721.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('settlement-interiors-geometry-v861')&&idx.includes('FPS — • v861'));
assert(idx.includes('settlement-interiors-v721.js?v=861'));
const geo=Function('return '+s.match(/const GEO16=(\{[\s\S]*?\n  \});/)[1])();
const floor=Function('return '+s.match(/const FLOOR861=(\[.*?\]);/)[1])();
assert.equal(Object.keys(geo).length,16);
const inPoly=(u,v,p)=>{let i=false;for(let a=0,b=p.length-1;a<p.length;b=a++){const xi=p[a][0],yi=p[a][1],xj=p[b][0],yj=p[b][1];if(((yi>v)!==(yj>v))&&(u<(xj-xi)*(v-yi)/(yj-yi)+xi))i=!i}return i};
const solid=(g,u,v)=>!inPoly(u,v,floor)||g.solids.some(r=>u>r[0]+.012&&u<r[2]-.012&&v>r[3]-(r[3]-r[1])*.42&&v<r[3]+.012);
for(const [id,g] of Object.entries(geo)){
  assert(g.solids.length>=3,id+' furniture');
  for(const [name,p] of [['keeper',g.keeper],['guest',g.guest],
    ['keeperFront',[g.keeper[0],g.keeper[1]+92/1408]]])
    assert(!solid(g,p[0],p[1]),id+' '+name+' on open floor');
  for(const dx of[-55,0,55])
    assert(!solid(g,g.guest[0]+dx/1408,g.guest[1]),id+' guest path');
}
assert(s.includes('PLATE_Y861=352')&&s.includes('depthPiece861')&&s.includes('ensureOpen861'));
assert(s.includes('exit corridor always open')&&s.includes('SCALE861=152'));
assert(!s.includes('0,176,z.w,z.w')&&!s.includes('176/148'));
console.log('settlement-interiors-geometry-v861 ok');
