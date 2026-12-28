import assert from 'node:assert';import fs from 'node:fs';
// v1629 isolation: city presentation starts only visible in-city, shows
// only on painted-bright proof, render target fixed once. Designing or
// FPS-tuning another part can never resize/hide/blacken the city again.
const sw=fs.readFileSync('sw.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),idx=fs.readFileSync('index.html','utf8'),
gd=fs.readFileSync('godot/scripts/ash_city.gd','utf8'),
man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1629.json','utf8'));
assert(sw.includes("if(u.pathname.includes('/godot-city/'))return;"),'city bundle not isolated from stored-content map');
assert(entry.includes("frame.src='/godot-city/?v=1629'"),'entry not on v1629 city');
assert(entry.includes('__godotCityPreload1629=function(){return Promise.resolve(true)}'),'city still starts occluded behind boot cover');
assert(entry.includes('if(paintedMean>=0.03)ready=true;'),'city not gated on painted-bright proof');
assert(!entry.includes('if(readyAt)ready=true;'),'engine-ready alone still shows city');
assert(gd.includes('if render_cap_target != Vector2i.ZERO:'),'render target not fixed once');
assert(!gd.includes('render_cap_px * 0.62')&&!gd.includes('render_cap_px * 1.30'),'adaptive render resize remains');
assert(city.includes('"executable":"index-v1629"')&&city.includes('src="index-v1629.js"'),'city bundle not version-addressed');
for(const ext of ['js','pck','wasm'])assert(fs.existsSync('godot-city/index-v1629.'+ext),'missing bundle '+ext);
assert(man.version==='v1629'&&man.count===460,'manifest mismatch');
assert(man.files.every(f=>fs.existsSync(f.u)),'manifest lists missing file');
assert(man.files.some(f=>f.u==='godot-city/index.html'),'manifest city html path wrong');
assert(idx.includes('etranom-v1629'),'index version mismatch');
console.log('isolation-v1629 PASS');
