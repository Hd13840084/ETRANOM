import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),mis=fs.readFileSync('assets/ash-missions-v216.js','utf8');
assert(/v363|v3[6-9]\d|v[4-9]\d\d/.test(idx));
assert(mis.includes('seed>>>=0')&&mis.includes('never undefined missions'));
const ctx={S:{},Date,fa:String,toast(){},save(){},openPanel(){},closeBtn:'',IT:'',gainXp(){},hud(){},beep(){}};
vm.createContext(ctx);vm.runInContext(mis,ctx);
let identical=0;
for(let d=0;d<5000;d++){const a=ctx.missionSet(d),b=ctx.missionSet(d+1);
assert.equal(a.length,4);assert.ok(a.every(q=>Array.isArray(q)&&typeof q[0]==='string'));
assert.equal(new Set(a.map(q=>q[0])).size,4);
if(a.map(q=>q[0]).sort().join()===b.map(q=>q[0]).sort().join())identical++}
assert.ok(identical<25,'consecutive identical sets too frequent: '+identical);
console.log('mission-rotation-v363 ok identical='+identical);
