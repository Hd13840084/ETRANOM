import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/outside-rich-v223.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(/outside-.*-v892/.test(idx)&&/<div id="fps" style="visibility:hidden"><\/div>/.test(idx));
assert(s.includes('drawLandmarkPiece865')&&s.includes('realPieces:[3,4,5,7,8,10]'));
for(const b of ['[755,85,1025,305]','[1005,235,1375,565]','[945,915,1335,1185]','[245,25,595,505]','[1005,325,1115,610]','[315,175,575,390]'])assert(s.includes(b),b);
assert(s.includes('landmark depth at piece base'));
assert(!s.includes('v585 mill tapered')&&!s.includes('v585 crown castle')&&!s.includes('v590 ruins'));
console.log('outside-landmarks-real-pieces-v865 ok');
