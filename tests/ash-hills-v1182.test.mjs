import fs from 'node:fs';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
for(const n of['richAshHillsDetail1182','ashCamp1182','ashRuins1182','ashShrine1182','ashWatch1182','ashLantern1182'])
 ok(d.includes('function '+n),'landmark '+n);
const count=n=>{const m=d.match(new RegExp('const '+n+'=\\[([\\s\\S]*?)\\];'));return m?(m[1].match(/\[/g)||[]).length:0};
ok(count('TREES1182')>=26,'dense burnt trees '+count('TREES1182'));
ok(count('ROCKS1182')>=14,'rocks');
ok(count('LANTERNS1182')>=10,'lanterns');
ok(count('VENTS1182')===4,'extra vents');
ok(d.includes('اردوگاه کوه‌پیمایان خاکستر')&&d.includes('ویرانهٔ دیده‌بان کهن')&&d.includes('زیارتگاه قلهٔ خاکستر')&&d.includes('برج دیده‌بانی قله'),'labels');
ok(d.includes('richAshHillsDetail1182(cam)'),'rich ground not simple');
ok(d.includes('TREES1182.forEach'),'trees drawn separate');
ok(d.includes('watch footprint, climb clear'),'watch collision climb clear');
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('2026-12-25-etranom-v1182'),'meta+BUILD v1182');
ok((idx.match(/\?v=1182/g)||[]).length===142,'all 142 assets v1182');
ok(!idx.includes('کلش')&&!d.includes('کلش'),'no Clash word');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
