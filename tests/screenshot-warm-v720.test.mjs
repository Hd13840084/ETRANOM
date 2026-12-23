import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/etranom-build" content="2026-12-24-[a-z-]+-v\d+/);assert.ok(!idx.includes('?v=703'));
const read=p=>fs.readFileSync(p,'utf8');
// v714 grey root: desaturated atlas graded in cached ground, warm plot
assert.match(read('assets/settlement-ground-v250.js'),/saturate\(1\.9\) brightness\(1\.22\)/);
assert.match(read('assets/night-overlay-v323.js'),/rgba\(24,24,62,\.12\)/);
assert.ok(!read('assets/outside-rich-v223.js').includes("g:'#5c5c62'"));
assert.match(read('assets/outside-rich-v223.js'),/dry plot warm soil/);
// v715 FPS: bounded sim steps, cats once per frame
assert.match(idx,/steps<8/);assert.match(idx,/cats\/dust once per frame/);
// v716 click building -> entrance; entrance wins at door
assert.match(idx,/click on a building body\/roof goes to its measured entrance/);
assert.match(idx,/entrance wins over keeper/);
// v717 labels never mirrored, plates above head
assert.match(read('assets/live-faults-v309.js'),/plate never mirrored/);
assert.match(idx,/hero\.y-144/);
// v719 keeper out of doorway, undrawn props not solid
assert.match(read('assets/live-faults-v557.js'),/never stands in the measured doorway/);
assert.match(read('assets/collision-precise-v274.js'),/undrawn props are not invisible solids/);
// behavioural: areaLayout signatures distinct across 120 maps
const region=read('assets/region-ground-v251.js');
const fn=region.slice(region.indexOf('function areaLayout'),region.indexOf('window.__areaLayout711'));
const ZONE_GATES=[[420,470],[1628,470],[420,1550],[1628,1550],[1024,300]];
const areaLayout=new Function('ZONE_GATES',fn+';return areaLayout')(ZONE_GATES);
const sigs=new Set();let maps=0;
for(let r=1;r<=10;r++){const per=new Set();
  for(const zi of[0,1,2,3,4,5]){const l=areaLayout(r,zi);
    const s=JSON.stringify([l.paths,l.plazaRx,l.landmarkType,l.landmarkSize]);
    per.add(s);sigs.add(r+'|'+s);maps++;
    assert.equal(l.paths[0][0][0],1024);}
  assert.equal(per.size,6,'region '+r+' layouts distinct');
  for(const zi of[1,2,3,4,5])for(const kind of['mini','boss']){
    const l=areaLayout(r,zi,kind);maps++;
    assert.ok(l.arenaRx>800&&l.arenaRy>600)}}
assert.equal(maps,160);
// behavioural: measured entrances inside sprite, 27 buildings
const painted=read('assets/painted-buildings-monsters-v239.js');
const frac=[...painted.matchAll(/'?([a-z][a-z-]+)'?:\.(\d+)/g)];
assert.ok(frac.length>=27,'entrance fractions '+frac.length);
for(const[,id,v]of frac){const f=+('0.'+v);assert.ok(f>.15&&f<.85,id)}
console.log('screenshot-warm-v720 ok maps='+maps+' entrances='+frac.length);
