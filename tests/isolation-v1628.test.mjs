import assert from 'node:assert';import fs from 'node:fs';
// v1628 isolation guard (Eron order): designing one part must never break another.
// City bundle is version-addressed and bypasses the stored-content map, so an
// old stored black city can never be served under a new version badge.
const sw=fs.readFileSync('sw.js','utf8'),entry=fs.readFileSync('assets/godot-city-entry-v1569.js','utf8'),
city=fs.readFileSync('godot-city/index.html','utf8'),idx=fs.readFileSync('index.html','utf8'),
man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1628.json','utf8'));
assert(sw.includes("if(u.pathname.includes('/godot-city/'))return;"),'city bundle not isolated from stored-content map');
assert(entry.includes("frame.src='/godot-city/?v=1628'"),'entry not on v1628 city');
assert(city.includes('"executable":"index-v1628"')&&city.includes('src="index-v1628.js"'),'city bundle not version-addressed');
assert(!city.includes('"index.pck"')&&!city.includes('src="index.js"'),'plain stale bundle name remains');
for(const ext of ['js','pck','wasm'])assert(fs.existsSync('godot-city/index-v1628.'+ext),'missing bundle '+ext);
assert(man.version==='v1628'&&man.files.some(f=>f.u==='godot-city/index-v1628.pck')&&man.files.some(f=>f.u==='godot-city/index-v1628.wasm'),'manifest bundle mismatch');
assert(idx.includes('etranom-v1628'),'index version mismatch');
console.log('isolation-v1628 PASS');
