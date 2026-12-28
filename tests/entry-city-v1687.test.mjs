import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1687.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1687.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('quantitative: green-cast/chartreuse paving + smooth cream near zero, grass intact',()=>{
 const py=`
from PIL import Image
import numpy as np, json
from scipy import ndimage as ndi
g=np.array(Image.open('assets/ash-city/ground.webp').convert('RGB')).astype(np.float32)
R,G,B=g[...,0],g[...,1],g[...,2]
lum=0.299*R+0.587*G+0.114*B; sat=g.max(2)-g.min(2)
stone=(R>=G-20)&(lum>70)&(lum<230)&(sat<160)
grass=(G>R+25)&(G>B+25)&(G>90)
sf=ndi.uniform_filter(stone.astype(np.float32),71); gf=ndi.uniform_filter(grass.astype(np.float32),71)
paving=(sf>0.55)&(gf<0.20)
yy,xx=np.mgrid[0:2304,0:4096]; plaza=((xx-2050)/470)**2+((yy-920)/360)**2<1
gc=paving&(G>R+8)&(lum>70); chart=paving&(G>145)&(G-R>22)&(B<100)
cream=(R>195)&(G>170)&(B>125)&(R-B>25)&(R-B<95)&(np.abs(R-G)<45)
m=ndi.uniform_filter(lum,15); m2=ndi.uniform_filter(lum*lum,15)
std=np.sqrt(np.maximum(m2-m*m,0)); sc=cream&(std<9)
print(json.dumps({'plaza_greencast_pct':float(100*(gc&plaza).sum()/max(1,(paving&plaza).sum())),
 'plaza_chartreuse_px':int((chart&plaza).sum()),'smooth_cream_px':int(sc.sum()),
 'grassfield_green_pct':float(100*grass[650:950,2350:2750].mean())}))`;
 const d=JSON.parse(execFileSync('python3',['-c',py],{encoding:'utf8'}));
 console.log(' metrics',d); /* before v1687: 2.774% / 4049px / 2763px / 26.23% */
 assert(d.plaza_greencast_pct<0.2,'plaza green-cast paving near zero');
 assert(d.plaza_chartreuse_px<250,'plaza chartreuse tiles near zero');
 assert(d.smooth_cream_px<1000,'smooth cream smears mostly gone');
 assert(d.grassfield_green_pct>23.5,'grass field untouched')});
t('root2: lamp glow off in day, night alpha unchanged (.66)',()=>{
 assert(nat.includes('x.globalAlpha=.02+night*.64'));
 assert(!nat.includes('x.globalAlpha=.16+night*.5'));
 assert(nat.includes('lamps off in day'))});
t('ground hash-keyed fresh download, native renamed',()=>{
 const gf=man.files.find(f=>f.u==='assets/ash-city/ground.webp');assert(gf);
 assert.notEqual(gf.h,'eb78e885bdc2d656'); /* v1686 ground replaced */
 assert(man.files.some(f=>f.u==='assets/ash-city-native-v1687.js'));
 assert(!man.files.some(f=>f.u.includes('1686')));
 assert(nat.includes('green-cast'));assert(!nat.includes('canopy'))});
t('entry/buttons/FPS/single-loop intact',()=>{
 assert(idx.includes('__wholeContentReady1654'));
 assert(main.includes('function scheduleFrame1683()'));
 assert(!main.includes('requestAnimationFrame(frame)'));
 assert(idx.includes('assets/ash-city-native-v1687.js?v=1687'));
 assert(nat.includes('drawNpc(r.n)'));assert(nat.includes('drawHero(heroAlpha)'));
 assert(nat.includes('_top1686=cam.y-cam.viewH/2')); /* v1686 culling kept */
 assert(nat.includes('_npcDepth1686'))});
t('one manifest only, exact files',()=>{
 assert.deepEqual(fs.readdirSync('assets').filter(f=>f.startsWith('preload-manifest')),
  ['preload-manifest-v1687.json']);
 assert.equal(man.version,'v1687');assert.equal(man.files.length,man.count);
 for(const f of man.files){assert.equal(fs.statSync(f.u).size,f.s,f.u);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16),f.h,f.u)}});
t('stamps v1687 one version',()=>{
 for(const s of[idx,main,sw])assert(s.includes('v1687'));
 assert(!idx.includes('etranom-v1686'));assert(!idx.includes('?v=1686'));
 assert(main.includes("BUILD='2026-12-28-etranom-v1687'"));
 assert(idx.includes('assets/main.js?v=1687'))});
console.log(`entry-city-v1687 ${n}/${n}`);
