import fs from 'node:fs';
const mod=fs.readFileSync('assets/danger-redesign-v1582.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1582.json','utf8'));
const ok=(c,m)=>{if(!c)throw new Error(m)};
for(const kind of ['ember','reed','ice','salt','glass','shroom','gear','lava','frost','star'])
  ok(mod.includes("kind:'"+kind+"'"),'identity '+kind);
ok(mod.includes('regions:10,areas:50'),'10 regions 50 areas');
ok(mod.includes('islands:6,areas:24'),'sky 6x4');
ok(mod.includes('sharpLight')&&mod.includes('lightSprite'),'sharp cached lights');
ok(mod.includes('complete dark night'),'complete dark night');
ok(idx.includes('danger-redesign-v1582.js?v=1582'),'module wired');
ok(idx.includes('2026-12-28-etranom-v1582'),'build v1582');
ok(man.version==='v1582'&&man.count===397,'manifest 397');
ok(man.files.some(f=>f.u==='assets/danger-redesign-v1582.js'),'manifest includes module');
console.log('DANGER1582 PASS manifest',man.count,
  (man.totalBytes/1048576).toFixed(1)+'MB');
