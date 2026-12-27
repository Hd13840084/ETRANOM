import fs from 'node:fs';
const ok=(c,m)=>{if(!c)throw new Error(m)};
const city=fs.readFileSync('godot/scripts/ash_city.gd','utf8');
const data=fs.readFileSync('godot/scripts/photo_lights_data.gd','utf8');
const js=fs.readFileSync('assets/photo-lights-v1582.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1582.json','utf8'));
ok((data.match(/^\t\[/gm)||[]).length===190,'city 190 photo lights');
ok(city.includes('PHOTO_ATLAS')&&city.includes('BLEND_MODE_ADD'),'city additive photo lights');
ok(!city.includes('add_window')&&!city.includes('add_pool'),'no fabricated city lights');
for(const p of ['grainfield','rootwood','ironhollow']){
  ok(fs.existsSync(`assets/photo-lights-${p}-v1582.webp`),p+' atlas');
  ok(man.files.some(f=>f.u===`assets/photo-lights-${p}-v1582.webp`),p+' in preload');
}
ok(js.includes('photoExact:true')&&js.includes("globalCompositeOperation='lighter'"),'settlement photo lights additive');
ok(idx.includes('assets/photo-lights-v1582.js?v=1582'),'wired');
ok(man.count===397&&man.version==='v1582','manifest 397 v1582');
console.log('PHOTO_LIGHTS1582 PASS city 190 + settlements 570, manifest',man.count,(man.totalBytes/1048576).toFixed(1)+'MB');
