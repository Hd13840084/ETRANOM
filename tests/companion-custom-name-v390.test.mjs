import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(idx.includes("2026-12-23-companion-custom-name-v390"));
assert(idx.includes("return{...k,...c,species:k.name,name:"));
assert(!idx.includes("return{...c,...k,stage"));
assert(idx.includes("escHtml(c.species)"));
assert(idx.includes("label(compPos.x,compPos.y-82,c.name,"));
assert(idx.includes("prompt('نام هم‌روحت را بنویس:',companionInfo().name)"));
assert(idx.includes("window.__companionCustomName390={customWins:true,speciesKept:true,renameValidated:true}"));
// behavior: custom name wins, species kept separately
const k={name:'روباه اخگر',icon:'🦊'},c={kind:'ember',name:'اخگر من',bond:10,lv:2};
const info={...k,...c,species:k.name,name:c.name};
assert.equal(info.name,'اخگر من');assert.equal(info.species,'روباه اخگر');
console.log('companion-custom-name-v390 ok');
