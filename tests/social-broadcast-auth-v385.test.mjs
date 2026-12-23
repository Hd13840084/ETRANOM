import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v385'/.test(idx));
for(const x of ['v385 broadcast auth',"pl.from===g.leaderId&&g.leaderId!==currentUser.id",
"g.members.some(m=>m.id===pl.from)","Math.min(100,Math.floor(Number(meta.player_level))||1)",
"clamp(Number(meta.x),0,20480)","['n','s','e','w'].includes(meta.face)",
"Math.min(100,Math.floor(+lv)||1)","Math.min(100,Math.floor(+p.player_level)||1)"])assert(idx.includes(x),x);
assert(!idx.includes("else if(pl.kind==='kick'||pl.kind==='disband'){S[k]=null"),'kick/disband must require leader');
console.log('social-broadcast-auth-v385 ok');
