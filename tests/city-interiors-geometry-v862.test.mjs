import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('settlement-interiors-city-method-v863')&&idx.includes('FPS — • v863'));
assert(idx.includes('city-interiors-v848.js?v=862'));
const geo=Function('return '+s.match(/const GEO11=(\{[\s\S]*?\n  \});/)[1])();
assert.equal(Object.keys(geo).length,11);
const solid=(g,u,v)=>g.solids.some(r=>u>r[0]+.012&&u<r[2]-.012&&
  v>r[3]-(r[3]-r[1])*.42&&v<r[3]+.012);
for(const [id,g] of Object.entries(geo)){
  assert(g.solids.length>=3,id+' furniture');
  for(const [name,p] of [['keeper',g.keeper],['guest',g.guest],
    ['keeperFront',[g.keeper[0],g.keeper[1]+92/1760]]])
    assert(!solid(g,p[0],p[1]),id+' '+name+' on open floor');
  for(const dx of[-55,0,55])
    assert(!solid(g,g.guest[0]+dx/1408,g.guest[1]),id+' guest path');
  assert(fs.existsSync('assets/interiors/'+id+'.webp'),id+' own plate');
}
assert(s.includes('depthPiece862')&&s.includes('ensureOpen862'));
assert(s.includes('exit corridor always open')&&s.includes('SCALE862=152'));
assert(!s.includes('piece848')&&!s.includes('drawPiece848'));
console.log('settlement-interiors-city-method-v863 ok');
