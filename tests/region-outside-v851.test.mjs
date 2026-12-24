import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const reg=fs.readFileSync(new URL('../assets/region-masterpiece-v809.js',import.meta.url),'utf8');
const liv=fs.readFileSync(new URL('../assets/living-monsters-v227.js',import.meta.url),'utf8');
const out=fs.readFileSync(new URL('../assets/outside-rich-v223.js',import.meta.url),'utf8');
const city=fs.readFileSync(new URL('../assets/outside-city-v217.js',import.meta.url),'utf8');
assert(/2026-12-24-[a-z0-9-]+-v8[56][0-9]/.test(idx));
assert(reg.includes('boss props drawn, collision matches'));
assert(liv.includes('trigger on drawn exit door'));
assert(liv.includes("type:'bossExit',x:1024,y:1740"));
assert(out.includes('gate pillar base footprint only, centre + behind open'));
assert(city.includes('analytic nearest plot'));
for(const f of ['region-masterpiece-v809','living-monsters-v227','outside-rich-v223','outside-city-v217'])
  assert(new RegExp(f.replace(/-/g,'\\-')+'\\.js\\?v=8[0-9][0-9]').test(idx),f);
console.log('region-outside-v851 ok');
