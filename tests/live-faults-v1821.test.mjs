import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1821.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1821"')&&main.includes("BUILD='2026-12-30-etranom-v1821'")&&sw.includes("CACHE='etranom-assets-v1821'"),'version stamps v1821');
ok(idx.includes("fetch('assets/preload-manifest-v1821.json?v=1821")&&idx.includes("_j1657.version!=='v1821'")&&!idx.includes('preload-manifest-v1815'),'manifest fetch/expected v1821 no stale stamp');
ok(man.version==='v1821'&&man.count===man.files.length&&man.count===1172&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1821 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
/* armour base + east structure exact solid; furnace/ingot solid with
   accessible approach path (BFS footprint-free from exit) */
{const get=n=>JSON.parse(obj.match(new RegExp('const '+n+'=(\\{.*?\\});\\n'))[1]);
 const data=get('DATA1766').smith;
 const polys=[...get('COUNTER1812').smith,...get('OBJECT1813').smith,...get('OBJECT1814').smith,...get('OBJECT1815').smith,...get('OBJECT1816').smith,...(data.walls||[]),...(data.foot||[])];
 const inside=(px,py,poly)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))ins=!ins}return ins};
 const solid=(x,y)=>x<64||x>1344||y<250||y>1748||polys.some(p=>inside(x,y,p))||data.layers.some(l=>/crystal/.test(l[6])&&x>l[1]+6&&x<l[1]+l[3]-6&&y>l[2]+l[4]*.42&&y<l[5]);
 const foot=(x,y)=>[[0,0],[-24,0],[24,0],[0,-12],[0,12],[-18,-9],[18,-9],[-18,9],[18,9]].some(([dx,dy])=>solid(x+dx,y+dy));
 ok(solid(1200,1210),'lower armour wooden base front solid (was standable from south)');
 ok(solid(1300,1030)&&solid(1330,1150),'between armours + east crates/lantern structure solid');
 ok(solid(500,450)&&solid(840,440)&&solid(670,680),'furnace + ingot pile + anvil bodies solid');
 ok(!foot(560,820)&&!foot(560,1000)&&!foot(704,1490)&&!foot(1200,1260),'work/talk/exit/south-of-base lanes open, no invisible wall');
 const seen=new Set(['704,1600']),q=[[704,1600]];
 while(q.length){const [x,y]=q.pop();for(const [dx,dy] of [[8,0],[-8,0],[0,8],[0,-8]]){const n=[x+dx,y+dy],k=n.join(',');
   if(!seen.has(k)&&n[0]>=64&&n[0]<=1344&&n[1]>=250&&n[1]<=1748&&!foot(n[0],n[1])){seen.add(k);q.push(n)}}}
 const reach=(x,y)=>[...seen].some(k=>{const [a,b]=k.split(',').map(Number);return Math.abs(a-x)<=8&&Math.abs(b-y)<=8});
 ok(reach(544,704),'accessible path exit -> furnace/anvil gap (direct collision testable)');
 ok(reach(840,584),'accessible path exit -> ingot pile south face');
 ok(reach(560,824)&&reach(560,1000)&&reach(704,1496),'work/talk/exit reachable');
 ok(reach(1200,1260)&&reach(1216,1256),'armour base south + barrel/armour gap directly approachable');
 ok(reach(544,680),'west of anvil click target reachable');
 /* shortest BFS route exit->north gap must use the direct gap, not detour south of anvil */
 const prev=new Map([['704,1600',null]]),qq=[[704,1600]];
 while(qq.length){const [x,y]=qq.shift();if(Math.abs(x-544)<=8&&Math.abs(y-704)<=8)break;
  for(const [dx,dy] of [[8,0],[-8,0],[0,8],[0,-8]]){const n=[x+dx,y+dy],k=n.join(',');
   if(!prev.has(k)&&seen.has(k)){prev.set(k,x+','+y);qq.push(n)}}}
 let cur=[...prev.keys()].find(k=>{const [a,b]=k.split(',').map(Number);return Math.abs(a-544)<=8&&Math.abs(b-704)<=8});
 const route=[];while(cur){route.push(cur.split(',').map(Number));cur=prev.get(cur)}
 ok(route.length>0&&route.some(([x,y])=>x>=440&&x<=620&&y>=620&&y<=780),'direct furnace-anvil gap route exists');
 ok(route.length<220,'direct gap route is short, no south detour loop');}
