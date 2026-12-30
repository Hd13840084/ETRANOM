import fs from 'fs';import assert from 'assert';
let n=0;const ok=(c,m)=>{assert(c,m);n++};
const src=fs.readFileSync('assets/npc-anime-v1788.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('assets/npc-anime-v1788.js?v=1788'),'index loads module');
ok(!idx.includes('npc-redesign-v1785'),'rejected module gone from index');
ok(!fs.existsSync('assets/npc-redesign-v1785.js'),'rejected module deleted');
const ids=[...src.matchAll(/\['([a-z0-9-]+)','[^']+','(wave|strike|hold|serve|stir|dig|saw|write)',\d+,[\d.]+\]/g)];
ok(ids.length===49,'49 designs '+ids.length);
ok(new Set(ids.map(x=>x[1])).size===49,'49 distinct ids');
for(const[,id]of ids){const p=`assets/npc-anime-v1788/${id}.webp`;
 ok(fs.existsSync(p)&&fs.statSync(p).size>8000,'sprite '+id)}
for(const a of['idle','walk','talk','work','greet','startle','grief'])
 ok(src.includes("'"+a+"'"),'action '+a);
ok(src.includes('drawImage'),'sprite strip warp');
ok(src.includes('legL')&&src.includes('liftL'),'leg swing/lift');
ok(src.includes('__drawInteriorNpcEarly1400'),'interiors');
ok(src.includes('__drawMatureNpc1296'),'sky');
ok(src.includes('heroTemp:true'),'hero temp honest');
// pose math via evaluating pure parts
const tables=src.slice(src.indexOf('const WALK'),src.indexOf('/* [id'));
const poseSrc=src.slice(src.indexOf('function poseFor'),src.indexOf('function drawSprite'));
const poseFor=new Function(tables+';function table(T,k){k=((k%1)+1)%1;const i=k*(T.length-1),a=Math.floor(i),f=i-a;return T[a]+(T[Math.min(T.length-1,a+1)]-T[a])*f}function ease(k){return table(EASE,Math.max(0,Math.min(1,k)))}'+poseSrc+';return poseFor')();
const w1=poseFor('walk',0.25,1,0.3,'strike'),w2=poseFor('walk',0.75,1,0.3,'strike');
ok(w1.legL>0.5&&w2.legL<-0.5,'walk legs alternate');
ok(w1.liftL>=0&&w1.liftR>=0,'foot lift');
const wk=poseFor('work',0,0.3,0,'strike');ok(wk.arm>0,'work arm gesture');
const tk=poseFor('talk',0,1,0.2,'wave');ok(tk.mouth>0,'talk mouth');
const idl=poseFor('idle',0,1,0.2,'hold');ok(Math.abs(idl.breath)>0,'idle breath');
console.log(`npc-anime-v1788 ${n}/${n} pass`);
