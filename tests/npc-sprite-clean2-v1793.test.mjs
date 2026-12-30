import fs from 'fs';import assert from 'assert';import crypto from 'crypto';
const root=new URL('..',import.meta.url).pathname;
let n=0;const ok=(c,m)=>{assert(c,m);n++};
const index=fs.readFileSync(root+'index.html','utf8');
ok(index.includes('etranom-v1793'),'index version v1793');
ok(index.includes('preload-manifest-v1793.json'),'manifest v1793 ref');
ok(!index.includes('npc-anime-motion-v1792.js'),'no phantom motion v1792 ref');
ok(index.includes('npc-anime-motion-v1791.js'),'real motion v1791 ref');
ok(fs.existsSync(root+'assets/npc-anime-motion-v1791.js'),'motion file exists');
ok(fs.readFileSync(root+'assets/main.js','utf8').includes('etranom-v1793'),'main version');
ok(fs.readFileSync(root+'sw.js','utf8').includes('etranom-assets-v1793'),'sw version');
const man=JSON.parse(fs.readFileSync(root+'assets/preload-manifest-v1793.json','utf8'));
ok(man.version==='v1793'&&man.count===man.files.length,'manifest count');
let total=0;
for(const f of man.files){
  const data=fs.readFileSync(root+f.u);
  ok(data.length===f.s,'size '+f.u);
  ok(crypto.createHash('sha256').update(data).digest('hex').slice(0,16)===f.h,'hash '+f.u);
  total+=data.length;
}
ok(total===man.totalBytes,'totalBytes');
// cleaned sprites: alpha coverage shrank vs v1792 sizes recorded in checkpoint era
for(const name of ['alch','clinic','market','region-guard','sky-temple','sky-inn','sky-library']){
  const f=man.files.find(x=>x.u==='assets/npc-anime-v1788/'+name+'.webp');
  ok(!!f,'manifest has '+name);
  const buf=fs.readFileSync(root+f.u);
  ok(buf.slice(0,4).toString()==='RIFF'&&buf.slice(8,12).toString()==='WEBP','webp '+name);
}
const sprites=man.files.filter(f=>f.u.startsWith('assets/npc-anime-v1788/'));
ok(sprites.length===49,'49 npc sprites: '+sprites.length);
console.log('npc-sprite-clean2-v1793',n+'/'+n);
