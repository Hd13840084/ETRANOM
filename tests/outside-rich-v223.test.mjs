import fs from 'node:fs';
const s=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../assets/outside-rich-v223.js',import.meta.url),'utf8');
const a=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
a(s.includes('outside-rich-v223'),'build wired');
a(js.length>15000,'rich renderer size');
for(const k of ['drawGround','drawRoads','drawWater','drawLandmark','drawCentralPlaza',
'drawRichPlot','outInWater','outOnBridge','معدن آهن سرد','خرابه و غار',
'آسیاب رود','برج دیده‌بانی','تاج خاکستر','میدان مرکزی','زمین خالی'])
  a(js.includes(k),k);
a(js.includes('ents.sort'),'depth sort');
a(js.includes('solidAt=function'),'collision');
a(!js.includes("globalAlpha=.55"),'no flat district tint');
console.log('outside-rich-v223 ok');
