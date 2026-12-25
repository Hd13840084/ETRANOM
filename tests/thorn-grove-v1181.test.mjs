import fs from 'node:fs';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
for(const n of['richThornDetail1181','thornTree1181','thornCamp1181','thornRuins1181','roseShrine1181','thornLookout1181','thornLantern1181'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1181')>=26,'dense thorn trees '+count('TREES1181'));
ok(count('ROCKS1181')>=12,'rocks');
ok(count('LANTERNS1181')>=10,'lanterns');
ok(count('POOLS1181')===3,'extra poison pools');
ok(d.includes('اردوگاه خارپیمایان')&&d.includes('ویرانهٔ باغ خار')&&d.includes('زیارتگاه رز خار'),'labels');
ok(d.includes('richThornDetail1181(cam)'),'rich ground not simple');
ok(d.includes('thornTree1181(t[0]'),'thorn trees drawn separate');
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1181'),'meta+BUILD v1181');
ok((idx.match(/\?v=1181/g)||[]).length===142,'all 142 assets v1181');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