/* v1817 depth: whole-layer exact silhouette, no hero-box crop rectangle, ring on top */
ok(obj.includes('x.drawImage(im,l[1],l[2],l[3],l[4]);'),'full-layer cover exact silhouette');
ok(!obj.includes('const ix0=Math.max(l[1],ex-72)'),'hero-box crop rectangle deleted (legs/half-body straight cut root)');
ok(!obj.includes('drawHeroRing()}catch(e){} /* v1817 ring'),'v1821 ring not redrawn over ingot top edge');
ok(obj.includes('for(const _dx1817 of[-24,-12,0,12,24])'),'body-width alpha gate beside object');
ok(obj.includes('const _al1817=new Uint8Array'),'alpha-only mask FPS');
/* v1817 click paths: interior direct exact channel first, snap verification no clearance seal */
ok(main.includes("scene==='in'?[0,14,22,30]:[30,22,14,0]"),'interior direct gap path first, city clearance kept');
ok(main.includes("scene==='in'?12:16,scene==='in'?0:14"),'click armour base/gap snap reachable edge verification');
ok(main.includes('window.__gridStatic1817=true')&&obj.includes('if(window.__gridStatic1817)return false'),'static interior path grid, keeper ghost excluded');
ok(main.includes("scene==='in'||performance.now()-_gc1508.at<30000"),'interior grid permanent, no 30s rebuild hitch');
/* v1817 FPS: glow tint cached, no per-frame hue filter in interior modules */
for(const f of ['assets/interiors-5-v1739.js','assets/interiors-remaining-v1739.js','assets/guild-interior-v1739.js','assets/battle-interior-v1739.js']){
 const t=fs.readFileSync(f,'utf8');
 ok(t.includes('_glowTint1817')&&!t.includes("if(hue)x.filter='hue-rotate'"),'glow tint cached '+f)}

/* v1821 live v1817 faults */
{const stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),
 mot=fs.readFileSync('assets/npc-motion-v1809.js','utf8');
 ok(stat.includes('SCALED1818')&&stat.includes("c.ellipse(px,py+2,H*.25"),'Sara guest pre-scaled opaque body + contact shadow, feet grounded');
 ok(stat.includes('if(_body1818&&')&&stat.includes('return _b1818;'),'static labels gated on visible body, honest return');
 ok(mot.includes('"out": [[600, 1470], [360, 1470]]')&&!mot.includes('[850, 1470]'),'Bram route west on smithy front road, off alchemy dome');
 ok(mot.includes("_body1818=staticNpc")&&mot.includes('if(_body1818&&'),'far ready label has static body under it, no floating label');
 ok(mot.includes('if(name&&_body1818)label'),'inside keeper label gated on body');
 ok(mot.includes('Math.floor(rec.v.currentTime*15)'),'clip cache redraw only on real 15fps frame FPS');
 ok(main.includes("scene==='in'?Math.max(0,py-qy)*1.2-Math.max(0,qy-py)*1.2:0"),'interior click on solid resolves front/south edge, not behind ingots');
 ok(obj.includes('Ring now stays')&&!obj.includes('ring always on top of cover'),'ring under exact silhouette cover depth');}

/* v1821 live v1818 faults: scene separation, no clamp-displaced
   keeper/guest plate, Sara/Bram pre-decoded, indoor video pause FPS */
{const stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),
 mot=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),
 ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
 ok(mot.includes("scene!=='city')return"),'city drawNpc gated city scene only, no label leak inside');
 ok(stat.includes('n.scene!==scene'),'static drawNpc scene separation');
 ok(ci.includes('never clamp-displaced')&&!ci.includes('Math.max(viewBox.y0+48'),'keeper/guest plate glued or hidden, no floating top plate');
 ok(main.includes('!noStack){px=Math.max(viewBox.x0'),'body label never clamp-displaced in main label()');
 ok(stat.includes('_warm1819')&&stat.includes("'guest'"),'Sara guest + keeper bodies pre-decoded at idle');
 ok(mot.includes("!k.startsWith(def.npc+':')"),'other city clips paused indoors FPS');
 ok(mot.includes('drawInside')&&mot.includes('staticNpc(curB.id'),'Bram inside cycle static fallback visible opaque');}

