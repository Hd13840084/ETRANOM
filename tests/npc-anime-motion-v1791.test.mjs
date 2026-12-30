import fs from 'fs';import vm from 'vm';import assert from 'assert';
const root=new URL('..',import.meta.url).pathname;
const src=fs.readFileSync(root+'assets/npc-anime-motion-v1791.js','utf8');
let n=0;const ok=(c,m)=>{assert(c,m);n++};
ok(!/partPolys|PIVOTS|drawPart\(/.test(src),'no part-cut rig code');
ok(/continuousMesh:true/.test(src)&&/partCuts:false/.test(src),'mesh flags');
const ctx={window:{},document:{createElement:()=>({getContext:()=>({})})},Image:class{},performance:{now:()=>0},console};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
const A=ctx.__npcAnimeMotion1791;
ok(A.designs===49,'49 designs');
const actions=['idle','walk','talk','work','greet','startle','grief','celebrate','point'];
for(const d of A.designsList){
 ok(fs.existsSync(root+'assets/npc-anime-v1788/'+d[0]+'.webp'),'sprite '+d[0]);
 for(const action of actions){
  let mn=1e9,mx=-1e9,maxAbs=0;
  for(let k=0;k<8;k++){
   const t=k*.37,phase=k/8,p=A.poseFor(action,phase,t,.37,d[2],d[3]);p.shift=0;
   for(let r=0;r<=12;r++)for(let c=0;c<=8;c++){
    const[dx,dy]=A.displace(c/8,r/12,p,action,phase,t,.37,d[2],d[3]);
    ok(Number.isFinite(dx)&&Number.isFinite(dy),'finite');
    mn=Math.min(mn,dx);mx=Math.max(mx,dx);maxAbs=Math.max(maxAbs,Math.abs(dx),Math.abs(dy));
    /* continuity: neighbour grid point displacement differs smoothly */
    if(c<8){const[dx2]=A.displace((c+1)/8,r/12,p,action,phase,t,.37,d[2],d[3]);
     ok(Math.abs(dx2-dx)<10.5,'continuous '+d[0]+' '+action)}
   }
  }
  ok(mx-mn>1.2,'movement variance '+d[0]+' '+action+' '+(mx-mn));
  ok(maxAbs<=14.01,'bounded displacement');
 }
}
const index=fs.readFileSync(root+'index.html','utf8');
ok(index.includes('npc-anime-motion-v1791.js?v=1791'),'index module');
ok(!index.includes('npc-animation-v1789'),'old module unreferenced');
ok(index.includes('etranom-v1791'),'index version');
ok(fs.readFileSync(root+'assets/main.js','utf8').includes('etranom-v1791'),'main version');
ok(fs.readFileSync(root+'sw.js','utf8').includes('v1791'),'sw version');
ok(!fs.existsSync(root+'assets/npc-animation-v1789.js'),'old module deleted');
console.log('npc-anime-motion-v1791',n+'/'+n);
