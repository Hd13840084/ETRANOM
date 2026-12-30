import fs from 'fs';import assert from 'assert';
const root=new URL('..',import.meta.url).pathname;
let n=0;const ok=(c,m)=>{assert(c,m);n++};
const index=fs.readFileSync(root+'index.html','utf8');
ok(index.includes('etranom-v1792'),'index version v1792');
ok(index.includes('preload-manifest-v1792.json'),'manifest v1792 ref');
ok(fs.readFileSync(root+'assets/main.js','utf8').includes('etranom-v1792'),'main version');
ok(fs.readFileSync(root+'sw.js','utf8').includes('etranom-assets-v1792'),'sw version');
const man=JSON.parse(fs.readFileSync(root+'assets/preload-manifest-v1792.json','utf8'));
ok(man.version==='v1792'&&man.count===man.files.length,'manifest count');
const sprites=man.files.filter(f=>f.u.startsWith('assets/npc-anime-v1788/'));
ok(sprites.length===49,'49 npc sprites in manifest: '+sprites.length);
for(const f of sprites){
  const p=root+f.u;ok(fs.existsSync(p),'exists '+f.u);
  ok(fs.statSync(p).size===f.s,'size '+f.u);
}
console.log('npc-sprite-clean-v1792',n+'/'+n);
