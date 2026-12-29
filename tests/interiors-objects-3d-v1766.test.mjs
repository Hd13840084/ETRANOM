import fs from 'node:fs';
import assert from 'node:assert';
let n=0; const ok=(c,m)=>{assert(c,m);n++};
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const guild=fs.readFileSync('assets/guild-interior-v1739.js','utf8');
const mod=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8');
ok(idx.includes('2026-12-29-etranom-v1766'),'index build v1766');
ok(main.includes("BUILD='2026-12-29-etranom-v1766'"),'badge BUILD v1766');
ok(sw.includes('etranom-assets-v1766'),'sw cache v1766');
ok(idx.includes('assets/guild-objects-v1764.js?v=1766'),'guild objects real file (v1765 ref was nonexistent)');
ok(!idx.includes('guild-objects-v1765'),'no nonexistent guild ref');
ok(idx.includes('assets/interiors-objects-3d-v1766.js?v=1766'),'all-interiors module loaded');
ok(guild.includes('keeper=[.87,.537]'),'Toren feet behind counter');
ok(guild.includes('hero.y-945'),'talk distance to Toren behind counter');
ok(!guild.includes('1225,792'),'Toren no longer on counter');
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1766.json','utf8'));
ok(m.version==='v1766'&&m.count===m.files.length,'manifest v1766 count');
const inMan=new Set(m.files.map(f=>f.u));
for(const f of m.files)ok(fs.existsSync(f.u),'manifest file exists '+f.u);
const data=JSON.parse(mod.match(/const DATA1766=(\{.*\});\n  const imgs1766/s)[1]);
const plates=Object.keys(data).sort();
ok(plates.length===26,'26 interiors deep 3d like guild: '+plates.length);
let total=0;
function inPoly(px,py,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const xi=poly[i][0],yi=poly[i][1],xj=poly[j][0],yj=poly[j][1];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))inside=!inside}return inside}
for(const p of plates){
  const d=data[p]; total+=d.layers.length;
  ok(d.layers.length>=6,p+' objects>=6 '+d.layers.length);
  ok(d.walls.length>=1,p+' walls impassable polygons');
  ok(d.foot.length>=d.layers.length,p+' footprints per object');
  for(const l of d.layers){
    const u='assets/interiors/objects/'+p+'/'+l[0];
    ok(fs.existsSync(u),'layer exists '+u);
    ok(inMan.has(u),'layer in manifest '+u);
    ok(l[3]>10&&l[4]>10&&l[5]>l[2],p+' '+l[6]+' bbox/base sane');
    ok(typeof l[7]==='number'&&l[7]>=0&&l[7]<=1,p+' '+l[6]+' depth taken');
  }
  // entrance + centre-south landing must be free (path completely free except real collision)
  for(const [px,py] of [[704,1700],[704,1650]]){
    ok(!d.walls.some(w=>inPoly(px,py,w)),p+' entrance not in wall '+px+','+py);
  }
}
ok(total>=200,'total exact objects '+total);
ok(mod.includes('objectsOnly:true')&&mod.includes('wallsImpassable:true')&&mod.includes('pathCompletelyFree:true'),'flags');
ok(mod.includes('noRectangularClip:true')&&mod.includes('heroNeverUnderLayer:true'),'no rectangle / never under layer');
ok(!mod.includes('ex-40')&&!mod.includes('ey-124'),'no old 80px rectangle clip');
console.log('interiors-objects-3d-v1766',n+'/'+n,'plates',plates.length,'objects',total,'manifest',m.count);