/* v1821 live v1819 faults: Sara opaque+alive, one Bram instance,
   separation/footprint/shadow, near-only talk, FPS */
{const stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),
 mot=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),
 ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
 ok(stat.includes('a>=40)px[i]=255'),'Sara body pixels exactly opaque in cache');
 ok(ci.includes('(travel-.5)*124')&&ci.includes('_bob1820'),'Sara alive wider errand walk + bob/breathing');
 ok(!idx.includes('bram-motion-v1802.js')&&!fs.existsSync('assets/bram-motion-v1802.js'),'duplicate Bram module deleted, one instance');
 ok(!fs.existsSync('assets/sena-motion-v1805.js'),'superseded Sena module file deleted');
 ok(mot.includes('oneInstancePerScene:true'),'one NPC instance per scene state');
 ok(mot.includes("min=st.mode==='walk'?86:76")&&mot.includes('hero.x+dx/d*min'),'NPC hero separation body gap every mode');
 ok(mot.includes("foot1820('npc:'+n.b.id")&&mot.includes("foot1820('keeper:'+curB.id")&&ci.includes("before('guest:'+b.id"),'footprints planted outside/inside/guest');
 ok(mot.includes("rgba(0,0,0,.42)")&&stat.includes("rgba(0,0,0,.42)"),'clear contact shadow motion+static');
 ok(mot.includes('dk<=215')&&mot.includes('nearRange976:215')&&mot.includes('return null}'),'inside talk near-only authoritative, no far rect underneath');
 ok(main.includes("(_dupExit1815||!near)?'none'"),'act button near-only, exit separate always inside');
 ok(mot.includes('bodyH/c.body*1.25'),'clip frame cache display-scale FPS');
 ok(mot.includes('>520; /* v1821 FPS'),'clip decode near only, static body beyond FPS');
 /* separation simulation: Bram walk path through hero never overlaps */
 const avoid=(st,hx,hy)=>{const dx=st.x-hx,dy=st.y-hy,d=Math.hypot(dx,dy),min=86;
  if(d<min){if(d<.01)st.x+=min;else{st.x=hx+dx/d*min;st.y=hy+dy/d*min}}return st};
 let worst=1e9;for(let x=360;x<=600;x+=4){const st=avoid({x,y:1470},480,1470);
  worst=Math.min(worst,Math.hypot(st.x-480,st.y-1470))}
 ok(worst>=85.9,'simulated Bram walk through hero keeps >=86 gap, worst '+worst.toFixed(1));}
/* v1821 live v1820 faults: Sara pale/static/dark fragments, label
   overlap near, hero ring below feet, FPS */
{const stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),
 ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
 ok(stat.includes('comp[i]!==best')&&stat.includes('outside[i]'),'guest design fragments removed + interior holes inpainted in cache');
 ok(ci.includes('T*.30+idx*.19')&&ci.includes('(travel-.5)*124'),'Sara errand cycle 3.3s wider walk, short pause');
 ok(main.includes('_try1730<(noStack?4:7)'),'body labels stack up to three slots, no overlap near hero');
 ok(main.includes('ellipse(hero.x,hero.y-3,42,5.5'),'hero ring seated on feet, not below');
 /* guest walk amplitude/period simulation */
 const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;let mn=1e9,mx=-1e9,moving=0;
 for(let T=0;T<3.34;T+=.05){const cyc=(T*.30+3*.19)%1;
  const travel=cyc<.42?ease(cyc/.42):cyc<.54?1:1-ease((cyc-.54)/.46);
  const x=(travel-.5)*124;mn=Math.min(mn,x);mx=Math.max(mx,x);
  if(cyc<.42||cyc>=.54)moving++}
 ok(mx-mn>120&&moving>40,'simulated Sara walk spans >120px, moving most of cycle');}
console.log(total-fail+'/'+total);process.exit(fail?1:0);
