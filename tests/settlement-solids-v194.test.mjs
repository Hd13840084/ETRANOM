import assert from 'node:assert';import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(html.includes("const BUILD='2026-12-23-settlement-solids-v194'"),'build v194');
assert.ok(html.includes('content="2026-12-23-settlement-solids-v194"'),'meta v194');
assert.ok(html.includes('const SETTLEMENT_SOLIDS={'),'solids table');
assert.ok(html.includes('SETTLEMENT_SOLIDS[scene]'),'solidAt uses solids');
assert.ok(html.includes('v194 tree/lamp/cart/bench solid'),'solid comment');
// extract plain-data objects from index.html
const grab=name=>{const i=html.indexOf('const '+name+'=');assert.ok(i>=0,name);
 let d=0,j=html.indexOf('{',i);const s=j;
 for(;j<html.length;j++){if(html[j]==='{')d++;else if(html[j]==='}'&&--d===0)break}
 return eval('('+html.slice(s,j+1)+')')};
const SETTLEMENTS=grab('SETTLEMENTS'),SOLIDS=grab('SETTLEMENT_SOLIDS');
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d),r=15;
function solid(sid,px,py,decor=true){const st=SETTLEMENTS[sid];
 if(px<110||px>1938||py<110||py>1917)return true;
 for(const b of st.buildings){const f=b.fp;if(px>f[0]-r&&px<f[1]+r&&py>f[2]&&py<b.y-6)return true}
 if(dist(px,py,st.gate[0],st.gate[1])<52)return true;
 if(dist(px,py,st.center[0],st.center[1])<st.center[2]+r)return true;
 if(!decor)return false;
 const ss=SOLIDS[sid];for(const c of ss.c)if(dist(px,py,c[0],c[1])<c[2]+r)return true;
 for(const q of ss.r)if(px>q[0]-r&&px<q[2]+r&&py>q[1]-r&&py<q[3]+r)return true;
 return false}
for(const [sid,st] of Object.entries(SETTLEMENTS)){
 const ss=SOLIDS[sid];assert.ok(ss&&ss.c.length>=14,sid+' decor solids present');
 // key points stay clear: spawn, every entrance step, outdoor npc homes
 assert.ok(!solid(sid,st.spawn[0],st.spawn[1]),sid+' spawn clear');
 for(const b of st.buildings)assert.ok(solid(sid,b.x,b.y+34)===solid(sid,b.x,b.y+34,false),sid+' entrance not newly blocked '+b.id);
 // BFS on 40px grid from spawn: entrances, gate approach, centre approach reachable
 const step=40,W=Math.ceil(2048/step),H=Math.ceil(2027/step),seen=new Set(),q=[st.spawn];
 const key=(x,y)=>Math.round(x/step)+','+Math.round(y/step);
 seen.add(key(st.spawn[0],st.spawn[1]));
 while(q.length){const [x,y]=q.pop();
  for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);
   if(seen.has(k)||solid(sid,nx,ny))continue;seen.add(k);q.push([nx,ny])}}
 const reach=(x,y,label)=>{let ok=false; // within interact radius 190 of target
  for(const k of seen){const [gx,gy]=k.split(',').map(Number);
   if(Math.hypot(gx*step-x,gy*step-y)<170){ok=true;break}}
  assert.ok(ok,sid+' reachable '+label)};
 for(const b of st.buildings)reach(b.x,b.y+34,'entrance '+b.id);
 reach(st.gate[0],st.gate[1]+120,'return gate approach');
 reach(st.center[0],st.center[1]+st.center[2]+90,'centre approach');
 // decor really blocks: centre of first solid circle is solid
 assert.ok(solid(sid,ss.c[0][0],ss.c[0][1]),sid+' decor blocks');
}
console.log('settlement-solids-v194 ok: decor solid in 3 settlements, spawn/entrances clear, BFS paths open');
