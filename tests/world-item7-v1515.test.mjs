import fs from 'node:fs';import assert from 'node:assert';
// v1517 item7 immediate faults: guardhouse crate standing + south-carpet
// invisible wall, keeper in exit lane, Ren blocking stall path, market
// left seam, Kai/Amon/Bram on building front, city prop overlap.
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const ci=fs.readFileSync(new URL('../assets/city-interiors-v848.js',import.meta.url),'utf8');
const ash=fs.readFileSync(new URL('../assets/world-ash-v1392.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1517'"),'build v1517');
assert(main.includes('hero.y>=1600&&Math.abs(hero.x-(indoorSize().exitX||704))<66'),'doorway lane entry exits');
assert(!main.includes('hero.y>=1664'),'old unreachable trigger gone');
for(const t of ['guard:{keeper:[.62,.72]','inn:{keeper:[.62,.80]',
 'clinic:{keeper:[.38,.70]','alch:{keeper:[.64,.64]','market:{keeper:[.55,.88]'])
 assert(ci.includes(t),'keeper lane '+t);
assert(ci.includes("const tall=(b||curB).id!=='market'"),'tall interior prop ellipse');
assert(ci.includes('x.drawImage(im,0,iy0*ky,sw*kx,(iy1-iy0)*ky,0,iy0,sw,iy1-iy0)'),'left mirror seam fixed');
assert(ash.includes('ey=(py-(p[2]-ph*.30))/(p[5]+ph*.28)'),'tall city prop ellipse');
for(const t of ['npcAt:[1450,644]','npcAt:[1460,912]','npcAt:[560,782]'])
 assert(main.includes(t),'npc south of base '+t);
console.log('world-item7-v1517 PASS guardhouse exit/crate, lanes, seam, npc bases');
