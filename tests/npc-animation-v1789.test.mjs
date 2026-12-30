import fs from 'fs';import assert from 'assert';
let n=0;const ok=(c,m)=>{assert(c,m);n++};
const src=fs.readFileSync('assets/npc-animation-v1789.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('assets/npc-animation-v1789.js?v=1789'),'index loads v1789');
ok(!idx.includes('npc-anime-v1788.js'),'rejected warp module gone from index');
ok(!fs.existsSync('assets/npc-anime-v1788.js'),'warp module deleted');
global.window={};global.document={createElement:()=>({getContext:()=>({})})};
global.Image=function(){};
await import('../assets/npc-animation-v1789.js').catch(()=>{});
/* module is IIFE using window; load via eval for pure API */
const A=global.window.__npcAnimation1789;
ok(A&&A.version==='v1789','api version');
ok(A.designs===49,'49 designs');
ok(new Set(A.designsList.map(d=>d[0])).size===49,'49 distinct');
for(const d of A.designsList){
 ok(fs.existsSync(`assets/npc-anime-v1788/${d[0]}.webp`),'sprite '+d[0]);
 const polys=A.partPolys(d[3]);
 for(const part of['head','torso','armLup','armRup','armLlo','armRlo','legLup','legRup','legLlo','legRlo','cloak'])
  ok(polys[part]&&polys[part].length>=4,d[0]+' part '+part);
 if(d[3]==='dress'||d[3]==='robe')ok(polys.skirt,d[0]+' skirt');
 for(const act of['idle','walk','talk','work','greet','startle','grief','celebrate','point']){
  const p=A.poseFor(act,.5,2.3,.37,d[2],d[3]);
  for(const k of['hipL','kneeL','shR','elR','head','torso'])
   ok(Number.isFinite(p[k]),d[0]+' '+act+' '+k);
 }
}
/* limb variance: walk legs/arms alternate, knees bend */
const w=[0,.25,.5,.75].map(ph=>A.poseFor('walk',ph,1,.3,'hammer','bulky'));
ok(Math.max(...w.map(p=>p.hipL))-Math.min(...w.map(p=>p.hipL))>.7,'hip swing variance');
ok(Math.max(...w.map(p=>p.kneeL))>.55,'knee bends in swing');
ok(Math.max(...w.map(p=>p.shL))-Math.min(...w.map(p=>p.shL))>.7,'arm swing variance');
ok(w[1].hipL*w[1].shL<0,'opposite arm/leg');
ok(Math.max(...w.map(p=>Math.abs(p.ankL)))>.2,'ankle roll');
/* work loops distinct per identity */
const bram=A.poseFor('work',0,3.0,.37,'hammer','bulky');
const bram2=A.poseFor('work',0,3.45,.37,'hammer','bulky');
ok(Math.abs(bram.shR-bram2.shR)>.35,'hammer arm travels');
const liora=A.poseFor('work',0,3.0,.37,'stir','robe');
ok(Math.abs(liora.shR-bram.shR)>.1||Math.abs(liora.elR-bram.elR)>.1,'stir differs hammer');
const sena=A.poseFor('work',0,3.0,.37,'orbs','dress');
ok(sena.fx===1&&sena.shL>.5,'sena orbs both arms');
const arden=A.poseFor('work',0,3.0,.37,'salute','armor');
ok(arden.shR<-1.9,'arden salute arm up');
/* idle life + blink + talk mouth */
let blinkMax=0;for(let t=0;t<4;t+=.05)blinkMax=Math.max(blinkMax,A.poseFor('idle',0,t,.3,'serve','dress').blink);
ok(blinkMax>.8,'blink closes');
ok(A.poseFor('talk',0,2.1,.3,'serve','dress').mouth>0,'talk mouth');
ok(A.poseFor('greet',.5,4,.3,'serve','dress').shR<-1.6,'greet wave arm');
ok(A.poseFor('startle',.5,5,.3,'serve','dress').hop>4,'startle hop');
ok(A.poseFor('grief',0,5,.3,'serve','dress').head>.25,'grief bow head');
/* performance budget: part draws per NPC bounded */
ok((src.match(/drawPart\(c/g)||[]).length<=14,'bounded part draws');
ok(!src.includes('STRIPS'),'no strip warp remains');
console.log(`npc-animation-v1789 ${n}/${n} pass`);
