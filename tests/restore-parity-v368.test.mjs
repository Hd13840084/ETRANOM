import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v3\d\d'/.test(idx));
assert(idx.includes('mats:null,plot:null,houseBuild:null'));
assert(idx.includes('restoreHouseState(o)')&&idx.includes('restoreHouseState(city)'));
const fn=idx.split('\n').find(l=>l.startsWith('function restoreHouseState'));
let S={zoom:1,sound:true};
const restoreHouseState=eval('('+fn.replace('function restoreHouseState','function')+')');
restoreHouseState({mats:{wood:12.9,stone:-3,iron:99999999},plot:{district:3,plot:42,type:7},
 houseBuild:{district:3,plot:42,type:7,stage:2,delivered:{wood:5,skin:2,bad:9,iron:0},complete:false},
 zoom:1.25,sound:false});
assert.deepEqual(S.mats,{wood:12,stone:0,iron:1000000});
assert.deepEqual(S.plot,{district:3,plot:42,type:7});
assert.deepEqual(S.houseBuild,{district:3,plot:42,type:7,stage:2,delivered:{wood:5,skin:2},complete:false});
assert.equal(S.zoom,1.25);assert.equal(S.sound,false);
restoreHouseState({plot:{district:99,plot:1,type:1},houseBuild:{district:1,plot:1,type:99,stage:0},zoom:9,sound:'x'});
assert.deepEqual(S.plot,{district:3,plot:42,type:7});
assert.equal(S.houseBuild.type,7);assert.equal(S.zoom,1.25);assert.equal(S.sound,false);
console.log('restore-parity-v368 ok');
