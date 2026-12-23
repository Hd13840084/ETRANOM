import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/difficulty-craft-v218.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('difficulty-craft-v218')&&s.includes('diffMult()'),'build+hook');
a(js.includes('جهنمی')&&js.includes('سخت'),'hard hellish');
a(js.includes('کورهٔ خاکستر')&&js.includes('craftItem')&&js.includes('enchantAsh'),'craft enchant');
console.log('difficulty-craft-v218 ok');
