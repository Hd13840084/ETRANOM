import assert from 'node:assert';
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const idx=read('index.html'),reg=read('assets/region-masterpiece-v809.js'),
col=read('assets/collision-precise-v274.js'),deep=read('assets/deep-gate-v846.js'),
job=read('assets/job-tower-v844.js'),out=read('assets/outside-rich-v223.js');
assert(/2026-12-24-[a-z0-9-]+-v8[56][0-9]/.test(idx));
assert(reg.includes('window.__regionDepth852=DEPTH'));
assert(col.includes('arch pillars from the SAME measured DEPTH table'));
assert(col.includes('halfDoor=dw*.17'));
assert(deep.includes('depthEntity852:true')&&!deep.includes('drawHero('));
assert(job.includes('depthEntity852:true')&&!job.includes('drawHero('));
assert(out.includes('job tower depth entity'));
for(const f of ['region-masterpiece-v809','collision-precise-v274','deep-gate-v846','job-tower-v844','outside-rich-v223'])
  assert(new RegExp(f.replace(/-/g,'\\-')+'\\.js\\?v=8[0-9][0-9]').test(idx),f);
console.log('arch-depth-v852 ok');
