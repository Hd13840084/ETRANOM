import fs from 'node:fs';
import crypto from 'node:crypto';
let pass=0,fail=0;
const ok=(c,m)=>{if(c)pass++;else{fail++;console.log('FAIL',m)}};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('guild-interior-v1734.js?v=1734'),'module v1734 in index');
ok(idx.includes('ash-city-native-v1734.js?v=1734'),'native v1734');
ok(idx.includes('preload-manifest-v1734.json?v=1734'),'manifest v1734');
ok(!idx.includes('1733'),'no 1733 stamp in index');
const mod=fs.readFileSync('assets/guild-interior-v1734.js','utf8');
for(const s of ['talkAcrossCounter1734','front1734','d1734<420',"type:'keeper'"])
  ok(mod.includes(s),'module has '+s);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1734.json','utf8'));
ok(man.version==='v1734'&&man.count===man.files.length,'manifest version/count');
let hashes=true;
for(const f of man.files){
  const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){hashes=false;console.log('hash',f.u);break}
}
ok(hashes,'manifest hashes verified '+man.count);
/* root numbers: closest standable front points vs old 230 talk range */
const keeper=[1225,792];
const westFront=[960,792],southFront=[1225,1100];
const dw=Math.hypot(westFront[0]-keeper[0],westFront[1]-keeper[1]);
const ds=Math.hypot(southFront[0]-keeper[0],southFront[1]-keeper[1]);
ok(dw>230&&dw<420,'west arm front beyond old range, inside new '+dw);
ok(ds>230&&ds<420,'south arm front beyond old range, inside new '+ds);
/* front-zone predicate mirrored from module */
const front=(x,y)=>(x<1030&&y>640&&y<1010)||(y>1010&&y<1240&&x>980);
ok(front(...westFront),'west front zone');
ok(front(...southFront),'south front zone');
ok(!front(704,1490),'spawn not in counter zone');
ok(!front(366,1162),'guest not in counter zone');
console.log(`guild-talk-counter-v1734: ${pass} PASS ${fail} FAIL`);
process.exit(fail?1:0);
