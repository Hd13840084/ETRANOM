import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const s=fs.readFileSync('assets/settlement-interiors-v721.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(idx.includes('settlement-interiors-city-method-v863')&&idx.includes('FPS — • v863'));
assert(idx.includes('settlement-interiors-v721.js?v=863'));
const geo=Function('return '+s.match(/const GEO16=(\{[\s\S]*?\n  \});/)[1])();
assert.equal(Object.keys(geo).length,16);
const solid=(g,u,v)=>g.solids.some(r=>u>r[0]+.012&&u<r[2]-.012&&
  v>r[3]-(r[3]-r[1])*.42&&v<r[3]+.012);
const hashes=new Set();
for(const [id,g] of Object.entries(geo)){
  assert(g.solids.length>=3,id+' furniture');
  for(const [name,p] of [['keeper',g.keeper],['guest',g.guest],
    ['keeperFront',[g.keeper[0],g.keeper[1]+92/1408]]])
    assert(!solid(g,p[0],p[1]),id+' '+name+' on open floor');
  for(const dx of[-55,0,55])
    assert(!solid(g,g.guest[0]+dx/1408,g.guest[1]),id+' guest path');
  const f='assets/interiors/'+id+'.webp';
  assert(fs.existsSync(f),id+' own plate file like city');
  const buf=fs.readFileSync(f);
  hashes.add(crypto.createHash('sha256').update(buf).digest('hex'));
  assert(buf.length>80000,id+' plate not empty');
}
assert.equal(hashes.size,16,'16 distinct own plates');
/* root difference vs city deleted: no opaque gradient over plate,
   no base64 sheets, no shared props/counter/rug fallback, no floor polygon wall */
assert(s.includes('cityMethod863:true')&&s.includes('gradientCoverDeleted863:true'));
assert(!s.includes('createLinearGradient')&&!s.includes('interiors16-v856'));
assert(!s.includes('if(!plate856)')&&!s.includes('inPoly861(u,v,FLOOR861)'));
assert(s.includes("g.drawImage(im,0,0,z.w,1760)"));
assert(s.includes('roomPlate863')&&s.includes('depthPiece861')&&s.includes('ensureOpen861'));
assert(s.includes('exit corridor always open')&&s.includes('SCALE861=152'));
console.log('settlement-interiors-city-method-v863 ok');
